using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EDUBackEnd.Models.Timetable.Lesson
{
    public class Room
    {
        [Key]
        public int Id { get; set; }
        public required string Name { get; set; }
        public required int Capacity { get; set; }

        [ForeignKey("School")]
        public int SchoolId { get; set; }
    }
}
