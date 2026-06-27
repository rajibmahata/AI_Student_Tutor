using AiStudentTutor.Shared.Kernel;
using MediatR;
using AssessmentDomain = AiStudentTutor.Modules.Assessment.Domain;

namespace AiStudentTutor.Modules.Assessment.Features;

public record GenerateAssessmentCommand(
    Guid ContentId,
    string Subject,
    string Chapter,
    int Grade,
    int QuestionCount
) : IRequest<Result<AssessmentDomain.Assessment>>;

public class GenerateAssessmentHandler : IRequestHandler<GenerateAssessmentCommand, Result<AssessmentDomain.Assessment>>
{
    public Task<Result<AssessmentDomain.Assessment>> Handle(GenerateAssessmentCommand request, CancellationToken ct)
    {
        var assessment = new AssessmentDomain.Assessment
        {
            Title = $"{request.Chapter} - Assessment",
            ContentId = request.ContentId,
            Subject = request.Subject,
            Chapter = request.Chapter,
            Grade = request.Grade,
            TotalMarks = request.QuestionCount,
            Questions = new List<AssessmentDomain.Question>
            {
                new()
                {
                    Id = Guid.NewGuid(),
                    Type = AssessmentDomain.QuestionType.MCQ,
                    Text = "What is the primary function of chlorophyll?",
                    Points = 1,
                    CorrectAnswer = "A",
                    Options = new List<AssessmentDomain.McqOption>
                    {
                        new() { Label = "A", Text = "Absorb light energy", IsCorrect = true },
                        new() { Label = "B", Text = "Produce oxygen", IsCorrect = false },
                        new() { Label = "C", Text = "Transport water", IsCorrect = false },
                        new() { Label = "D", Text = "Store glucose", IsCorrect = false },
                    }
                },
                new()
                {
                    Id = Guid.NewGuid(),
                    Type = AssessmentDomain.QuestionType.FillInBlank,
                    Text = "The process by which plants make food is called ____.",
                    Points = 1,
                    CorrectAnswer = "photosynthesis"
                },
                new()
                {
                    Id = Guid.NewGuid(),
                    Type = AssessmentDomain.QuestionType.MatchTheFollowing,
                    Text = "Match each organelle with its function:",
                    Points = 3,
                    MatchPairs = new List<AssessmentDomain.MatchPair>
                    {
                        new() { Left = "Mitochondria", Right = "Energy production" },
                        new() { Left = "Nucleus", Right = "Genetic material" },
                        new() { Left = "Ribosome", Right = "Protein synthesis" }
                    }
                }
            }
        };

        return Task.FromResult(Result.Success(assessment));
    }
}

public record SubmitAssessmentCommand(
    Guid AssessmentId,
    Guid StudentId,
    List<AssessmentDomain.StudentAnswer> Answers
) : IRequest<Result<AssessmentDomain.AssessmentAttempt>>;

public class SubmitAssessmentHandler : IRequestHandler<SubmitAssessmentCommand, Result<AssessmentDomain.AssessmentAttempt>>
{
    public Task<Result<AssessmentDomain.AssessmentAttempt>> Handle(SubmitAssessmentCommand request, CancellationToken ct)
    {
        var totalMarks = request.Answers.Count;
        var score = request.Answers.Count(a => a.IsCorrect);

        var attempt = new AssessmentDomain.AssessmentAttempt
        {
            AssessmentId = request.AssessmentId,
            StudentId = request.StudentId,
            Answers = request.Answers,
            Score = score,
            TotalMarks = totalMarks,
            CompletedAt = DateTime.UtcNow
        };

        return Task.FromResult(Result.Success(attempt));
    }
}

public record GetAssessmentAttemptsQuery(Guid StudentId, Guid AssessmentId) : IRequest<Result<List<AssessmentDomain.AssessmentAttempt>>>;

public class GetAssessmentAttemptsHandler : IRequestHandler<GetAssessmentAttemptsQuery, Result<List<AssessmentDomain.AssessmentAttempt>>>
{
    public Task<Result<List<AssessmentDomain.AssessmentAttempt>>> Handle(GetAssessmentAttemptsQuery request, CancellationToken ct)
    {
        return Task.FromResult(Result.Success(new List<AssessmentDomain.AssessmentAttempt>()));
    }
}
