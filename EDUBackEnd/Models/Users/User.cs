using EDUBackEnd.Enums;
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

        public int SchoolId { get; set; }

        public TwoFactorMethod TwoFactorMethod { get; set; }
        public string? ResetPasswordToken { get; set; }

        public DateTime? PasswordResetTokenExpiry { get; set; }
        public bool IsOnline { get; set; }
    }
}
