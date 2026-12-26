namespace FootballShopBackend.Application.DTOs
{
    public class UserDTO
    {
        public string Id { get; set; }
        public string Email { get; set; } = string.Empty;
        public string FirstName { get; set; } = string.Empty;
        public string RoleName { get; set; } = string.Empty;
    }
}
