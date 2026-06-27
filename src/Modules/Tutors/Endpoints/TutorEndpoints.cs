using AiStudentTutor.Modules.Tutors.Domain;
using AiStudentTutor.Modules.Tutors.Features;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Routing;

namespace AiStudentTutor.Modules.Tutors.Endpoints;

public static class TutorEndpoints
{
    public static void MapTutorEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/tutors").WithTags("Tutors");

        group.MapPost("/register", async (
            [FromBody] RegisterTutorCommand command,
            IMediator mediator) =>
        {
            var result = await mediator.Send(command);
            return result.IsSuccess
                ? Results.Created($"/api/v1/tutors/{result.Value!.Id}", new
                {
                    result.Value.Id,
                    result.Value.Name,
                    result.Value.Subjects,
                    Status = result.Value.VerificationStatus.ToString()
                })
                : Results.BadRequest(result.Error);
        })
        .WithName("RegisterTutor")
        .Produces(StatusCodes.Status201Created)
        .Produces(StatusCodes.Status400BadRequest)
        .RequireAuthorization("TutorPolicy");
    }
}
