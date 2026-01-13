using EDUBackEnd.Models.Email;
using MailKit.Net.Smtp;
using MailKit.Security;
using MimeKit;

//Send help
namespace EDUBackEnd.Services.Email
{
    public class EmailService
    {
        private readonly EmailConfiguration _config;

        public EmailService(EmailConfiguration config)
        {
            _config = config;
        }

        public async Task SendEmailAsync(string to, string subject, string body)
        {
            var email = new MimeMessage();
            email.From.Add(new MailboxAddress(_config.SenderName, _config.SenderEmail));
            email.To.Add(new MailboxAddress("", to));
            email.Subject = subject;

            email.Body = new TextPart(MimeKit.Text.TextFormat.Html)
            {
                Text = body
            };

            using var smtp = new SmtpClient();

            await smtp.ConnectAsync(_config.SmtpServer, _config.Port, _config.UseSSL);
            await smtp.AuthenticateAsync(_config.Username, _config.Password);

            await smtp.SendAsync(email);
            await smtp.DisconnectAsync(true);
        }
        public async Task SendPasswordResetEmail(string to, string resetLink)
        {
            string subject = "Reset password";
            string body = $"<h2>ResetPassword</h2>" +
                          $"<p>If you have requested the reset password please click on the link:</p>" +
                          $"<a href=\"{resetLink}\">Reset password</a>";

            await SendEmailAsync(to, subject, body);
        }
    }
}
