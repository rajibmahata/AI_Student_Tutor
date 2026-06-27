using AiStudentTutor.Modules.Reporting.Domain;
using MediatR;

namespace AiStudentTutor.Modules.Reporting.Features;

public record GenerateReportQuery(
    ReportType Type,
    Guid TargetId,
    string Period
) : IRequest<Report>;

public class GenerateReportHandler : IRequestHandler<GenerateReportQuery, Report>
{
    public Task<Report> Handle(GenerateReportQuery request, CancellationToken ct)
    {
        var report = request.Type switch
        {
            ReportType.Student => CreateStudentReport(),
            ReportType.Tutor => CreateTutorReport(),
            ReportType.Principal => CreatePrincipalReport(),
            ReportType.SuperAdmin => CreateSuperAdminReport(),
            _ => new Report()
        };

        report.Type = request.Type;
        report.PeriodLabel = request.Period;
        report.TargetName = request.Type.ToString();

        return Task.FromResult(report);
    }

    private Report CreateStudentReport()
    {
        return new Report
        {
            Data = new ReportData
            {
                Student = new StudentReportData
                {
                    OverallProgress = 72.5,
                    TestsCompleted = 24,
                    AverageTestScore = 78.3,
                    TotalStudyMinutes = 1840,
                    SubjectScores = new List<SubjectPerformance>
                    {
                        new() { Subject = "Mathematics", Score = 82, PreviousScore = 75, Trend = "improving" },
                        new() { Subject = "Science", Score = 78, PreviousScore = 80, Trend = "stable" },
                        new() { Subject = "English", Score = 91, PreviousScore = 85, Trend = "improving" },
                        new() { Subject = "Social Studies", Score = 45, PreviousScore = 52, Trend = "declining" }
                    },
                    Strengths = new List<string> { "English literature", "Algebra", "Biology" },
                    WeakAreas = new List<string> { "History dates", "Chemical equations" },
                    RecommendedStudyPlan = "Focus on Social Studies (History) — review chapters 3-5. Practice balancing chemical equations daily for 15 minutes. Continue strong performance in English and Math.",
                    StreakDays = 12,
                    EngagementLabel = "high"
                }
            }
        };
    }

    private Report CreateTutorReport()
    {
        return new Report
        {
            Data = new ReportData
            {
                Tutor = new TutorReportData
                {
                    AssignedStudents = 42,
                    AverageStudentProgress = 68.5,
                    ContentItemsReviewed = 156,
                    ApprovalRate = 88.4,
                    AverageStudentFeedback = 4.3,
                    TopStudents = new List<StudentOutcomeSummary>
                    {
                        new() { StudentId = Guid.NewGuid(), Name = "Priya Singh", Progress = 92, Score = 88, Status = "excelling" },
                        new() { StudentId = Guid.NewGuid(), Name = "Arjun Mehta", Progress = 87, Score = 85, Status = "excelling" }
                    },
                    NeedsAttention = new List<StudentOutcomeSummary>
                    {
                        new() { StudentId = Guid.NewGuid(), Name = "Vikram Rao", Progress = 34, Score = 42, Status = "struggling" }
                    }
                }
            }
        };
    }

    private Report CreatePrincipalReport()
    {
        return new Report
        {
            Data = new ReportData
            {
                Principal = new PrincipalReportData
                {
                    InstitutionName = "Springfield Academy",
                    TotalStudents = 1200,
                    TotalTutors = 35,
                    InstitutionalAverageProgress = 71.2,
                    TutorPerformance = new List<TutorPerformanceSummary>
                    {
                        new() { TutorId = Guid.NewGuid(), Name = "Ms. Sharma", Students = 35, AvgStudentProgress = 74, ApprovalRate = 92, FeedbackRating = 4.5 },
                        new() { TutorId = Guid.NewGuid(), Name = "Mr. Verma", Students = 28, AvgStudentProgress = 68, ApprovalRate = 85, FeedbackRating = 4.1 }
                    },
                    GradeWise = new List<GradePerformance>
                    {
                        new() { Grade = 9, StudentCount = 300, AverageScore = 72, AverageProgress = 70 },
                        new() { Grade = 10, StudentCount = 280, AverageScore = 76, AverageProgress = 74 }
                    },
                    EscalationsResolved = 12
                }
            }
        };
    }

    private Report CreateSuperAdminReport()
    {
        return new Report
        {
            Data = new ReportData
            {
                SuperAdmin = new SuperAdminReportData
                {
                    TotalInstitutions = 5,
                    TotalUsers = 15000,
                    TotalContentItems = 2840,
                    PlatformEngagementRate = 76.5,
                    Institutions = new List<InstitutionSummary>
                    {
                        new() { Name = "Springfield Academy", Students = 1200, Tutors = 35, AverageProgress = 71 },
                        new() { Name = "Delhi Public School", Students = 950, Tutors = 28, AverageProgress = 74 }
                    },
                    PendingApprovals = 8,
                    EscalationsActive = 3
                }
            }
        };
    }
}
