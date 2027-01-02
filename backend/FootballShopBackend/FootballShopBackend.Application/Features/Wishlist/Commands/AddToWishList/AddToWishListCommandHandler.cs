using FootballShopBackend.Application.Contracts.Infrastracture;
using FootballShopBackend.Application.Exceptions;
using FootballShopBackend.Domain.Entities;
using MediatR;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FootballShopBackend.Application.Features.Wishlist.Commands.AddToWishList
{
    public class AddToWishListCommandHandler : IRequestHandler<AddToWishlistCommand, Unit>
    {
        private readonly IWishListRepository _wishlistRepository;
        private readonly IProductRepository _productRepository;
        private readonly ICurrentUserService _currentUserService;
        public AddToWishListCommandHandler(IWishListRepository wishlistRepository, IProductRepository productRepository, ICurrentUserService currentUserService)
        {
            _wishlistRepository = wishlistRepository;
            _productRepository = productRepository;
            _currentUserService = currentUserService;
        }
        public async Task<Unit> Handle(AddToWishlistCommand request, CancellationToken cancellationToken)
        {
            var product = await _productRepository.GetByIdAsync(request.ProductId);

            if (!Guid.TryParse(_currentUserService.UserId, out var userId))
            {
                throw new UnauthorizedAccessException("Invalid user ID.");
            }

            if (product == null)
            {
                throw new NotFoundException("Product not found");
            }

            var alreadyExists = await _wishlistRepository.GetWishlistItemAsync(userId, request.ProductId) != null;
            if (alreadyExists)
            {
                return Unit.Value; // Item already exists in the wishlist, no need to add again
            }

            var wishListItem = new WishlistItem
            {
                UserId = userId,
                ProductId = request.ProductId,
                CreatedAt = DateTime.UtcNow
            };

            await _wishlistRepository.AddAsync(wishListItem);
            return Unit.Value;
        }
    
    }
}
