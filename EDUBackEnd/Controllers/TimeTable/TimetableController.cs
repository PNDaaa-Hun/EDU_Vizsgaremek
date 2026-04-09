using EDUBackEnd.Dtos.TimeTable;
using EDUBackEnd.Services.School;
using EDUBackEnd.Services.Timetable;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace EDUBackEnd.Controllers.Timetable
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class TimeTableController : ControllerBase
    {
        private readonly ScheduleService _scheduleService;
        private readonly TimeTableGenerateService _generateService;
        private readonly SchoolSetupService _setupService;
        public TimeTableController(ScheduleService scheduleService,
            TimeTableGenerateService generateService,
            SchoolSetupService setupService)
        {
            _scheduleService = scheduleService;
            _generateService = generateService;
            _setupService = setupService;
        }
        [HttpPost]
        public async Task<IActionResult> Add([FromBody] CreateScheduleDto dto)
        {
            try
            {
                await _scheduleService.AddEntryAsync(
                    dto.SchoolClassId,
                    dto.SubjectId,
                    dto.TeacherId,
                    dto.TimeSlotId
                    );
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var schedule = await _scheduleService.GetScheduleAsync();
            return Ok(schedule);
        }
        [HttpPost("generate")]
        public async Task<IActionResult> Generate()
        {
            try
            {
                await _generateService.GenerateTimeTable();
                return Ok("Timetable generated successfully.");
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("setup")]
        public async Task<IActionResult> SetupSchool()
        {
            await _setupService.SeedBasicDataAsync();
            return Ok("School initialized.");
        }
    }
}
