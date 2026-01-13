using EDUBackEnd.Data;
using EDUBackEnd.Dtos.Adding;
using EDUBackEnd.Models.Timetable.Lesson;
using EDUBackEnd.Models.Timetable.TimeSlot;
using EDUBackEnd.Models.Users;
using Microsoft.EntityFrameworkCore;

namespace EDUBackEnd.Services.Mapping
{
    public class AssingmentMapper
    {
        private readonly AppDbContext _context;
        public AssingmentMapper(AppDbContext context)
        {
            _context = context;
        }
        public async Task<Assingment> AddAssingmentAsync(AssingmentCreateDto dto)
        {
            var assignment = new Assingment
            {
                CourseId = dto.CourseId,
                RoomId = dto.RoomId,
                TimeSlotId = dto.TimeSlotId
            };

            _context.Assingments.Add(assignment);
            await _context.SaveChangesAsync();
            return assignment;
        }

        public async Task<Course> AddCourseAsync(CourseCreateDto dto)
        {
            var course = new Course
            {
                Name = dto.Name,
                TeacherId = dto.TeacherId,
                StudentCount = dto.StudentCount,
                LessonCount = dto.LessonCount,
                PreferredTimeSlotIds = dto.PreferredTimeSlotIds,
                StudentGroupId = dto.StudentGroupId
            };

            _context.Courses.Add(course);
            await _context.SaveChangesAsync();
            return course;
        }

    }
}
