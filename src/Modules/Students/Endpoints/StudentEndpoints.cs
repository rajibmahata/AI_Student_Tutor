using AiStudentTutor.Modules.Students.Domain;
using AiStudentTutor.Modules.Students.Features;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Routing;

namespace AiStudentTutor.Modules.Students.Endpoints;

public static class StudentEndpoints
{
    public static void MapStudentEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/students").WithTags("Students");

        group.MapPost("/register", async (
            [FromBody] RegisterStudentCommand command,
            IMediator mediator) =>
        {
            var result = await mediator.Send(command);
            return result.IsSuccess
                ? Results.Created($"/api/v1/students/{result.Value!.Id}", new
                {
                    result.Value.Id,
                    result.Value.Name,
                    result.Value.Grade,
                    result.Value.PreferredLanguage,
                    result.Value.AiProfileCreated
                })
                : Results.BadRequest(result.Error);
        })
        .WithName("RegisterStudent")
        .Produces(StatusCodes.Status201Created)
        .Produces(StatusCodes.Status400BadRequest)
        .RequireAuthorization("StudentPolicy");

        group.MapGet("/{studentId:guid}", async (
            Guid studentId,
            IMediator mediator) =>
        {
            var result = await mediator.Send(new GetStudentQuery(studentId));
            return result.IsSuccess
                ? Results.Ok(result.Value)
                : Results.NotFound(result.Error);
        })
        .WithName("GetStudent")
        .Produces<Student>()
        .Produces(StatusCodes.Status404NotFound)
        .RequireAuthorization();
    }
}
