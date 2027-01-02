using FootballShopBackend.Application.DTOs;
using MediatR;

namespace FootballShopBackend.Application.Features.Products.Commands.CreateProduct;

public class CreateProductCommand : IRequest<Guid>
{
    public string Name { get; set; } = string.Empty;
    public Guid TeamId { get; set; }
    public bool IsRecommended { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public List<ProductSizeDto> Sizes { get; set; } = new();

    public override string ToString()
    {
        return $"Name: {Name}, ImageUrl: {ImageUrl}, Description: {Description}, Sizes: {Sizes.Count}";
    }
}
