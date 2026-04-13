using EDUBackEnd.Data;
using EDUBackEnd.Models.Notificaiton;
using Microsoft.AspNetCore.SignalR;

namespace EDUBackEnd.Hubs
{
    public class ChatHub : Hub
    {

        private readonly AppDbContext _context;
        public ChatHub(AppDbContext context)
        {
            _context = context;
        }
        private string GetUserId()
        {
            return Context.User?.FindFirst("sub")?.Value;
        }
        ///<summary>
        /// If we want to use role-based authorization, we can implement this method to get the user's role from the claims.
        
        //private string GetRole()
        //{
        //    return Context.User?.FindFirst("role")?.Value;
        //}

        /// Additional methods for group messaging, broadcasting, etc. can be implemented here.
        ///  /// </summary>
        public async Task SendPrivateMessage(string receiverId, string message)
        {
            var senderId = GetUserId();
            //var senderRole = GetRole();
            /// You can implement a method to get the receiver's role if needed.
            //var receiverRole = await GetUserRoleFromDb(receiverId); 
            //if (senderRole == receiverRole)
            //{
            //    throw new Exception("Users with the same role cannot send private messages to each other.");
            //}
            /// Example of role-based restriction: students cannot message other students, teachers cannot message other teachers, etc.

            await Clients.User(receiverId).SendAsync("ReceivePrivateMessage", senderId, message);

            await _context.Messages.AddAsync(new Models.Chat.Message
            {
                SenderId = senderId,
                ReceiverId = receiverId,
                Text = message,
                SentAt = DateTime.UtcNow
            });
            await Clients.User(receiverId)
            .SendAsync("ReceiveMessage", senderId, message);

            await Clients.User(receiverId)
                .SendAsync("ChatListUpdated");
            await _context.SaveChangesAsync();
        }

        public async Task SendGroupMessage(string groupName, string message)
        {
            var senderId = GetUserId();
            await Clients.Group(groupName).SendAsync("ReceiveGroupMessage", senderId, message);
            await _context.Messages.AddAsync(new Models.Chat.Message
            {
                SenderId = senderId,
                ReceiverId = groupName, // Using group name as receiver for group messages
                Text = message,
                SentAt = DateTime.UtcNow
            });
            await _context.SaveChangesAsync();
        }

        public async Task JoinGroup(string groupName)
        {
            var userId = GetUserId();
            await Groups.AddToGroupAsync(Context.ConnectionId, groupName);
            await Clients.Group(groupName).SendAsync("UserJoined", userId);
        }

        public async Task LeaveGroup(string groupName)
        {
            var userId = GetUserId();
            await Groups.RemoveFromGroupAsync(Context.ConnectionId, groupName);
            await Clients.Group(groupName).SendAsync("UserLeft", userId);
        }

        public async Task SendNotification(string receiverId, string title, string message)
        {
            var senderId = GetUserId();
            var notification = new Notifications
            {
                SenderId = senderId,
                UserId = receiverId,
                Title = title,
                Message = message,
                CreatedAt = DateTime.UtcNow
            };
            await _context.Notifications.AddAsync(notification);
            await _context.SaveChangesAsync();
            await Clients.User(receiverId).SendAsync("ReceiveNotification", senderId, title, message);
        }

        public override async Task OnConnectedAsync()
        {
            var userId = GetUserId();

            var user = await _context.Users.FindAsync(userId);
            if (user != null)
            {
                user.IsOnline = true;
                await _context.SaveChangesAsync();
            }

            await base.OnConnectedAsync();
        }

        public override async Task OnDisconnectedAsync(Exception? exception)
        {
            var userId = GetUserId();

            var user = await _context.Users.FindAsync(userId);
            if (user != null)
            {
                user.IsOnline = false;
                await _context.SaveChangesAsync();
            }
            await base.OnDisconnectedAsync(exception);
        }

        public async Task Typing(string receiverId)
        {


            var senderId = GetUserId();

            await Clients.User(receiverId)
                .SendAsync("Typing", senderId);
        }

        public async Task StopTyping(string receiverId)
        {
            var senderId = GetUserId();
            await Clients.User(receiverId)
                .SendAsync("StoppedTyping", senderId);
        }
    }
}
