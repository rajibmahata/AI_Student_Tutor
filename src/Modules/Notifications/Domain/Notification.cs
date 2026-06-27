namespace AiStudentTutor.Modules.Notifications.Domain;

public enum NotificationType
{
    ContentPendingApproval,
    StudentAnswerSubmitted,
    NewStudentAssignment,
    TutorApprovalRequest,
    ReassignmentRequest,
    EscalationRaised,
    QualityFlag,
    FinalTutorApproval,
    PlatformAlert,
    ComplianceException,
    TutorFeedbackProvided
}

public enum NotificationPriority
{
    Low,
    Medium,
    High,
    Urgent
}

public class Notification
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid RecipientId { get; set; }
    public string RecipientRole { get; set; } = string.Empty;
    public NotificationType Type { get; set; }
    public NotificationPriority Priority { get; set; } = NotificationPriority.Medium;
    public string Title { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public bool IsRead { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? ReadAt { get; set; }
    public string? ActionUrl { get; set; }
    public string? ActionType { get; set; } // approve, reject, acknowledge, view
    public Guid? ReferenceId { get; set; }
    public bool RequiresAction { get; set; }
}
