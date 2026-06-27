namespace AiStudentTutor.Shared.Contracts;

public record StudentDashboardDto(
    string Greeting,
    double ProgressPercentage,
    int StreakDays,
    int TodayMinutes,
    List<TopicProgressDto> ContinueLearning,
    List<UpcomingTestDto> UpcomingTests,
    int TotalPoints,
    List<BadgeDto> RecentBadges,
    List<SubjectScoreDto> SubjectScores
);

public record TopicProgressDto(string Subject, string Chapter, string Topic, double ProgressPercent);
public record UpcomingTestDto(string Subject, string TestType, DateTime ScheduledAt);
public record BadgeDto(string Name, string IconUrl, DateTime EarnedAt);
public record SubjectScoreDto(string Subject, double ScorePercent);

public record TutorDashboardDto(
    string WelcomeMessage,
    int AssignedStudentCount,
    int PendingReviewCount,
    double AverageStudentProgress,
    List<AssignedStudentDto> Students,
    List<PendingReviewDto> PendingReviews
);

public record AssignedStudentDto(Guid StudentId, string Name, int Grade, double ProgressPercent, DateTime LastActive);
public record PendingReviewDto(Guid ContentId, string Title, string Type, DateTime GeneratedAt);

public record PrincipalDashboardDto(
    string InstitutionName,
    int TotalStudents,
    int TotalTutors,
    double AveragePerformance,
    double ApprovalRate,
    List<StudentOverviewDto> StudentOverview,
    List<TutorPerformanceDto> TutorPerformance
);

public record StudentOverviewDto(Guid StudentId, string Name, int Grade, string TutorName, double Progress);
public record TutorPerformanceDto(Guid TutorId, string Name, int StudentCount, double ApprovalRate, double AvgStudentOutcome);

public record SuperAdminDashboardDto(
    int TotalInstitutions,
    int TotalUsers,
    double EngagementRate,
    List<InstitutionMetricDto> InstitutionMetrics,
    List<PendingApprovalDto> PendingApprovals
);

public record InstitutionMetricDto(string Name, int StudentCount, int TutorCount, double AvgProgress);
public record PendingApprovalDto(Guid Id, string Type, string Name, string Status);
