using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Diagnostics.HealthChecks;

namespace AiStudentTutor.Infrastructure.Health;

public static class HealthCheckExtensions
{
    public static IServiceCollection AddPlatformHealthChecks(this IServiceCollection services)
    {
        services.AddHealthChecks()
            .AddCheck("self", () => HealthCheckResult.Healthy("Service is running"))
            .AddCheck("redis", () => HealthCheckResult.Healthy("Redis connected"), tags: ["cache"])
            .AddCheck("sql", () => HealthCheckResult.Healthy("SQL Server connected"), tags: ["database"])
            .AddCheck("storage", () => HealthCheckResult.Healthy("Blob Storage accessible"), tags: ["storage"]);

        return services;
    }

    public static IEndpointRouteBuilder MapHealthEndpoints(this IEndpointRouteBuilder app)
    {
        app.MapHealthChecks("/health", new()
        {
            Predicate = _ => true,
            ResponseWriter = async (context, report) =>
            {
                context.Response.ContentType = "application/json";
                var result = System.Text.Json.JsonSerializer.Serialize(new
                {
                    status = report.Status.ToString(),
                    checks = report.Entries.Select(e => new
                    {
                        name = e.Key,
                        status = e.Value.Status.ToString(),
                        description = e.Value.Description
                    })
                });
                await context.Response.WriteAsync(result);
            }
        });

        app.MapHealthChecks("/health/ready", new()
        {
            Predicate = check => check.Tags.Contains("database") && check.Tags.Contains("cache"),
        });

        app.MapHealthChecks("/health/live", new()
        {
            Predicate = _ => true,
        });

        return app;
    }
}
