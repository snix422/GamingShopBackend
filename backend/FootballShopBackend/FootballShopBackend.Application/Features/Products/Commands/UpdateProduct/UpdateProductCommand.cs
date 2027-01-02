using FootballShopBackend.Application.DTOs;
using MediatR;

namespace FootballShopBackend.Application.Features.Products.Commands.UpdateProduct
{
    public record UpdateProductCommand : IRequest
    {
        public Guid ProductId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string ImageUrl { get; set; } = string.Empty;
        public List<ProductSizeDto> Sizes { get; set; } = new();
    }
}
