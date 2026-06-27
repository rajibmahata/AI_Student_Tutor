using AiStudentTutor.Modules.Tutors.Domain;
using AiStudentTutor.Modules.Tutors.Features;
using FluentValidation;

namespace AiStudentTutor.Modules.Tutors.Features;

public class RegisterTutorCommandValidator : AbstractValidator<RegisterTutorCommand>
{
    public RegisterTutorCommandValidator()
    {
        RuleFor(x => x.Name).NotEmpty().MinimumLength(2).MaximumLength(100);
        RuleFor(x => x.Email).NotEmpty().EmailAddress().MaximumLength(256);
        RuleFor(x => x.Phone).NotEmpty().MaximumLength(20);
        RuleFor(x => x.Subjects).NotEmpty().Must(s => s.Count > 0).WithMessage("At least one subject is required");
        RuleFor(x => x.ExperienceYears).InclusiveBetween(0, 60);
        RuleFor(x => x.DocumentUrls).NotNull();
        RuleFor(x => x.UserId).NotEmpty();
    }
}
