using EDUBackEnd.Data;
using EDUBackEnd.Dtos.Adding;
using EDUBackEnd.Interfaces.TimeTable;
using EDUBackEnd.Models.Timetable.Lesson;
using EDUBackEnd.Models.Timetable.Scheduler;
using Microsoft.EntityFrameworkCore;

namespace EDUBackEnd.Services.TimeTable
{
    public class TimetableService : ITimetableService
    {
        private readonly AppDbContext _context;

        public TimetableService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<SchedulerResult> GenerateTimetableAsync(SchedulerRequest request)
        {
            var engine = new SchedulerEngine();
            var result = engine.Generate(request);

            _context.Assingments.AddRange(result.Assingments!);
            await _context.SaveChangesAsync();
            return result;
        }

        public async Task<Assingment> AddAssignmentAsync(AssingmentCreateDto dto)
        {
            var assingment = new Assingment
            {
                CourseId = dto.CourseId,
                RoomId = dto.RoomId,
                TimeSlotId = dto.TimeSlotId,
            };
            await _context.Entry(assingment).Reference(a => a.Course).LoadAsync();
            await _context.Entry(assingment).Reference(a => a.Room).LoadAsync();
            await _context.Entry(assingment).Reference(a => a.TimeSlot).LoadAsync();

            return assingment;
        }

        public async Task<bool> RemoveAssignmentAsync(int assignmentId)
        {
            var found = await _context.Assingments.FindAsync(assignmentId);
            if (found == null) return false;

            _context.Assingments.Remove(found);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> UpdateAssignmentAsync(int assignmentId, Assingment updated)
        {
            var existing = await _context.Assingments.FindAsync(assignmentId);
            if (existing == null) return false;

            existing.CourseId = updated.CourseId;
            existing.TimeSlotId = updated.TimeSlotId;
            existing.RoomId = updated.RoomId;

            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> MarkTeacherAbsentAsync(int teacherId, DateTime day)
        {
            var assignments = await _context.Assingments
        .Include(a => a.TimeSlot)
        .Include(a => a.Course)
        .Where(a => a.Course!.TeacherId == teacherId &&
                    a.TimeSlot!.Day == day.DayOfWeek)
        .ToListAsync();

            if (!assignments.Any())
                return false;

            _context.Assingments.RemoveRange(assignments);
            await _context.SaveChangesAsync();

            // RERUN SCHEDULER ONLY FOR THIS TEACHER'S COURSES
            var request = new SchedulerRequest
            {
                Courses = await _context.Courses
                    .Where(c => c.TeacherId == teacherId)
                    .ToListAsync(),

                Rooms = await _context.Rooms.ToListAsync(),
                TimeSlots = await _context.TimeSlots.ToListAsync(),
                Teachers = await _context.Teachers.ToListAsync()
            };

            var engine = new SchedulerEngine();
            var result = engine.Generate(request);

            _context.Assingments.AddRange(result.Assingments!);
            await _context.SaveChangesAsync();

            return true;
        }

        public async Task<List<Assingment>> GetTimetableForTeacherAsync(int teacherId)
        {
            return await _context.Assingments
                .Include(a => a.Course)
                .Include(a => a.TimeSlot)
                .Include(a => a.Room)
                .Where(a => a.Course!.TeacherId == teacherId)
                .OrderBy(a => a.TimeSlot!.Day)
                .ThenBy(a => a.TimeSlot!.Start)
                .ToListAsync();
        }

        public async Task<List<Assingment>> GetTimetableForGroupAsync(int studentGroupId)
        {
            return await _context.Assingments
                .Include(a => a.Course)
                .Include(a => a.TimeSlot)
                .Include(a => a.Room)
                .Where(a => a.Course!.StudentGroupId == studentGroupId)
                .OrderBy(a => a.TimeSlot!.Day)
                .ThenBy(a => a.TimeSlot!.Start)
                .ToListAsync();
        }

        public async Task<List<Assingment>> GetTimetableForRoomAsync(int roomId)
        {
            return await _context.Assingments
                .Include(a => a.Course)
                .Include(a => a.TimeSlot)
                .Include(a => a.Room)
                .Where(a => a.RoomId == roomId)
                .OrderBy(a => a.TimeSlot!.Day)
                .ThenBy(a => a.TimeSlot!.Start)
                .ToListAsync();
        }

        public async Task<List<Assingment>> GetFullTimetableAsync()
        {
            return await _context.Assingments
                .Include(a => a.Course!)
                .Include(a => a.Room!)
                .Include(a => a.TimeSlot!)
                .OrderBy(a => a.TimeSlot!.Day)
                .ThenBy(a => a.TimeSlot!.Start)
                .ToListAsync();
        }
        public async Task<Assingment?> GetAssignmentByCourseIdAsync(int courseId)
        {
            return await _context.Assingments
                .Include(a => a.Course)
                .Include(a => a.Room)
                .Include(a => a.TimeSlot)
                .FirstOrDefaultAsync(a => a.CourseId == courseId);
        }

    }
}
