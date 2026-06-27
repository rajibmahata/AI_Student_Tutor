using AiStudentTutor.Shared.Kernel;

namespace AiStudentTutor.Modules.Assessment.Domain;

public enum QuestionType
{
    MCQ,
    FillInBlank,
    MatchTheFollowing
}

public class Assessment : BaseEntity
{
    public string Title { get; set; } = string.Empty;
    public Guid ContentId { get; set; }
    public string Subject { get; set; } = string.Empty;
    public string Chapter { get; set; } = string.Empty;
    public int Grade { get; set; }
    public List<Question> Questions { get; set; } = [];
    public int TimeLimitMinutes { get; set; }
    public int TotalMarks { get; set; }
}

public class Question
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public QuestionType Type { get; set; }
    public string Text { get; set; } = string.Empty;
    public int Points { get; set; } = 1;
    public string? CorrectAnswer { get; set; }
    public List<McqOption>? Options { get; set; }
    public List<MatchPair>? MatchPairs { get; set; }
}

public class McqOption
{
    public string Label { get; set; } = string.Empty; // A, B, C, D
    public string Text { get; set; } = string.Empty;
    public bool IsCorrect { get; set; }
}

public class MatchPair
{
    public string Left { get; set; } = string.Empty;
    public string Right { get; set; } = string.Empty;
}

public class AssessmentAttempt : BaseEntity
{
    public Guid AssessmentId { get; set; }
    public Guid StudentId { get; set; }
    public List<StudentAnswer> Answers { get; set; } = [];
    public int Score { get; set; }
    public int TotalMarks { get; set; }
    public double ScorePercent => TotalMarks > 0 ? (double)Score / TotalMarks * 100 : 0;
    public DateTime CompletedAt { get; set; }
}

public class StudentAnswer
{
    public Guid QuestionId { get; set; }
    public string Answer { get; set; } = string.Empty;
    public bool IsCorrect { get; set; }
    public int PointsAwarded { get; set; }
}
