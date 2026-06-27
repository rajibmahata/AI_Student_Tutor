namespace AiStudentTutor.Modules.Reporting.Domain;

public enum ReportType
{
    Student,
    Tutor,
    Principal,
    SuperAdmin
}

public class Report
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public ReportType Type { get; set; }
    public Guid TargetId { get; set; }
    public string TargetName { get; set; } = string.Empty;
    public DateTime GeneratedAt { get; set; } = DateTime.UtcNow;
    public string PeriodLabel { get; set; } = string.Empty;
    public ReportData Data { get; set; } = new();
}

public class ReportData
{
    public StudentReportData? Student { get; set; }
    public TutorReportData? Tutor { get; set; }
    public PrincipalReportData? Principal { get; set; }
    public SuperAdminReportData? SuperAdmin { get; set; }
}

public class StudentReportData
{
    public double OverallProgress { get; set; }
    public int TestsCompleted { get; set; }
    public double AverageTestScore { get; set; }
    public int TotalStudyMinutes { get; set; }
    public List<SubjectPerformance> SubjectScores { get; set; } = [];
    public List<string> Strengths { get; set; } = [];
    public List<string> WeakAreas { get; set; } = [];
    public string RecommendedStudyPlan { get; set; } = string.Empty;
    public int StreakDays { get; set; }
    public string EngagementLabel { get; set; } = string.Empty;
}

public class SubjectPerformance
{
    public string Subject { get; set; } = string.Empty;
    public double Score { get; set; }
    public double PreviousScore { get; set; }
    public string Trend { get; set; } = string.Empty;
}

public class TutorReportData
{
    public int AssignedStudents { get; set; }
    public double AverageStudentProgress { get; set; }
    public int ContentItemsReviewed { get; set; }
    public double ApprovalRate { get; set; }
    public double AverageStudentFeedback { get; set; }
    public List<StudentOutcomeSummary> TopStudents { get; set; } = [];
    public List<StudentOutcomeSummary> NeedsAttention { get; set; } = [];
}

public class StudentOutcomeSummary
{
    public Guid StudentId { get; set; }
    public string Name { get; set; } = string.Empty;
    public double Progress { get; set; }
    public double Score { get; set; }
    public string Status { get; set; } = string.Empty;
}

public class PrincipalReportData
{
    public string InstitutionName { get; set; } = string.Empty;
    public int TotalStudents { get; set; }
    public int TotalTutors { get; set; }
    public double InstitutionalAverageProgress { get; set; }
    public List<TutorPerformanceSummary> TutorPerformance { get; set; } = [];
    public List<GradePerformance> GradeWise { get; set; } = [];
    public int EscalationsResolved { get; set; }
}

public class TutorPerformanceSummary
{
    public Guid TutorId { get; set; }
    public string Name { get; set; } = string.Empty;
    public int Students { get; set; }
    public double AvgStudentProgress { get; set; }
    public double ApprovalRate { get; set; }
    public double FeedbackRating { get; set; }
}

public class GradePerformance
{
    public int Grade { get; set; }
    public int StudentCount { get; set; }
    public double AverageScore { get; set; }
    public double AverageProgress { get; set; }
}

public class SuperAdminReportData
{
    public int TotalInstitutions { get; set; }
    public int TotalUsers { get; set; }
    public int TotalContentItems { get; set; }
    public double PlatformEngagementRate { get; set; }
    public List<InstitutionSummary> Institutions { get; set; } = [];
    public int PendingApprovals { get; set; }
    public int EscalationsActive { get; set; }
}

public class InstitutionSummary
{
    public string Name { get; set; } = string.Empty;
    public int Students { get; set; }
    public int Tutors { get; set; }
    public double AverageProgress { get; set; }
}
