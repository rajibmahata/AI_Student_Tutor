namespace AiStudentTutor.Shared.Kernel;

public abstract class BaseEntity
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public DateTime CreatedAt { get; protected set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; protected set; }

    private readonly List<IDomainEvent> _domainEvents = [];
    public IReadOnlyCollection<IDomainEvent> DomainEvents => _domainEvents.AsReadOnly();

    public void RaiseDomainEvent(IDomainEvent domainEvent) => _domainEvents.Add(domainEvent);
    public void ClearDomainEvents() => _domainEvents.Clear();
}

public interface IDomainEvent { }

public class Result
{
    public bool IsSuccess { get; }
    public bool IsFailure => !IsSuccess;
    public Error? Error { get; }

    protected Result(bool isSuccess, Error? error)
    {
        IsSuccess = isSuccess;
        Error = error;
    }

    public static Result Success() => new(true, null);
    public static Result Failure(Error error) => new(false, error);
    public static Result<T> Success<T>(T value) => new(true, null, value);
    public static Result<T> Failure<T>(Error error) => new(false, error, default);
}

public class Result<T> : Result
{
    public T? Value { get; }

    internal Result(bool isSuccess, Error? error, T? value) : base(isSuccess, error)
    {
        Value = value;
    }
}

public record Error(string Code, string Message)
{
    public static Error None => new(string.Empty, string.Empty);
    public static Error NotFound(string entity, Guid id) => new($"{entity}.NotFound", $"{entity} with id {id} was not found.");
    public static Error Validation(string message) => new("Validation.Error", message);
    public static Error Unauthorized(string message) => new("Auth.Unauthorized", message);
}
