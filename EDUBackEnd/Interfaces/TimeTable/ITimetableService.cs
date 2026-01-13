using EDUBackEnd.Dtos.Adding;
using EDUBackEnd.Models.Timetable.Lesson;
using EDUBackEnd.Models.Timetable.Scheduler;

namespace EDUBackEnd.Interfaces.TimeTable
{
    public interface ITimetableService
    {

        Task<SchedulerResult> GenerateTimetableAsync(SchedulerRequest request);

        Task<Assingment> AddAssignmentAsync(AssingmentCreateDto dto);
        Task<bool> RemoveAssignmentAsync(int assignmentId);
        Task<bool> UpdateAssignmentAsync(int assignmentId, Assingment updated);

        Task<bool> MarkTeacherAbsentAsync(int teacherId, DateTime day);

        Task<List<Assingment>> GetTimetableForTeacherAsync(int teacherId);
        Task<List<Assingment>> GetTimetableForGroupAsync(int studentGroupId);
        Task<List<Assingment>> GetTimetableForRoomAsync(int roomId);
        Task<List<Assingment>> GetFullTimetableAsync();

        Task<Assingment?> GetAssignmentByCourseIdAsync(int courseId);


    }
}
