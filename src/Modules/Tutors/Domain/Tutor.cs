using AiStudentTutor.Shared.Kernel;

namespace AiStudentTutor.Modules.Tutors.Domain;

public enum VerificationStatus
{
    Pending,
    Verified,
    Rejected
}

public class Tutor : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public List<string> Subjects { get; set; } = [];
    public int ExperienceYears { get; set; }
    public VerificationStatus VerificationStatus { get; set; } = VerificationStatus.Pending;
    public List<string> DocumentUrls { get; set; } = [];
    public Guid UserId { get; set; }

    public record TutorRegistered(Guid TutorId, Guid UserId) : IDomainEvent;
}
