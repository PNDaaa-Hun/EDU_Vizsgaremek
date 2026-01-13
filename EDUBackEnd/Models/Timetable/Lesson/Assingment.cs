using EDUBackEnd.Models.Timetable.TimeSlot;
using System.ComponentModel.DataAnnotations.Schema;

namespace EDUBackEnd.Models.Timetable.Lesson
{
    public class Assingment
    {
        public int Id { get; set; }

        [ForeignKey("Course")]
        public int CourseId { get; set; }
        public Course? Course { get; set; }   // ← ADD THIS

        [ForeignKey("CreatedTimeSlot")]
        public int TimeSlotId { get; set; }
        public CreatedTimeSlot? TimeSlot { get; set; } // ← ADD THIS

        [ForeignKey("Room")]
        public int RoomId { get; set; }
        public Room? Room { get; set; } // ← ADD THIS

        // Computed convenience fields
        public int TeacherId => Course?.TeacherId ?? 0;
        public int StudentGroupId => Course?.StudentGroupId ?? 0;
    }
}
