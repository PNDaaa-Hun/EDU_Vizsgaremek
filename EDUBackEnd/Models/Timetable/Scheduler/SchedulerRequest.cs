using EDUBackEnd.Models.Timetable.Lesson;
using EDUBackEnd.Models.Timetable.Options;
using EDUBackEnd.Models.Timetable.TimeSlot;
using EDUBackEnd.Models.Users;

namespace EDUBackEnd.Models.Timetable.Scheduler
{
    public class SchedulerRequest
    {
        public List<Course> Courses { get; set; } = new();
        public List<Teacher> Teachers { get; set; } = new();
        public List<Room> Rooms { get; set; } = new();
        public List<CreatedTimeSlot> TimeSlots { get; set; } = new();
        public OptimizationOptions Options { get; set; } = new();
    }
}
