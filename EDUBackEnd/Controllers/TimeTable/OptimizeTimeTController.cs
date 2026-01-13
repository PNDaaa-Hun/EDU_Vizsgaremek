using EDUBackEnd.Interfaces.TimeTable;
using EDUBackEnd.Models.Timetable.Lesson;
using EDUBackEnd.Models.Timetable.Scheduler;
using EDUBackEnd.Models.Timetable.TimeSlot;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace EDUBackEnd.Controllers.TimeTable
{
    [Route("api/[controller]")]
    [ApiController]
    public class OptimizeTimeTController : ControllerBase
    {
        private readonly ISchedulerService _service;

        public OptimizeTimeTController(ISchedulerService service)
        {
            _service = service;
        }

        [HttpPost("optimize")]
        public async Task<IActionResult> Optimize([FromBody] SchedulerRequest request)
        {
            var result = await _service.OptimizeAsync(request);
            return Ok(result);
        }

        // ----- Course CRUD -----
        [HttpGet("courses")] public async Task<IActionResult> GetCourses() => Ok(await _service.GetCoursesAsync());
        [HttpGet("courses/{id}")] public async Task<IActionResult> GetCourse(int id) => Ok(await _service.GetCourseByIdAsync(id));
        [HttpPost("courses")] public async Task<IActionResult> AddCourse([FromBody] Course course) => Ok(await _service.AddCourseAsync(course));
        [HttpPut("courses/{id}")] public async Task<IActionResult> UpdateCourse(int id, [FromBody] Course course) => Ok(await _service.UpdateCourseAsync(id, course));
        [HttpDelete("courses/{id}")] public async Task<IActionResult> DeleteCourse(int id) => Ok(await _service.DeleteCourseAsync(id));

        // ----- Room CRUD -----
        [HttpGet("rooms")] public async Task<IActionResult> GetRooms() => Ok(await _service.GetRoomsAsync());
        [HttpGet("rooms/{id}")] public async Task<IActionResult> GetRoom(int id) => Ok(await _service.GetRoomByIdAsync(id));
        [HttpPost("rooms")] public async Task<IActionResult> AddRoom([FromBody] Room room) => Ok(await _service.AddRoomAsync(room));
        [HttpPut("rooms/{id}")] public async Task<IActionResult> UpdateRoom(int id, [FromBody] Room room) => Ok(await _service.UpdateRoomAsync(id, room));
        [HttpDelete("rooms/{id}")] public async Task<IActionResult> DeleteRoom(int id) => Ok(await _service.DeleteRoomAsync(id));

        // ----- TimeSlot CRUD -----
        [HttpGet("timeslots")] public async Task<IActionResult> GetTimeSlots() => Ok(await _service.GetTimeSlotsAsync());
        [HttpGet("timeslots/{id}")] public async Task<IActionResult> GetTimeSlot(int id) => Ok(await _service.GetTimeSlotByIdAsync(id));
        [HttpPost("timeslots")] public async Task<IActionResult> AddTimeSlot([FromBody] CreatedTimeSlot slot) => Ok(await _service.AddTimeSlotAsync(slot));
        [HttpPut("timeslots/{id}")] public async Task<IActionResult> UpdateTimeSlot(int id, [FromBody] CreatedTimeSlot slot) => Ok(await _service.UpdateTimeSlotAsync(id, slot));
        [HttpDelete("timeslots/{id}")] public async Task<IActionResult> DeleteTimeSlot(int id) => Ok(await _service.DeleteTimeSlotAsync(id));

        // ----- Assignment CRUD -----
        [HttpGet("assignments")] public async Task<IActionResult> GetAssignments() => Ok(await _service.GetAssignmentsAsync());
        [HttpGet("assignments/{courseId}")] public async Task<IActionResult> GetAssignment(int courseId) => Ok(await _service.GetAssignmentByCourseIdAsync(courseId));
        [HttpPost("assignments")] public async Task<IActionResult> AddAssignment([FromBody] Assingment assignment) => Ok(await _service.AddAssignmentAsync(assignment));
        [HttpPut("assignments/{courseId}")] public async Task<IActionResult> UpdateAssignment(int courseId, [FromBody] Assingment assignment) => Ok(await _service.UpdateAssignmentAsync(courseId, assignment));
        [HttpDelete("assignments/{courseId}")] public async Task<IActionResult> DeleteAssignment(int courseId) => Ok(await _service.DeleteAssignmentAsync(courseId));
    }
}