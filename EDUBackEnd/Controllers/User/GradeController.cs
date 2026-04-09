using EDUBackEnd.Data;
using EDUBackEnd.Dtos.Adding;
using EDUBackEnd.Enums;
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
        private readonly AppDbContext _context;
        public GradeController(AppDbContext context)
        {
            _context = context;
        }
        [Authorize(Roles = "Teacher")]
        [HttpPost("grades/add")]
        public async Task<IActionResult> AddGrade(AddGradeDto dto)
        {
            if(dto.Value<1 || dto.Value > 5)
                return BadRequest("Grade value must be between 1 and 5.");
            var student = await _context.Students.FirstOrDefaultAsync(s => s.Id == dto.StudentId);
            if (student == null)
                return NotFound("Student not found.");
            var grade = new Grade
            {
                StudentId = dto.StudentId,
                Subject = dto.Subject,
                Value = dto.Value,
                CreatedAt = DateTime.UtcNow
            };
            _context.Grades.Add(grade);
            await _context.SaveChangesAsync();
            return Ok("Grade added successfully.");
        }
        [Authorize(Roles = "Student , Teacher")]
        [HttpGet("/grades/get")]
        public async Task<IActionResult> GetGrades()
        {
            string? userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (userId == null)
                return Unauthorized("User not found.");
            var grades = await _context.Grades
                .Where(g => g.StudentId == userId)
                .ToListAsync();
            return Ok(grades);
        }
    }
}
