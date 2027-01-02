namespace FootballShopBackend.Domain.Entities;

public class Product
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public Guid TeamId { get; set; }
    public Team Team { get; set; }
    public bool IsRecommended { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public virtual ICollection<ProductSize> Sizes { get; set; } = new List<ProductSize>();
    public virtual ICollection<Product> RelatedProducts { get; set; } = new List<Product>();
    public virtual ICollection<Review> Reviews { get; set; } = new List<Review>();

    public string Slug => Name?.ToLower().Replace(" ", "-") ?? string.Empty;
}
