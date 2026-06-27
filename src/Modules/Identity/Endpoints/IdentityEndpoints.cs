using AiStudentTutor.Modules.Identity.Domain;
using AiStudentTutor.Modules.Identity.Features;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Routing;

namespace AiStudentTutor.Modules.Identity.Endpoints;

public static class IdentityEndpoints
{
    public static void MapIdentityEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/identity").WithTags("Identity");

        group.MapPost("/login", async (
            [FromBody] LoginCommand command,
            IMediator mediator) =>
        {
            var result = await mediator.Send(command);
            return result.IsSuccess
                ? Results.Ok(new
                {
                    userId = result.Value!.UserId,
                    name = result.Value.Name,
                    email = result.Value.Email,
                    role = result.Value.Role,
                    token = result.Value.Token
                })
                : Results.Unauthorized();
        })
        .WithName("Login")
        .Produces(StatusCodes.Status200OK)
        .Produces(StatusCodes.Status401Unauthorized);

        group.MapPost("/register", async (
            [FromBody] RegisterUserCommand command,
            IMediator mediator) =>
        {
            var result = await mediator.Send(command);
            return result.IsSuccess
                ? Results.Created($"/api/v1/identity/users/{result.Value!.Id}", new
                {
                    result.Value.Id,
                    result.Value.Name,
                    result.Value.Email,
                    result.Value.Role
                })
                : Results.BadRequest(result.Error);
        })
        .WithName("RegisterUser")
        .Produces<User>(StatusCodes.Status201Created)
        .Produces(StatusCodes.Status400BadRequest);

        group.MapGet("/users/{userId:guid}", async (
            Guid userId,
            IMediator mediator) =>
        {
            var result = await mediator.Send(new GetUserQuery(userId));
            return result.IsSuccess
                ? Results.Ok(result.Value)
                : Results.NotFound(result.Error);
        })
        .WithName("GetUser")
        .Produces<User>()
        .Produces(StatusCodes.Status404NotFound)
        .RequireAuthorization();
    }
}
