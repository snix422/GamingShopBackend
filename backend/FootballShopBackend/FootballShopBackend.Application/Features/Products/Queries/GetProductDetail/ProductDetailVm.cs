using FootballShopBackend.Application.DTOs;

namespace FootballShopBackend.Application.Features.Products.Queries.GetProductDetail
{
    public class ProductDetailVm
    {
        public Guid Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string ImageUrl { get; set; } = string.Empty;

        public string TeamName { get; set; } = string.Empty;

        public string LeagueName { get; set; } = string.Empty;

        public List<ProductSizeVm> Sizes { get; set; } = new();

        public string Slug => Name?
    .ToLower()
    .Replace(" ", "-")
    .Replace("/", "-") ?? string.Empty;

    }
}
