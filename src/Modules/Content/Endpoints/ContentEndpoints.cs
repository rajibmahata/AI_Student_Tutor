using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Routing;
using ContentDomain = AiStudentTutor.Modules.Content.Domain;
using AiStudentTutor.Modules.Content.Features;

namespace AiStudentTutor.Modules.Content.Endpoints;

public static class ContentEndpoints
{
    public static void MapContentEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/content").WithTags("Content");

        group.MapPost("/upload", async (
            IFormFile file,
            [FromForm] string title,
            [FromForm] string subject,
            [FromForm] string chapter,
            [FromForm] int grade,
            [FromForm] string language,
            IMediator mediator) =>
        {
            var command = new UploadContentCommand(
                title, subject, chapter, grade, language,
                file.OpenReadStream(), file.FileName, file.Length,
                Guid.NewGuid()
            );
            var result = await mediator.Send(command);
            return result.IsSuccess
                ? Results.Created($"/api/v1/content/{result.Value!.Id}", new
                {
                    result.Value.Id,
                    result.Value.Title,
                    Status = result.Value.Status.ToString(),
                    result.Value.Version
                })
                : Results.BadRequest(result.Error);
        })
        .WithName("UploadContent")
        .DisableAntiforgery()
        .Produces(StatusCodes.Status201Created)
        .Produces(StatusCodes.Status400BadRequest)
        .RequireAuthorization("AdminOnly");

        group.MapGet("/", async (
            [FromQuery] string? subject,
            [FromQuery] string? status,
            [FromQuery] int page,
            [FromQuery] int pageSize,
            IMediator mediator) =>
        {
            var result = await mediator.Send(new ListContentQuery(subject, status, page, pageSize));
            return Results.Ok(new { items = result.Value, total = 0 });
        })
        .WithName("ListContent")
        .RequireAuthorization();

        group.MapPut("/{contentId:guid}/approve", async (
            Guid contentId,
            IMediator mediator) =>
        {
            var result = await mediator.Send(new ApproveContentCommand(contentId, Guid.NewGuid()));
            return result.IsSuccess
                ? Results.Ok(new { status = "published", contentId })
                : Results.BadRequest(result.Error);
        })
        .WithName("ApproveContent")
        .RequireAuthorization("TutorPolicy");

        group.MapPut("/{contentId:guid}/reject", async (
            Guid contentId,
            [FromBody] RejectContentCommand command,
            IMediator mediator) =>
        {
            var result = await mediator.Send(command with { ContentId = contentId });
            return result.IsSuccess
                ? Results.Ok(new { status = "regenerating", contentId })
                : Results.BadRequest(result.Error);
        })
        .WithName("RejectContent")
        .RequireAuthorization("TutorPolicy");

        group.MapPut("/{contentId:guid}/modify", async (
            Guid contentId,
            [FromBody] ModifyContentCommand command,
            IMediator mediator) =>
        {
            var result = await mediator.Send(command with { ContentId = contentId });
            return result.IsSuccess
                ? Results.Ok(new { status = "published", contentId })
                : Results.BadRequest(result.Error);
        })
        .WithName("ModifyContent")
        .RequireAuthorization("TutorPolicy");
    }
}
