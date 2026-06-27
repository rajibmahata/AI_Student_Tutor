using AiStudentTutor.Modules.Students.Domain;
using AiStudentTutor.Modules.Students.Features;
using FluentValidation;

namespace AiStudentTutor.Modules.Students.Features;

public class RegisterStudentCommandValidator : AbstractValidator<RegisterStudentCommand>
{
    public RegisterStudentCommandValidator()
    {
        RuleFor(x => x.Name).NotEmpty().MinimumLength(2).MaximumLength(100);
        RuleFor(x => x.Age).InclusiveBetween(3, 100);
        RuleFor(x => x.Gender).NotEmpty();
        RuleFor(x => x.Grade).InclusiveBetween(1, 12);
        RuleFor(x => x.School).NotEmpty().MaximumLength(200);
        RuleFor(x => x.Country).NotEmpty().MaximumLength(100);
        RuleFor(x => x.State).NotEmpty().MaximumLength(100);
        RuleFor(x => x.PreferredLanguage).NotEmpty().MaximumLength(50);
        RuleFor(x => x.LearningStyle).IsInEnum();
        RuleFor(x => x.UserId).NotEmpty();
    }
}
