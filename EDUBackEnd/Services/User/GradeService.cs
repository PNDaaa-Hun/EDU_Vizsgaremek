using EDUBackEnd.Data;
using EDUBackEnd.Dtos.Adding;
using EDUBackEnd.Enums;
using EDUBackEnd.Interfaces.User;
using EDUBackEnd.Models.Users;
using Microsoft.EntityFrameworkCore;

namespace EDUBackEnd.Services.User
{
    public class GradeService : IGradeService
    {
        private readonly AppDbContext _context;
        public GradeService(AppDbContext context)
        {
            _context = context;
        }

        public async Task AddGradesAsync(AddGradeDto dto)
        {
            if (dto.Value <1 || dto.Value > 5)
                throw new ArgumentException("Grade value must be between 1 and 5.");
            var student = await _context.Students.FindAsync(dto.StudentId);
            if (student == null)
                throw new ArgumentException("Student not found.");
            var grade = new Grade
            {
                StudentId = dto.StudentId,
                Subject = dto.Subject,
                Value = dto.Value,
                GradeType = dto.GradeType,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = null
            };
            await _context.Grades.AddAsync(grade);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteGrades(int id)
        {
            Grade? grade = await GetGradesById(id);
            _context.Grades.Remove(grade);
            await _context.SaveChangesAsync();
        }

        public async Task<Grade> GetGradesById(int id)
        {
            Grade? grade = await _context.Grades.FindAsync(id); 
            if (grade == null)
                    throw new ArgumentException("Grade not found.");
            return grade;
        }

        public async Task<List<Grade>> GetGrades()
        {
            return await _context.Grades.ToListAsync();
        }

        public async Task UpdateGrades(Grade grade)
        {
            if(grade.Value < 1 || grade.Value > 5)
                throw new ArgumentException("Grade value must be between 1 and 5.");
            _context.Grades.Update(grade);
            await _context.SaveChangesAsync();

        }
    }
}
