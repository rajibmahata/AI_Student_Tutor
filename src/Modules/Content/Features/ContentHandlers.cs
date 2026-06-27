using AiStudentTutor.Shared.Kernel;
using MediatR;
using ContentDomain = AiStudentTutor.Modules.Content.Domain;

namespace AiStudentTutor.Modules.Content.Features;

public record UploadContentCommand(
    string Title,
    string Subject,
    string Chapter,
    int Grade,
    string Language,
    Stream FileStream,
    string FileName,
    long FileSize,
    Guid UploadedBy
) : IRequest<Result<ContentDomain.Content>>;

public class UploadContentHandler : IRequestHandler<UploadContentCommand, Result<ContentDomain.Content>>
{
    public Task<Result<ContentDomain.Content>> Handle(UploadContentCommand request, CancellationToken ct)
    {
        var content = new ContentDomain.Content
        {
            Title = request.Title,
            Subject = request.Subject,
            Chapter = request.Chapter,
            Grade = request.Grade,
            Language = request.Language,
            UploadedBy = request.UploadedBy,
            FileSizeBytes = request.FileSize,
            BlobUrl = $"https://storage/pdfs/{Guid.NewGuid()}/{request.FileName}",
            Status = ContentDomain.ContentStatus.Uploaded
        };

        content.RaiseDomainEvent(new ContentDomain.Content.ContentUploaded(content.Id));

        return Task.FromResult(Result.Success(content));
    }
}

public record GetContentQuery(Guid ContentId) : IRequest<Result<ContentDomain.Content>>;

public class GetContentHandler : IRequestHandler<GetContentQuery, Result<ContentDomain.Content>>
{
    public Task<Result<ContentDomain.Content>> Handle(GetContentQuery request, CancellationToken ct)
    {
        return Task.FromResult(Result.Failure<ContentDomain.Content>(Error.NotFound("Content", request.ContentId)));
    }
}

public record ListContentQuery(
    string? Subject,
    string? Status,
    int Page = 1,
    int PageSize = 20
) : IRequest<Result<List<ContentDomain.Content>>>;

public class ListContentHandler : IRequestHandler<ListContentQuery, Result<List<ContentDomain.Content>>>
{
    public Task<Result<List<ContentDomain.Content>>> Handle(ListContentQuery request, CancellationToken ct)
    {
        return Task.FromResult(Result.Success(new List<ContentDomain.Content>()));
    }
}

public record ApproveContentCommand(Guid ContentId, Guid TutorId) : IRequest<Result<ContentDomain.Content>>;

public class ApproveContentHandler : IRequestHandler<ApproveContentCommand, Result<ContentDomain.Content>>
{
    public Task<Result<ContentDomain.Content>> Handle(ApproveContentCommand request, CancellationToken ct)
    {
        var content = new ContentDomain.Content
        {
            Id = request.ContentId,
            Status = ContentDomain.ContentStatus.Published,
            ReviewedAt = DateTime.UtcNow,
            ReviewedBy = request.TutorId
        };
        content.RaiseDomainEvent(new ContentDomain.Content.ContentApproved(request.ContentId, request.TutorId));
        return Task.FromResult(Result.Success(content));
    }
}

public record RejectContentCommand(Guid ContentId, Guid TutorId, string Reason) : IRequest<Result<ContentDomain.Content>>;

public class RejectContentHandler : IRequestHandler<RejectContentCommand, Result<ContentDomain.Content>>
{
    public Task<Result<ContentDomain.Content>> Handle(RejectContentCommand request, CancellationToken ct)
    {
        var content = new ContentDomain.Content
        {
            Id = request.ContentId,
            Status = ContentDomain.ContentStatus.Rejected,
            RejectionReason = request.Reason,
            ReviewedAt = DateTime.UtcNow,
            ReviewedBy = request.TutorId
        };
        content.RaiseDomainEvent(new ContentDomain.Content.ContentRejected(request.ContentId, request.TutorId, request.Reason));
        return Task.FromResult(Result.Success(content));
    }
}

public record ModifyContentCommand(Guid ContentId, Guid TutorId, string ModifiedLesson) : IRequest<Result<ContentDomain.Content>>;

public class ModifyContentHandler : IRequestHandler<ModifyContentCommand, Result<ContentDomain.Content>>
{
    public Task<Result<ContentDomain.Content>> Handle(ModifyContentCommand request, CancellationToken ct)
    {
        var content = new ContentDomain.Content
        {
            Id = request.ContentId,
            AiGeneratedLesson = request.ModifiedLesson,
            Status = ContentDomain.ContentStatus.Published,
            ReviewedAt = DateTime.UtcNow,
            ReviewedBy = request.TutorId
        };
        return Task.FromResult(Result.Success(content));
    }
}
