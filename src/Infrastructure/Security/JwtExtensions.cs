using System.IdentityModel.Tokens.Jwt;
using System.Text;
using AiStudentTutor.Shared.Kernel;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.IdentityModel.Tokens;

namespace AiStudentTutor.Infrastructure.Security;

public static class JwtExtensions
{
    public static IServiceCollection AddCustomJwtAuth(this IServiceCollection services, IConfiguration config)
    {
        var secretKey = config["Jwt:SecretKey"] ?? "AiStudentTutor-Dev-SecretKey-Min-32-Characters!";
        var issuer = config["Jwt:Issuer"] ?? "ai-student-tutor";
        var audience = config["Jwt:Audience"] ?? "ai-student-tutor-app";

        services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
            .AddJwtBearer(options =>
            {
                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateLifetime = true,
                    ValidateIssuerSigningKey = true,
                    ValidIssuer = issuer,
                    ValidAudience = audience,
                    IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey)),
                    RoleClaimType = "role"
                };
            });

        services.AddSingleton<IJwtService, JwtService>();

        return services;
    }
}
