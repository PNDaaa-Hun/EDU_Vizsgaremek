using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations.Schema;

namespace EDUBackEnd.Models.Users
{
    public class User : IdentityUser
    {
        public Teacher? Teacher { get; set; }
        [ForeignKey("Teacher")]
        public int? TeacherId { get; set; }
        public Admin? Admin { get; set; }
        [ForeignKey("Admin")]
        public int? AdminId { get; set; }
        public Student? Student { get; set; }
        [ForeignKey("Student")]
        public string? StudentId { get; set; }
        public string? PasswordResetToken { get; set; }

        public DateTime? PasswordResetTokenExpiry { get; set; }
    }
}
