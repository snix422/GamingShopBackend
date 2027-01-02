namespace FootballShopBackend.Domain.Entities;

public class WishlistItem
{
    public Guid UserId { get; set; }
    public ApplicationUser User { get; set; } = null!;
    public Guid ProductId { get; set; }
    public Product Product { get; set; } = null!;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
