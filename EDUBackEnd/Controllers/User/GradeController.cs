using EDUBackEnd.Data;
using EDUBackEnd.Dtos.Adding;
using EDUBackEnd.Dtos.Update;
using EDUBackEnd.Enums;
using EDUBackEnd.Interfaces.User;
using EDUBackEnd.Models.Users;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace EDUBackEnd.Controllers.User
{
    [Route("api/[controller]")]
    [ApiController]
    public class GradeController : ControllerBase
    {
        private readonly IGradeService _gradeService;
        public GradeController(IGradeService gradeService)
        {
            _gradeService = gradeService;
        }
        [Authorize(Roles = "Teacher")]
        [HttpPost("grades")]
        public async Task<IActionResult> AddGrade(AddGradeDto dto)
        {
            var result = _gradeService.AddGradesAsync(dto);
            if (result == null)
            {
                return BadRequest("Failed to add grade.");
            }
            return Ok(result);

        }
        [Authorize(Roles = "Teacher")]
        [Authorize(Roles = "Student")]
        [HttpGet("/grades")]
        public async Task<IActionResult> GetGrades()
        {
            var grades = _gradeService.GetGrades();
            return Ok(grades);
        }
        [Authorize(Roles = "Teacher")]
        [HttpDelete("grades/{id}")]
        public async Task<IActionResult> DeleteGrade(int id)
        {
            await _gradeService.DeleteGrades(id);
            return NoContent();
        }
        [Authorize(Roles = "Teacher")]
        [HttpPut("grades/{id}")]
        public async Task<IActionResult> UpdateGrade(int id, UpdateGradeDto gradeDto)
        {
            var existingGrade = await _gradeService.GetGradesById(id);
            if (existingGrade == null)
            {
                return NotFound("Grade not found.");
            }
            existingGrade.StudentId = gradeDto.StudentId ?? existingGrade.StudentId;
            existingGrade.Subject = gradeDto.Subject ?? existingGrade.Subject;
            existingGrade.GradeType = gradeDto.GradeType;
            existingGrade.Value = gradeDto.Value ?? existingGrade.Value;
            existingGrade.UpdatedAt = DateTime.UtcNow;
            await _gradeService.UpdateGrades(existingGrade);
            return Ok(existingGrade);
        }
        [Authorize(Roles = "Teacher")]
        [HttpPost("grades/{id}")]
        public async Task<IActionResult> GetGradeById(int id)
        {
            var grade = await _gradeService.GetGradesById(id);
            if (grade == null)
            {
                return NotFound("Grade not found.");
            }
            return Ok(grade);
        }
    }
}
