using Microsoft.AspNetCore.SignalR;

namespace AiStudentTutor.Infrastructure.RealTime;

public class NotificationHub : Hub
{
    public override async Task OnConnectedAsync()
    {
        var userId = Context.UserIdentifier;
        var role = Context.User?.FindFirst("role")?.Value;

        if (!string.IsNullOrEmpty(role))
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, $"role-{role.ToLower()}");
        }
        if (!string.IsNullOrEmpty(userId))
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, $"user-{userId}");
        }

        await base.OnConnectedAsync();
    }

    public override async Task OnDisconnectedAsync(Exception? exception)
    {
        var userId = Context.UserIdentifier;
        if (!string.IsNullOrEmpty(userId))
        {
            await Groups.RemoveFromGroupAsync(Context.ConnectionId, $"user-{userId}");
        }
        await base.OnDisconnectedAsync(exception);
    }

    public async Task MarkAsRead(string notificationId)
    {
        await Clients.Caller.SendAsync("NotificationRead", notificationId);
    }

    public async Task AcknowledgeNotification(string notificationId, string action)
    {
        await Clients.Caller.SendAsync("NotificationAcknowledged", notificationId, action);
    }
}

public class NotificationHubService
{
    private readonly IHubContext<NotificationHub> _hubContext;

    public NotificationHubService(IHubContext<NotificationHub> hubContext)
    {
        _hubContext = hubContext;
    }

    public async Task SendToUser(Guid userId, string type, object payload)
    {
        await _hubContext.Clients.Group($"user-{userId}")
            .SendAsync("Notification", new { type, payload, timestamp = DateTime.UtcNow });
    }

    public async Task SendToRole(string role, string type, object payload)
    {
        await _hubContext.Clients.Group($"role-{role.ToLower()}")
            .SendAsync("Notification", new { type, payload, timestamp = DateTime.UtcNow });
    }

    public async Task SendTutorApprovalAlert(Guid tutorId, string contentTitle)
    {
        await SendToUser(tutorId, "ContentPendingApproval", new
        {
            title = contentTitle,
            message = $"New content '{contentTitle}' is ready for your review.",
            action = "approve",
            priority = "high"
        });
    }

    public async Task SendPrincipalEscalation(Guid principalId, string description)
    {
        await SendToUser(principalId, "EscalationRaised", new
        {
            message = description,
            action = "review",
            priority = "urgent"
        });
    }
}
