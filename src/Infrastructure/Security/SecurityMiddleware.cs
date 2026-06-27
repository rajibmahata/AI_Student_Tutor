using System.Net;
using System.Text.Json;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Http;

namespace AiStudentTutor.Infrastructure.Security;

public static class ExceptionHandlerExtensions
{
    public static void UseGlobalExceptionHandler(this IApplicationBuilder app)
    {
        app.UseExceptionHandler(errorApp =>
        {
            errorApp.Run(async context =>
            {
                var exceptionHandlerFeature = context.Features.Get<IExceptionHandlerFeature>();
                var exception = exceptionHandlerFeature?.Error;

                context.Response.ContentType = "application/problem+json";
                var traceId = context.TraceIdentifier;

                var (statusCode, title) = exception switch
                {
                    ArgumentException => (400, "Bad Request"),
                    UnauthorizedAccessException => (401, "Unauthorized"),
                    _ => (500, "Internal Server Error")
                };

                context.Response.StatusCode = statusCode;

                var problem = new
                {
                    type = $"https://errors.ai-student-tutor.io/{statusCode}",
                    title,
                    status = statusCode,
                    detail = statusCode == 500 ? "An unexpected error occurred." : exception?.Message,
                    traceId
                };

                await context.Response.WriteAsync(JsonSerializer.Serialize(problem));
            });
        });
    }

    public static IApplicationBuilder UseSecurityHeaders(this IApplicationBuilder app)
    {
        return app.Use(async (context, next) =>
        {
            context.Response.Headers.Append("X-Content-Type-Options", "nosniff");
            context.Response.Headers.Append("X-Frame-Options", "DENY");
            context.Response.Headers.Append("X-XSS-Protection", "1; mode=block");
            context.Response.Headers.Append("Referrer-Policy", "strict-origin-when-cross-origin");
            context.Response.Headers.Append("Content-Security-Policy",
                "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://*.blob.core.windows.net; media-src 'self' blob:");
            context.Response.Headers.Append("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
            await next();
        });
    }
}

public class RateLimitingMiddleware
{
    private static readonly Dictionary<string, (int Count, DateTime Window)> _requestCounts = new();
    private static readonly object _lock = new();
    private readonly RequestDelegate _next;
    private const int MaxRequestsPerMinute = 100;

    public RateLimitingMiddleware(RequestDelegate next)
    {
        _next = next;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        var key = $"{context.Connection.RemoteIpAddress}:{context.Request.Path}";

        lock (_lock)
        {
            if (_requestCounts.TryGetValue(key, out var entry))
            {
                if (DateTime.UtcNow - entry.Window > TimeSpan.FromMinutes(1))
                {
                    _requestCounts[key] = (1, DateTime.UtcNow);
                }
                else if (entry.Count >= MaxRequestsPerMinute)
                {
                    context.Response.StatusCode = 429;
                    context.Response.Headers.Append("Retry-After", "60");
                    return;
                }
                else
                {
                    _requestCounts[key] = (entry.Count + 1, entry.Window);
                }
            }
            else
            {
                _requestCounts[key] = (1, DateTime.UtcNow);
            }
        }

        await _next(context);
    }
}

public class AuditLoggingMiddleware
{
    private readonly RequestDelegate _next;

    public AuditLoggingMiddleware(RequestDelegate next)
    {
        _next = next;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        var method = context.Request.Method;
        var path = context.Request.Path;

        await _next(context);

        if (method is "POST" or "PUT" or "PATCH" or "DELETE")
        {
            var userId = context.User?.FindFirst("sub")?.Value ?? "anonymous";
            var statusCode = context.Response.StatusCode;
            // In production: log to Application Insights / Azure Monitor
            Console.WriteLine($"[AUDIT] {userId} {method} {path} → {statusCode} at {DateTime.UtcNow:O}");
        }
    }
}
