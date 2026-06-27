namespace AiStudentTutor.Modules.Analytics.Domain;

public class StudentAnalytics
{
    public Guid StudentId { get; set; }
    public string StudentName { get; set; } = string.Empty;
    public int Grade { get; set; }
    public List<InterestArea> Interests { get; set; } = [];
    public TimeAnalytics Time { get; set; } = new();
    public RetentionAnalytics Retention { get; set; } = new();
    public LearningPatterns Patterns { get; set; } = new();
}

public class InterestArea
{
    public string Subject { get; set; } = string.Empty;
    public string Topic { get; set; } = string.Empty;
    public double Weight { get; set; }
    public int EngagementMinutes { get; set; }
    public int QuestionsAsked { get; set; }
}

public class TimeAnalytics
{
    public int TotalMinutesToday { get; set; }
    public int TotalMinutesThisWeek { get; set; }
    public int TotalMinutesThisMonth { get; set; }
    public double AverageSessionMinutes { get; set; }
    public List<SubjectTimeBreakdown> BySubject { get; set; } = [];
    public List<DailyTimeEntry> TrendLast7Days { get; set; } = [];
    public List<DailyTimeEntry> TrendLast30Days { get; set; } = [];
}

public class SubjectTimeBreakdown
{
    public string Subject { get; set; } = string.Empty;
    public int TotalMinutes { get; set; }
    public double PercentageOfTotal { get; set; }
}

public class DailyTimeEntry
{
    public DateTime Date { get; set; }
    public int Minutes { get; set; }
}

public class RetentionAnalytics
{
    public List<SubjectRetention> BySubject { get; set; } = [];
}

public class SubjectRetention
{
    public string Subject { get; set; } = string.Empty;
    public string Topic { get; set; } = string.Empty;
    public double MockTestScore { get; set; }
    public double FinalTestScore { get; set; }
    public double RetentionRate { get; set; }
    public string Trend { get; set; } = string.Empty; // improving, stable, declining
}

public class LearningPatterns
{
    public string PreferredTimeOfDay { get; set; } = string.Empty; // morning, afternoon, evening
    public double AverageSessionMinutes { get; set; }
    public string Pace { get; set; } = string.Empty; // fast, steady, slow
    public int StreakDays { get; set; }
    public string EngagementLevel { get; set; } = string.Empty; // high, medium, low
}

public class PlatformAnalytics
{
    public int TotalStudents { get; set; }
    public int TotalTutors { get; set; }
    public int TotalContentItems { get; set; }
    public int TotalAssessmentsTaken { get; set; }
    public double AveragePlatformProgress { get; set; }
    public double AverageEngagementRate { get; set; }
    public List<SubjectPopularity> TopSubjects { get; set; } = [];
    public List<DailyActiveUsers> DauTrend { get; set; } = [];
}

public class SubjectPopularity
{
    public string Subject { get; set; } = string.Empty;
    public int StudentCount { get; set; }
    public int AverageMinutesPerStudent { get; set; }
}

public class DailyActiveUsers
{
    public DateTime Date { get; set; }
    public int ActiveStudents { get; set; }
    public int ActiveTutors { get; set; }
}
