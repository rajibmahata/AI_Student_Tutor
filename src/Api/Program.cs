using AiStudentTutor.Modules.Identity.Endpoints;
using AiStudentTutor.Modules.Students.Endpoints;
using AiStudentTutor.Modules.Tutors.Endpoints;
using AiStudentTutor.Modules.Content.Endpoints;
using AiStudentTutor.Modules.Assessment.Endpoints;
using AiStudentTutor.Modules.Notifications.Endpoints;
using AiStudentTutor.Modules.Reporting.Endpoints;
using AiStudentTutor.Infrastructure.RealTime;
using AiStudentTutor.Infrastructure.Security;
using AiStudentTutor.Infrastructure.Health;
using FluentValidation;
using Microsoft.AspNetCore.ResponseCompression;
using System.IO.Compression;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCustomJwtAuth(builder.Configuration);

builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("StudentPolicy", policy => policy.RequireRole("Student"));
    options.AddPolicy("TutorPolicy", policy => policy.RequireRole("Tutor"));
    options.AddPolicy("PrincipalPolicy", policy => policy.RequireRole("Principal"));
    options.AddPolicy("SuperAdminPolicy", policy => policy.RequireRole("SuperAdmin"));
    options.AddPolicy("AdminOnly", policy => policy.RequireRole("SuperAdmin", "Principal"));
});

builder.Services.AddMediatR(cfg => cfg.RegisterServicesFromAssemblies(
    typeof(AiStudentTutor.Modules.Identity.Domain.User).Assembly,
    typeof(AiStudentTutor.Modules.Students.Domain.Student).Assembly,
    typeof(AiStudentTutor.Modules.Tutors.Domain.Tutor).Assembly,
    typeof(AiStudentTutor.Modules.Content.Domain.Content).Assembly,
    typeof(AiStudentTutor.Modules.Assessment.Domain.Assessment).Assembly
));

builder.Services.AddValidatorsFromAssemblyContaining<AiStudentTutor.Modules.Identity.Features.RegisterUserCommandValidator>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("Dev", policy =>
    {
        policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
    });
    options.AddPolicy("Production", policy =>
    {
        policy.WithOrigins("https://ai-student-tutor.com", "https://app.ai-student-tutor.com")
              .AllowAnyMethod()
              .AllowAnyHeader()
              .AllowCredentials();
    });
});

builder.Services.AddSignalR();
builder.Services.AddSingleton<NotificationHubService>();

builder.Services.AddResponseCompression(options =>
{
    options.EnableForHttps = true;
    options.Providers.Add<BrotliCompressionProvider>();
    options.Providers.Add<GzipCompressionProvider>();
});
builder.Services.Configure<BrotliCompressionProviderOptions>(o => o.Level = CompressionLevel.Fastest);

builder.Services.AddPlatformHealthChecks();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new() { Title = "AI Student Tutor API", Version = "v1" });
    c.AddSecurityDefinition("Bearer", new()
    {
        Description = "JWT Authorization header. Use: Bearer {token}",
        Name = "Authorization",
        In = Microsoft.OpenApi.Models.ParameterLocation.Header,
        Type = Microsoft.OpenApi.Models.SecuritySchemeType.ApiKey,
        Scheme = "Bearer"
    });
});

var app = builder.Build();

app.UseSecurityHeaders();
app.UseGlobalExceptionHandler();
app.UseMiddleware<RateLimitingMiddleware>();
app.UseMiddleware<AuditLoggingMiddleware>();

app.UseResponseCompression();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
    app.UseCors("Dev");
}
else
{
    app.UseCors("Production");
    app.UseHttpsRedirection();
    app.UseHsts();
}

app.UseAuthentication();
app.UseAuthorization();

app.MapHealthEndpoints();

app.MapIdentityEndpoints();
app.MapStudentEndpoints();
app.MapTutorEndpoints();
app.MapContentEndpoints();
app.MapAssessmentEndpoints();
app.MapNotificationEndpoints();
app.MapReportEndpoints();

app.MapHub<NotificationHub>("/hubs/notifications");

app.MapGet("/", () => Results.Ok(new { service = "AI Student Tutor API", version = "v1", status = "running", environment = app.Environment.EnvironmentName }))
    .ExcludeFromDescription();

app.Run();
