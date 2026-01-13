using EDUBackEnd.Models.Timetable.Lesson;
using EDUBackEnd.Models.Timetable.TimeSlot;
using EDUBackEnd.Models.Users;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace EDUBackEnd.Data
{
    public class AppDbContext : IdentityDbContext<User>
    {
        public DbSet<Student> Students { get; set; }
        public DbSet<Teacher> Teachers { get; set; }
        public DbSet<Admin> Admins { get; set; }
        public DbSet<School> Schools { get; set; }

        public DbSet<Course> Courses { get; set; }
        public DbSet<Room> Rooms { get; set; }
        public DbSet<CreatedTimeSlot> TimeSlots { get; set; }
        public DbSet<Assingment> Assingments { get; set; }
        public AppDbContext(DbContextOptions options) : base(options)
        {
        }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Például: Assignment composite key, ha szükséges
            modelBuilder.Entity<Assingment>()
                .HasKey(a => new { a.CourseId });

            // Room, TimeSlot, Course beállítások (ha kell)
        }
    }

}
