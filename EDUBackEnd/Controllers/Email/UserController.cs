using EDUBackEnd.Services.Email;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
//Send help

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
