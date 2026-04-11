using EDUBackEnd.Services.Email;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
///Email service test controller, can be removed later

namespace EDUBackEnd.Controllers.Email
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly EmailService _emailService;

        public UserController(EmailService emailService)
        {
            _emailService = emailService;
        }

        [HttpPost("send-email")]
        public async Task<IActionResult> SendTestEmail(string to, string title, string body)
        {
            await _emailService.SendEmailAsync(to, title, body);
            return Ok("Email elküldve!");
        }

    }
}
