using AiStudentTutor.Modules.Notifications.Domain;
using MediatR;

namespace AiStudentTutor.Modules.Notifications.Features;

public record GetNotificationsQuery(
    Guid RecipientId,
    string Role,
    string? Type,
    bool? UnreadOnly,
    int Page = 1,
    int PageSize = 20
) : IRequest<List<Notification>>;

public class GetNotificationsHandler : IRequestHandler<GetNotificationsQuery, List<Notification>>
{
    public Task<List<Notification>> Handle(GetNotificationsQuery request, CancellationToken ct)
    {
        var notifications = new List<Notification>
        {
            new()
            {
                Id = Guid.NewGuid(),
                RecipientId = request.RecipientId,
                RecipientRole = request.Role,
                Type = NotificationType.ContentPendingApproval,
                Priority = NotificationPriority.High,
                Title = "New Content Ready for Review",
                Message = "Photosynthesis lesson has been generated and is pending your approval.",
                RequiresAction = true,
                ActionType = "approve",
                ActionUrl = "/tutor/content-review/photosynthesis"
            },
            new()
            {
                Id = Guid.NewGuid(),
                RecipientId = request.RecipientId,
                RecipientRole = request.Role,
                Type = NotificationType.StudentAnswerSubmitted,
                Priority = NotificationPriority.Medium,
                Title = "Student Answer Submitted",
                Message = "Rahul Kumar submitted a subjective answer for evaluation.",
                RequiresAction = true,
                ActionType = "evaluate",
                ActionUrl = "/tutor/evaluate/rahul-kumar"
            }
        };

        return Task.FromResult(notifications);
    }
}

public record MarkNotificationReadCommand(Guid NotificationId) : IRequest<bool>;

public class MarkNotificationReadHandler : IRequestHandler<MarkNotificationReadCommand, bool>
{
    public Task<bool> Handle(MarkNotificationReadCommand request, CancellationToken ct)
    {
        return Task.FromResult(true);
    }
}

public record SendNotificationCommand(
    Guid RecipientId,
    string RecipientRole,
    NotificationType Type,
    NotificationPriority Priority,
    string Title,
    string Message,
    string? ActionType,
    string? ActionUrl
) : IRequest<Notification>;

public class SendNotificationHandler : IRequestHandler<SendNotificationCommand, Notification>
{
    public Task<Notification> Handle(SendNotificationCommand request, CancellationToken ct)
    {
        var notification = new Notification
        {
            Id = Guid.NewGuid(),
            RecipientId = request.RecipientId,
            RecipientRole = request.RecipientRole,
            Type = request.Type,
            Priority = request.Priority,
            Title = request.Title,
            Message = request.Message,
            ActionType = request.ActionType,
            ActionUrl = request.ActionUrl,
            RequiresAction = true,
            CreatedAt = DateTime.UtcNow,
            IsRead = false
        };

        // SignalR push would happen here via IHubContext<NotificationHub>

        return Task.FromResult(notification);
    }
}
