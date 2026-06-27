using AiStudentTutor.Modules.Notifications.Domain;
using AiStudentTutor.Modules.Notifications.Features;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Routing;

namespace AiStudentTutor.Modules.Notifications.Endpoints;

public static class NotificationEndpoints
{
    public static void MapNotificationEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/notifications").WithTags("Notifications");

        group.MapGet("/", async (
            [FromQuery] Guid recipientId,
            [FromQuery] string role,
            [FromQuery] string? type,
            [FromQuery] bool? unreadOnly,
            [FromQuery] int page,
            [FromQuery] int pageSize,
            IMediator mediator) =>
        {
            var result = await mediator.Send(new GetNotificationsQuery(
                recipientId, role, type, unreadOnly, page, pageSize
            ));
            return Results.Ok(new
            {
                items = result,
                unreadCount = result.Count(n => !n.IsRead),
                totalCount = result.Count
            });
        })
        .WithName("GetNotifications")
        .RequireAuthorization();

        group.MapPatch("/{notificationId:guid}/read", async (
            Guid notificationId,
            IMediator mediator) =>
        {
            await mediator.Send(new MarkNotificationReadCommand(notificationId));
            return Results.Ok(new { id = notificationId, isRead = true });
        })
        .WithName("MarkRead")
        .RequireAuthorization();

        group.MapPost("/send", async (
            [FromBody] SendNotificationCommand command,
            IMediator mediator) =>
        {
            var notification = await mediator.Send(command);
            return Results.Created($"/api/v1/notifications/{notification.Id}", new
            {
                notification.Id,
                notification.Type,
                notification.Title,
                notification.Priority,
                notification.CreatedAt
            });
        })
        .WithName("SendNotification")
        .RequireAuthorization("AdminOnly");
    }
}
