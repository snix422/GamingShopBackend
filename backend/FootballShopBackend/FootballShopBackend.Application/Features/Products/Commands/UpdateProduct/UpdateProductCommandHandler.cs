using FootballShopBackend.Application.Contracts.Infrastracture;
using FootballShopBackend.Application.Exceptions;
using FootballShopBackend.Domain.Entities;
using MediatR;

namespace FootballShopBackend.Application.Features.Products.Commands.UpdateProduct
{
    public class UpdateProductCommandHandler : IRequestHandler<UpdateProductCommand>
    {
        private readonly IProductRepository _productRepository;

        public UpdateProductCommandHandler(IProductRepository productRepository)
        {
            _productRepository = productRepository;
        }

        public async Task Handle(UpdateProductCommand request, CancellationToken cancellationToken)
        {
            var productToUpdate = await _productRepository.GetProductWithDetailsAsync(request.ProductId);
            if (productToUpdate == null)
            {
                throw new NotFoundException($"Product with {request.ProductId} not found");
            }

            productToUpdate.Name = request.Name;
            productToUpdate.Description = request.Description;
            productToUpdate.ImageUrl = request.ImageUrl;

            productToUpdate.Sizes.Clear();
            foreach (var size in request.Sizes)
            {
                productToUpdate.Sizes.Add(new ProductSize
                {
                    Id = Guid.NewGuid(),
                    ProductId = productToUpdate.Id,
                    Size = size.Size.ToUpperInvariant(),
                    Price = size.Price,
                    Quantity = size.Quantity
                });
            }

            await _productRepository.UpdateAsync(productToUpdate);
        }
    }
}
