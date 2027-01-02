using FootballShopBackend.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FootballShopBackend.Application.Contracts.Infrastracture
{
    public interface IWishListRepository
    {
        Task<List<WishlistItem>> GetByUserIdAsync(Guid userId);
        Task<WishlistItem?> GetWishlistItemAsync(Guid userId, Guid productId);
        Task RemoveAsync(WishlistItem wishlistItem);
        Task<bool> ExistsAsync(Guid userId, Guid productId);
        Task AddAsync(WishlistItem item);
    }
}
