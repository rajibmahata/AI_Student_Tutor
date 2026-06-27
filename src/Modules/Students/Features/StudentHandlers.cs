using AiStudentTutor.Modules.Students.Domain;
using AiStudentTutor.Shared.Kernel;
using MediatR;

namespace AiStudentTutor.Modules.Students.Features;

public record RegisterStudentCommand(
    string Name,
    int Age,
    string Gender,
    int Grade,
    string School,
    string Country,
    string State,
    string District,
    string Address,
    string PreferredLanguage,
    LearningStyle LearningStyle,
    Guid UserId
) : IRequest<Result<Student>>;

public class RegisterStudentHandler : IRequestHandler<RegisterStudentCommand, Result<Student>>
{
    public Task<Result<Student>> Handle(RegisterStudentCommand request, CancellationToken ct)
    {
        var student = new Student
        {
            Name = request.Name,
            Age = request.Age,
            Gender = request.Gender,
            Grade = request.Grade,
            School = request.School,
            Country = request.Country,
            State = request.State,
            District = request.District,
            Address = request.Address,
            PreferredLanguage = request.PreferredLanguage,
            LearningStyle = request.LearningStyle,
            UserId = request.UserId,
            AiProfileCreated = true
        };

        student.RaiseDomainEvent(new Student.StudentRegistered(student.Id, request.UserId));

        return Task.FromResult(Result.Success(student));
    }
}

public record GetStudentQuery(Guid StudentId) : IRequest<Result<Student>>;

public class GetStudentHandler : IRequestHandler<GetStudentQuery, Result<Student>>
{
    public Task<Result<Student>> Handle(GetStudentQuery request, CancellationToken ct)
    {
        return Task.FromResult(Result.Failure<Student>(Error.NotFound("Student", request.StudentId)));
    }
}
