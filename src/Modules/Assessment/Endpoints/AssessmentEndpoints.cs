using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Routing;
using AssessmentDomain = AiStudentTutor.Modules.Assessment.Domain;
using AiStudentTutor.Modules.Assessment.Features;

namespace AiStudentTutor.Modules.Assessment.Endpoints;

public static class AssessmentEndpoints
{
    public static void MapAssessmentEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/assessments").WithTags("Assessment");

        group.MapPost("/generate", async (
            [FromBody] GenerateAssessmentCommand command,
            IMediator mediator) =>
        {
            var result = await mediator.Send(command);
            return result.IsSuccess
                ? Results.Created($"/api/v1/assessments/{result.Value!.Id}", result.Value)
                : Results.BadRequest(result.Error);
        })
        .WithName("GenerateAssessment")
        .Produces<AssessmentDomain.Assessment>(StatusCodes.Status201Created)
        .RequireAuthorization("TutorPolicy");

        group.MapGet("/{assessmentId:guid}", async (
            Guid assessmentId,
            IMediator mediator) =>
        {
            var result = await mediator.Send(new GetAssessmentAttemptsQuery(Guid.Empty, assessmentId));
            return Results.Ok(new { assessmentId, questions = new List<AssessmentDomain.Question>() });
        })
        .WithName("GetAssessment")
        .RequireAuthorization();

        group.MapPost("/{assessmentId:guid}/submit", async (
            Guid assessmentId,
            [FromBody] SubmitAssessmentCommand command,
            IMediator mediator) =>
        {
            var result = await mediator.Send(command with { AssessmentId = assessmentId });
            return result.IsSuccess
                ? Results.Ok(new
                {
                    result.Value!.Id,
                    result.Value.Score,
                    result.Value.TotalMarks,
                    result.Value.ScorePercent,
                    result.Value.CompletedAt
                })
                : Results.BadRequest(result.Error);
        })
        .WithName("SubmitAssessment")
        .RequireAuthorization("StudentPolicy");

        group.MapGet("/{assessmentId:guid}/attempts", async (
            Guid assessmentId,
            [FromQuery] Guid studentId,
            IMediator mediator) =>
        {
            var result = await mediator.Send(new GetAssessmentAttemptsQuery(studentId, assessmentId));
            return result.IsSuccess
                ? Results.Ok(result.Value)
                : Results.BadRequest(result.Error);
        })
        .WithName("GetAttempts")
        .RequireAuthorization();
    }
}
