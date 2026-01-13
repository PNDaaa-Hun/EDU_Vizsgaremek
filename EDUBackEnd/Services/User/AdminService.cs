using EDUBackEnd.Data;
using EDUBackEnd.Interfaces.User;
using EDUBackEnd.Models.Users;
using Microsoft.EntityFrameworkCore;

namespace EDUBackEnd.Services.User
{
    public class AdminService : IAdminService
    {
        readonly string IdNotFound = "No id was found";
        private readonly AppDbContext _context;

        public AdminService(AppDbContext context)
        {
            _context = context;
        }

        public async Task CreateAdminAsync(Admin admin)
        {
            await _context.Admins.AddAsync(admin);
            await _context.SaveChangesAsync();
        }

        public async Task CreateSchoolAsync(School school)
        {
            await _context.Schools.AddAsync(school);
            await _context.SaveChangesAsync();
        }

        public async Task<string> GenerateUniqueStudentIdAsync()
        {
            string newId;
            do
            {
                newId = StudentIdGenerator.GenerateId();
            }
            while (await _context.Students.AnyAsync(s => s.Id == newId));

            return newId;
        }

        public async Task<Student> CreateStudentAsync(Student student)
        {
            student.Id = await GenerateUniqueStudentIdAsync();
            await _context.Students.AddAsync(student);
            await _context.SaveChangesAsync();
            return student;
        }

        public async Task CreateTeacherAsync(Teacher teacher)
        {
            await _context.Teachers.AddAsync(teacher);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAdminAsync(int adminId)
        {
            Admin admin = await GetAdminByIdAsync(adminId);
            _context.Admins.Remove(admin);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteSchoolAsync(int schoolId)
        {
            School school = await GetSchoolByIdAsync(schoolId);
            _context.Schools.Remove(school);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteStudentAsync(string studentId)
        {
            Student student = await GetStudentByIdAsync(studentId);
            _context.Students.Remove(student);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteTeacherAsync(int teacherId)
        {
            Teacher teacher = await GetTeacherByIdAsync(teacherId);
            _context.Teachers.Remove(teacher);
            await _context.SaveChangesAsync();
        }

        public async Task<Admin> GetAdminByIdAsync(int adminId)
        {
            Admin? admin = await _context.Admins.AsNoTracking().FirstOrDefaultAsync(a => a.Id == adminId);
            if (admin is null)
                throw new Exception(IdNotFound);
            return admin;
        }

        public async Task<List<Admin>> GetAllAdminsAsync()
        {
            return await _context.Admins.AsNoTracking().ToListAsync();
        }

        public async Task<List<School>> GetAllSchoolsAsync()
        {
            return await _context.Schools.AsNoTracking().ToListAsync();
        }

        public async Task<List<Student>> GetAllStudentsAsync()
        {
            return await _context.Students.AsNoTracking().ToListAsync();
        }

        public async Task<List<Teacher>> GetAllTeachersAsync()
        {
            return await _context.Teachers.AsNoTracking().ToListAsync();
        }

        public async Task<School> GetSchoolByIdAsync(int schoolId)
        {
            School? school = await _context.Schools.AsNoTracking().FirstOrDefaultAsync(s => s.Id == schoolId);
            if (school is null)
                throw new Exception(IdNotFound);
            return school;
        }

        public async Task<Student> GetStudentByIdAsync(string studentId)
        {
            Student? student = await _context.Students.AsNoTracking().FirstOrDefaultAsync(s => s.Id == studentId);
            if (student is null)
                throw new Exception(IdNotFound);
            return student;
        }

        public async Task<Teacher> GetTeacherByIdAsync(int teacherId)
        {
            Teacher? teacher = await _context.Teachers.AsNoTracking().FirstOrDefaultAsync(t => t.Id == teacherId);
            if (teacher is null)
                throw new Exception(IdNotFound);
            return teacher;
        }

        public async Task UpdateAdminAsync(Admin admin)
        {
            if (admin is null)
                throw new Exception("Admin object is null");

            _context.Admins.Update(admin);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateSchoolAsync(School school)
        {
            if (school is null)
                throw new Exception("School object is null");

            _context.Schools.Update(school);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateStudentAsync(Student student)
        {
            if (student is null)
                throw new Exception("Student object is null");

            _context.Students.Update(student);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateTeacherAsync(Teacher teacher)
        {
            if (teacher is null)
                throw new Exception("Teacher object is null");

            _context.Teachers.Update(teacher);
            await _context.SaveChangesAsync();
        }
    }
}
