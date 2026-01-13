using EDUBackEnd.Data;
using EDUBackEnd.Interfaces.TimeTable;
using EDUBackEnd.Models.Timetable.Lesson;
using EDUBackEnd.Models.Timetable.Scheduler;
using EDUBackEnd.Models.Timetable.TimeSlot;
using Microsoft.EntityFrameworkCore;

namespace EDUBackEnd.Services.TimeTable
{
    public class SchedulerService : ISchedulerService
    {
        private readonly AppDbContext _context;
        private readonly SchedulerEngine _engine;

        public SchedulerService(AppDbContext context)
        {
            _context = context;
            _engine = new SchedulerEngine(); // GA Engine
        }

        // ================================================================
        // TIMETABLE OPTIMIZATION (GENETIC ALGORITHM)
        // ================================================================
        public async Task<SchedulerResult> OptimizeAsync(SchedulerRequest request)
        {
            var result = _engine.Generate(request);

            if (result.Assingments != null)
            {
                _context.Assingments.AddRange(result.Assingments);
                await _context.SaveChangesAsync();
            }

            return result;
        }

        // ================================================================
        // COURSES CRUD
        // ================================================================
        public async Task<List<Course>> GetCoursesAsync()
        {
            return await _context.Courses.ToListAsync();
        }

        public async Task<Course?> GetCourseByIdAsync(int id)
        {
            return await _context.Courses.FindAsync(id);
        }

        public async Task<Course> AddCourseAsync(Course course)
        {
            _context.Courses.Add(course);
            await _context.SaveChangesAsync();
            return course;
        }

        public async Task<Course?> UpdateCourseAsync(int id, Course course)
        {
            var existing = await _context.Courses.FindAsync(id);
            if (existing == null) return null;

            existing.Name = course.Name;
            existing.TeacherId = course.TeacherId;
            existing.StudentCount = course.StudentCount;
            existing.PreferredTimeSlotIds = course.PreferredTimeSlotIds;

            await _context.SaveChangesAsync();
            return existing;
        }

        public async Task<bool> DeleteCourseAsync(int id)
        {
            var course = await _context.Courses.FindAsync(id);
            if (course == null) return false;

            _context.Courses.Remove(course);
            return await _context.SaveChangesAsync() > 0;
        }

        // ================================================================
        // ROOMS CRUD
        // ================================================================
        public async Task<List<Room>> GetRoomsAsync()
        {
            return await _context.Rooms.AsNoTracking().ToListAsync();
        }

        public async Task<Room?> GetRoomByIdAsync(int id)
        {
            return await _context.Rooms.AsNoTracking().FirstOrDefaultAsync(r => r.Id == id);
        }

        public async Task<Room> AddRoomAsync(Room room)
        {
            _context.Rooms.Add(room);
            await _context.SaveChangesAsync();
            return room;
        }

        public async Task<Room?> UpdateRoomAsync(int id, Room room)
        {
            var existing = await _context.Rooms.FindAsync(id);
            if (existing == null) return null;

            existing.Name = room.Name;
            existing.Capacity = room.Capacity;
            existing.SchoolId = room.SchoolId;

            await _context.SaveChangesAsync();
            return existing;
        }

        public async Task<bool> DeleteRoomAsync(int id)
        {
            var room = await _context.Rooms.FindAsync(id);
            if (room == null) return false;

            _context.Rooms.Remove(room);
            return await _context.SaveChangesAsync() > 0;
        }

        // ================================================================
        // TIME SLOTS CRUD
        // ================================================================
        public async Task<List<CreatedTimeSlot>> GetTimeSlotsAsync()
        {
            return await _context.TimeSlots.ToListAsync();
        }

        public async Task<CreatedTimeSlot?> GetTimeSlotByIdAsync(int id)
        {
            return await _context.TimeSlots.FindAsync(id);
        }

        public async Task<CreatedTimeSlot> AddTimeSlotAsync(CreatedTimeSlot slot)
        {
            _context.TimeSlots.Add(slot);
            await _context.SaveChangesAsync();
            return slot;
        }

        public async Task<CreatedTimeSlot?> UpdateTimeSlotAsync(int id, CreatedTimeSlot slot)
        {
            var existing = await _context.TimeSlots.FindAsync(id);
            if (existing == null) return null;

            existing.Day = slot.Day;
            existing.Start = slot.Start;
            existing.End = slot.End;

            await _context.SaveChangesAsync();
            return existing;
        }

        public async Task<bool> DeleteTimeSlotAsync(int id)
        {
            var slot = await _context.TimeSlots.FindAsync(id);
            if (slot == null) return false;

            _context.TimeSlots.Remove(slot);
            return await _context.SaveChangesAsync() > 0;
        }

        // ================================================================
        // ASSIGNMENTS CRUD
        // ================================================================
        public async Task<List<Assingment>> GetAssignmentsAsync()
        {
            return await _context.Assingments
                .Include(a => a.Course)
                .Include(a => a.Room)
                .Include(a => a.TimeSlot)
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

        public async Task<Assingment> AddAssignmentAsync(Assingment assignment)
        {
            _context.Assingments.Add(assignment);
            await _context.SaveChangesAsync();
            return assignment;
        }

        public async Task<Assingment?> UpdateAssignmentAsync(int courseId, Assingment assignment)
        {
            var existing = await _context.Assingments
                .FirstOrDefaultAsync(a => a.CourseId == courseId);

            if (existing == null) return null;

            existing.CourseId = assignment.CourseId;
            existing.RoomId = assignment.RoomId;
            existing.TimeSlotId = assignment.TimeSlotId;

            await _context.SaveChangesAsync();
            return existing;
        }

        public async Task<bool> DeleteAssignmentAsync(int courseId)
        {
            var assignment = await _context.Assingments
                .FirstOrDefaultAsync(a => a.CourseId == courseId);

            if (assignment == null) return false;

            _context.Assingments.Remove(assignment);
            return await _context.SaveChangesAsync() > 0;
        }
    }
}
