using AiStudentTutor.Shared.Kernel;

namespace AiStudentTutor.Modules.Content.Domain;

public enum ContentStatus
{
    Uploaded,
    Processing,
    PendingReview,
    Published,
    Rejected,
    Regenerating
}

public class Content : BaseEntity
{
    public string Title { get; set; } = string.Empty;
    public string Subject { get; set; } = string.Empty;
    public string Chapter { get; set; } = string.Empty;
    public int Grade { get; set; }
    public string Language { get; set; } = string.Empty;
    public ContentStatus Status { get; set; } = ContentStatus.Uploaded;
    public int Version { get; set; } = 1;
    public string BlobUrl { get; set; } = string.Empty;
    public long FileSizeBytes { get; set; }
    public Guid UploadedBy { get; set; }
    public DateTime? ReviewedAt { get; set; }
    public Guid? ReviewedBy { get; set; }
    public string? RejectionReason { get; set; }
    public string? AiGeneratedLesson { get; set; }
    public string? AiGeneratedSummary { get; set; }
    public string? EmbeddingCollectionId { get; set; }

    public record ContentUploaded(Guid ContentId) : IDomainEvent;
    public record ContentApproved(Guid ContentId, Guid TutorId) : IDomainEvent;
    public record ContentRejected(Guid ContentId, Guid TutorId, string Reason) : IDomainEvent;
}

public class ContentReview
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid ContentId { get; set; }
    public Guid ReviewerId { get; set; }
    public string Action { get; set; } = string.Empty; // Approve, Reject, Modify
    public string? Reason { get; set; }
    public string? ModifiedContent { get; set; }
    public DateTime ReviewedAt { get; set; } = DateTime.UtcNow;
}
