using EDUBackEnd.Data;
using EDUBackEnd.Services.Email;
using Microsoft.EntityFrameworkCore;
using System.Security.Cryptography;
using System.Text;

namespace EDUBackEnd.Services.Auth
{
    public class AuthService
    {
        private readonly AppDbContext _context;
        private readonly EmailService _emailService;

        public AuthService(AppDbContext context, EmailService emailService)
        {
            _context = context;
            _emailService = emailService;
        }

        // 1. Elfelejtett jelszó kérés 
        public async Task<bool> ForgotPasswordAsync(string email)
        {
            var user = await _context.Users.FirstOrDefaultAsync(x => x.Email == email);
            if (user == null) return false;

            string token = Guid.NewGuid().ToString(); // reset token 
            user.PasswordResetToken = token;
            user.PasswordResetTokenExpiry = DateTime.UtcNow.AddHours(1);

            await _context.SaveChangesAsync();

            string resetLink = $"http://localhost:5173/reset-password{token}";

            await _emailService.SendPasswordResetEmail(user.Email, resetLink);

            return true;
        }

        // 2. Jelszó visszaállítása 
        public async Task<bool> ResetPasswordAsync(string token, string newPassword, string confirmNewPassword)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(x => x.PasswordResetToken == token);

            if (user == null) return false;
            if (user.PasswordResetTokenExpiry < DateTime.UtcNow) return false;


            user.PasswordResetToken = null;
            user.PasswordResetTokenExpiry = null;

            await _context.SaveChangesAsync();

            return true;
        }

        private string HashPassword(string password)
        {
            using var sha = SHA256.Create();
            var bytes = sha.ComputeHash(Encoding.UTF8.GetBytes(password));
            return Convert.ToBase64String(bytes);
        }

    }
}
