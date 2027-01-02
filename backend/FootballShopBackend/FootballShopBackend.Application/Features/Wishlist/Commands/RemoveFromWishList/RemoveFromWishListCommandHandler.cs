using FootballShopBackend.Application.Contracts.Infrastracture;
using MediatR;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FootballShopBackend.Application.Features.Wishlist.Commands.RemoveFromWishList
{
    public class RemoveFromWishListCommandHandler : IRequestHandler<RemoveFromWishListCommand, Unit>
    {
        private readonly IWishListRepository _wishlistRepository;
        private readonly ICurrentUserService _currentUserService;
        public RemoveFromWishListCommandHandler(IWishListRepository wishlistRepository, ICurrentUserService currentUserService)
        {
            _wishlistRepository = wishlistRepository;
            _currentUserService = currentUserService;
        }
        public async Task<Unit> Handle(RemoveFromWishListCommand request, CancellationToken cancellationToken)
        {
            if (!Guid.TryParse(_currentUserService.UserId, out var userId))
            {
                throw new UnauthorizedAccessException("Invalid user ID.");
            }

            var wishlistItem = await _wishlistRepository.GetWishlistItemAsync(userId, request.ProductId);
            if (wishlistItem == null)
            {
                return Unit.Value;
            }
            await _wishlistRepository.RemoveAsync(wishlistItem);
            return Unit.Value;
        }
    
    }
}
