using EDUBackEnd.Data;
using EDUBackEnd.Dtos.Chat;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.SignalR;
using EDUBackEnd.Hubs;

namespace EDUBackEnd.Controllers.Chat
{
    [Route("api/[controller]")]
    [ApiController]
    public class ChatController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IHubContext<ChatHub> _hubContext;
        public ChatController(AppDbContext context
            ,IHubContext<ChatHub> hubContext)
        {
            _context = context;
            _hubContext = hubContext;
        }

        [HttpGet("chat-list")]
        public async Task<List<ChatListItemDto>> GetChatList()
        {
            var userId = User.FindFirst("sub")?.Value;

            var chats = await _context.Messages
                .Where(m => m.SenderId == userId || m.ReceiverId == userId)
                .GroupBy(m => m.SenderId == userId ? m.ReceiverId : m.SenderId)
                .Select(g => new ChatListItemDto
                {
                    UserId = g.Key,
                    LastMessage = g.OrderByDescending(m => m.SentAt).FirstOrDefault()!.Text,
                    LastMessageTime = g.Max(m => m.SentAt),
                    IsSeen = g.OrderByDescending(x => x.SentAt).First().IsSeen
                })
                .ToListAsync();
            return chats;
        }

        [HttpPost("mark-as-seen")]
        public async Task<IActionResult> MarkAsSeen(string otherUserId)
        {
            var userId = User.FindFirst("sub")?.Value;

            var messages = await _context.Messages
                .Where(m => m.SenderId == otherUserId && m.ReceiverId == userId && !m.IsSeen)
                .ToListAsync();

            foreach(var msg in messages)
            {
                msg.IsSeen = true;
            }

            await _context.SaveChangesAsync();

            await _hubContext.Clients.User(otherUserId).SendAsync("Seen", userId);
            
            return Ok();
        }
    }
}
