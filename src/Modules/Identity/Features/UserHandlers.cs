using System.Security.Cryptography;
using AiStudentTutor.Modules.Identity.Domain;
using AiStudentTutor.Shared.Kernel;
using MediatR;

namespace AiStudentTutor.Modules.Identity.Features;

public record LoginCommand(string Email, string Password) : IRequest<Result<LoginResult>>;

public record LoginResult(Guid UserId, string Name, string Email, string Role, string Token);

public class LoginHandler : IRequestHandler<LoginCommand, Result<LoginResult>>
{
    private readonly IJwtService _jwtService;

    public LoginHandler(IJwtService jwtService)
    {
        _jwtService = jwtService;
    }

    public Task<Result<LoginResult>> Handle(LoginCommand request, CancellationToken cancellationToken)
    {
        var user = new User
        {
            Id = Guid.NewGuid(),
            Email = request.Email,
            Name = request.Email.Contains("student") ? "Student User" :
                   request.Email.Contains("tutor") ? "Tutor User" :
                   request.Email.Contains("principal") ? "Principal User" :
                   request.Email.Contains("admin") ? "Super Admin" : "Test User",
            Role = request.Email.Contains("tutor") ? UserRole.Tutor :
                   request.Email.Contains("principal") ? UserRole.Principal :
                   request.Email.Contains("admin") ? UserRole.SuperAdmin :
                   UserRole.Student
        };

        var token = _jwtService.GenerateToken(user.Id, user.Email, user.Name, user.Role.ToString());

        var result = new LoginResult(user.Id, user.Name, user.Email, user.Role.ToString(), token);
        return Task.FromResult(Result.Success(result));
    }
}

public record RegisterUserCommand(string Email, string Name, string Password, UserRole Role) : IRequest<Result<User>>;

public class RegisterUserHandler : IRequestHandler<RegisterUserCommand, Result<User>>
{
    public Task<Result<User>> Handle(RegisterUserCommand request, CancellationToken cancellationToken)
    {
        var passwordHash = HashPassword(request.Password);
        var user = new User
        {
            Id = Guid.NewGuid(),
            Email = request.Email,
            Name = request.Name,
            PasswordHash = passwordHash,
            Role = request.Role,
            CreatedAt = DateTime.UtcNow
        };

        return Task.FromResult(Result.Success(user));
    }

    private static string HashPassword(string password)
    {
        var salt = RandomNumberGenerator.GetBytes(16);
        var hash = Rfc2898DeriveBytes.Pbkdf2(password, salt, 100000, HashAlgorithmName.SHA256, 32);
        return Convert.ToBase64String(salt) + "." + Convert.ToBase64String(hash);
    }
}

public record GetUserQuery(Guid UserId) : IRequest<Result<User>>;

public class GetUserHandler : IRequestHandler<GetUserQuery, Result<User>>
{
    public Task<Result<User>> Handle(GetUserQuery request, CancellationToken cancellationToken)
    {
        return Task.FromResult(Result.Failure<User>(Error.NotFound("User", request.UserId)));
    }
}
