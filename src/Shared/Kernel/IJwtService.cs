namespace AiStudentTutor.Shared.Kernel;

public interface IJwtService
{
    string GenerateToken(Guid userId, string email, string name, string role);
}
