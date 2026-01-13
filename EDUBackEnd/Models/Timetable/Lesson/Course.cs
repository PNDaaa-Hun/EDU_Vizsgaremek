using EDUBackEnd.Models.Users;
using System.ComponentModel.DataAnnotations.Schema;

namespace EDUBackEnd.Models.Timetable.Lesson
{
    public class Course
    {
        public int Id { get; set; }
        public required string Name { get; set; }
        [ForeignKey("Teacher")]
        public int TeacherId { get; set; }
        public Teacher? Teacher { get; set; }
        public int StudentCount { get; set; }
        public int LessonCount { get; set; }
        public List<int>? PreferredTimeSlotIds { get; set; }
        public int StudentGroupId { get; set; }
        public StudentGroup? StudentGroup { get; set; }
    }
}
