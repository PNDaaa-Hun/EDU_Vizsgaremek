using EDUBackEnd.Dtos.Adding;
using EDUBackEnd.Interfaces.TimeTable;
using EDUBackEnd.Models.Timetable.Lesson;
using EDUBackEnd.Models.Timetable.Scheduler;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace EDUBackEnd.Controllers.TimeTable
{
    [Route("api/[controller]")]
    [ApiController]
    public class TimetableController : ControllerBase
    {
        private readonly ITimetableService _timetableService;

        public TimetableController(ITimetableService timetableService)
        {
            _timetableService = timetableService;
        }

        // ================================================================
        // GENERATE TIMETABLE USING SCHEDULER
        // ================================================================
        [HttpPost("generate")]
        public async Task<IActionResult> Generate([FromBody] SchedulerRequest request)
        {
            var result = await _timetableService.GenerateTimetableAsync(request);
            return Ok(result);
        }

        // ================================================================
        // ASSIGNMENTS CRUD (uses DTO for POST)
        // ================================================================
        [HttpPost("assignments")]
        public async Task<ActionResult<Assingment>> CreateAssignment([FromBody] AssingmentCreateDto dto)
        {
            var assignment = await _timetableService.AddAssignmentAsync(dto);
            return CreatedAtAction(nameof(GetAssignmentByCourseId), new { courseId = assignment }, assignment);
        }

        [HttpGet("assignments/{courseId}")]
        public async Task<ActionResult<Assingment>> GetAssignmentByCourseId(int courseId)
        {
            var assignment = await _timetableService.GetAssignmentByCourseIdAsync(courseId);
            if (assignment == null) return NotFound();
            return Ok(assignment);
        }

        [HttpDelete("assignments/{id}")]
        public async Task<IActionResult> DeleteAssignment(int id)
        {
            var deleted = await _timetableService.RemoveAssignmentAsync(id);
            if (!deleted) return NotFound();
            return NoContent();
        }

        [HttpPut("assignments/{id}")]
        public async Task<IActionResult> UpdateAssignment(int id, [FromBody] Assingment dto)
        {
            var updated = await _timetableService.UpdateAssignmentAsync(id, dto);
            if (updated == null) return NotFound();
            return Ok(updated);
        }

        // ================================================================
        // TEACHER ABSENCE HANDLING
        // ================================================================
        [HttpPost("teacher-absent/{teacherId}")]
        public async Task<IActionResult> MarkTeacherAbsent(int teacherId, [FromQuery] DateTime day)
        {
            var result = await _timetableService.MarkTeacherAbsentAsync(teacherId, day);
            return Ok(result);
        }

        // ================================================================
        // GET TIMETABLE BY TEACHER, GROUP OR ROOM
        // ================================================================
        [HttpGet("teacher/{teacherId}")]
        public async Task<IActionResult> GetTeacherTimetable(int teacherId)
        {
            var result = await _timetableService.GetTimetableForTeacherAsync(teacherId);
            return Ok(result);
        }

        [HttpGet("group/{groupId}")]
        public async Task<IActionResult> GetGroupTimetable(int groupId)
        {
            var result = await _timetableService.GetTimetableForGroupAsync(groupId);
            return Ok(result);
        }

        [HttpGet("room/{roomId}")]
        public async Task<IActionResult> GetRoomTimetable(int roomId)
        {
            var result = await _timetableService.GetTimetableForRoomAsync(roomId);
            return Ok(result);
        }

        [HttpGet("full")]
        public async Task<IActionResult> GetFullTimetable()
        {
            var result = await _timetableService.GetFullTimetableAsync();
            return Ok(result);
        }
    }
}
