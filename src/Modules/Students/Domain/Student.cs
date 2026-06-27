using AiStudentTutor.Shared.Kernel;

namespace AiStudentTutor.Modules.Students.Domain;

public enum LearningStyle
{
    Visual,
    Auditory,
    Reading,
    Kinesthetic
}

public class Student : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public int Age { get; set; }
    public string Gender { get; set; } = string.Empty;
    public int Grade { get; set; }
    public string School { get; set; } = string.Empty;
    public string Country { get; set; } = string.Empty;
    public string State { get; set; } = string.Empty;
    public string District { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string PreferredLanguage { get; set; } = string.Empty;
    public LearningStyle LearningStyle { get; set; }
    public Guid UserId { get; set; }
    public bool AiProfileCreated { get; set; }

    public record StudentRegistered(Guid StudentId, Guid UserId) : IDomainEvent;
}
