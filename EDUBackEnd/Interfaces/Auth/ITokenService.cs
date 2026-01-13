namespace EDUBackEnd.Interfaces.Auth
{
    public interface ITokenService
    {
        string CreateToken(Models.Users.User user);
    }
}
