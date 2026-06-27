using AiStudentTutor.Modules.Identity.Domain;
using AiStudentTutor.Modules.Identity.Features;
using FluentValidation;

namespace AiStudentTutor.Modules.Identity.Features;

public class RegisterUserCommandValidator : AbstractValidator<RegisterUserCommand>
{
    public RegisterUserCommandValidator()
    {
        RuleFor(x => x.Email).NotEmpty().EmailAddress().MaximumLength(256);
        RuleFor(x => x.Name).NotEmpty().MinimumLength(2).MaximumLength(100);
        RuleFor(x => x.Password).NotEmpty().MinimumLength(6).MaximumLength(100);
        RuleFor(x => x.Role).IsInEnum();
    }
}
