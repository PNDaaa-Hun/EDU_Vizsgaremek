using System.ComponentModel.DataAnnotations;

namespace EDUBackEnd.Models.Timetable.Lesson
{
    public class Lesson
    {
        [Key]
        public int Id { get; set; } // Primary key
        public int CourseId { get; set; }
        public Course? Course { get; set; }
        public required string Title { get; set; } // Title of the lesson
        public required IFormFile Curriculum { get; set; } // Curriculum file for Teacher
        public List<string>? Notes { get; set; } // Additional notes or comments
        public required int Times { get; set; } // How many lesson should have in a week

    }
}
