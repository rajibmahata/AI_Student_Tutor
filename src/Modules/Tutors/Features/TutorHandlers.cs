using AiStudentTutor.Modules.Tutors.Domain;
using AiStudentTutor.Shared.Kernel;
using MediatR;

namespace AiStudentTutor.Modules.Tutors.Features;

public record RegisterTutorCommand(
    string Name,
    string Email,
    string Phone,
    List<string> Subjects,
    int ExperienceYears,
    List<string> DocumentUrls,
    Guid UserId
) : IRequest<Result<Tutor>>;

public class RegisterTutorHandler : IRequestHandler<RegisterTutorCommand, Result<Tutor>>
{
    public Task<Result<Tutor>> Handle(RegisterTutorCommand request, CancellationToken ct)
    {
        var tutor = new Tutor
        {
            Name = request.Name,
            Email = request.Email,
            Phone = request.Phone,
            Subjects = request.Subjects,
            ExperienceYears = request.ExperienceYears,
            DocumentUrls = request.DocumentUrls,
            UserId = request.UserId,
            VerificationStatus = VerificationStatus.Pending
        };

        tutor.RaiseDomainEvent(new Tutor.TutorRegistered(tutor.Id, request.UserId));

        return Task.FromResult(Result.Success(tutor));
    }
}
