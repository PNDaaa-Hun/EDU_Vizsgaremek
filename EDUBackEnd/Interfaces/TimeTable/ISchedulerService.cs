using EDUBackEnd.Models.Timetable.Lesson;
using EDUBackEnd.Models.Timetable.Scheduler;
using EDUBackEnd.Models.Timetable.TimeSlot;

namespace EDUBackEnd.Interfaces.TimeTable
{
    public interface ISchedulerService
    {
        Task<SchedulerResult> OptimizeAsync(SchedulerRequest request);
        Task<List<Course>> GetCoursesAsync();
        Task<Course?> GetCourseByIdAsync(int id);
        Task<Course> AddCourseAsync(Course course);
        Task<Course?> UpdateCourseAsync(int id, Course course);
        Task<bool> DeleteCourseAsync(int id);

        Task<List<Room>> GetRoomsAsync();
        Task<Room?> GetRoomByIdAsync(int id);
        Task<Room> AddRoomAsync(Room room);
        Task<Room?> UpdateRoomAsync(int id, Room room);
        Task<bool> DeleteRoomAsync(int id);

        Task<List<CreatedTimeSlot>> GetTimeSlotsAsync();
        Task<CreatedTimeSlot?> GetTimeSlotByIdAsync(int id);
        Task<CreatedTimeSlot> AddTimeSlotAsync(CreatedTimeSlot slot);
        Task<CreatedTimeSlot?> UpdateTimeSlotAsync(int id, CreatedTimeSlot slot);
        Task<bool> DeleteTimeSlotAsync(int id);

        Task<List<Assingment>> GetAssignmentsAsync();
        Task<Assingment?> GetAssignmentByCourseIdAsync(int courseId);
        Task<Assingment> AddAssignmentAsync(Assingment assignment);
        Task<Assingment?> UpdateAssignmentAsync(int courseId, Assingment assignment);
        Task<bool> DeleteAssignmentAsync(int courseId);
    }
}
