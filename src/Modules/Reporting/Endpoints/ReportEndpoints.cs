using AiStudentTutor.Modules.Reporting.Domain;
using AiStudentTutor.Modules.Reporting.Features;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Routing;

namespace AiStudentTutor.Modules.Reporting.Endpoints;

public static class ReportEndpoints
{
    public static void MapReportEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/reports").WithTags("Reports");

        group.MapGet("/{role}", async (
            string role,
            [FromQuery] Guid targetId,
            [FromQuery] string period,
            IMediator mediator) =>
        {
            var reportType = role.ToLower() switch
            {
                "student" => ReportType.Student,
                "tutor" => ReportType.Tutor,
                "principal" => ReportType.Principal,
                "superadmin" => ReportType.SuperAdmin,
                _ => throw new ArgumentException($"Invalid role: {role}")
            };

            var report = await mediator.Send(new GenerateReportQuery(reportType, targetId, period));
            return Results.Ok(new
            {
                reportId = report.Id,
                type = report.Type.ToString(),
                targetName = report.TargetName,
                generatedAt = report.GeneratedAt,
                period = report.PeriodLabel,
                data = report.Data
            });
        })
        .WithName("GenerateReport")
        .Produces(StatusCodes.Status200OK)
        .RequireAuthorization();

        group.MapGet("/student/{studentId:guid}", async (
            Guid studentId,
            [FromQuery] string period,
            IMediator mediator) =>
        {
            var report = await mediator.Send(new GenerateReportQuery(ReportType.Student, studentId, period));
            return Results.Ok(report.Data.Student);
        })
        .WithName("StudentReport")
        .RequireAuthorization();
    }
}
