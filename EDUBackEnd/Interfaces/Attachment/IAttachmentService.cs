using EDUBackEnd.Dtos.Adding;

namespace EDUBackEnd.Interfaces.Attachment
{
    public interface IAttachmentService
    {
        Task<Guid> UploadAsync(IFormFile file);
        Task<(FileStream Stream, Models.Attachment.Attachment Meta)> DownloadAsync(Guid attachmentId);
        Task DeleteAsync(Guid attachmentId);
    }
}
