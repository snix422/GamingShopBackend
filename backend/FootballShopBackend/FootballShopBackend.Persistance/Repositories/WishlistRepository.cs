using FootballShopBackend.Application.Contracts.Infrastracture;
using FootballShopBackend.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace FootballShopBackend.Persistance.Repositories
{
    public class WishlistRepository : IWishListRepository
    {
        private readonly FootballShopDbContext _dbContext;

        public WishlistRepository(FootballShopDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<List<WishlistItem>> GetByUserIdAsync(Guid userId)
        {
            return await _dbContext.WishlistItems
                .Where(w => w.UserId == userId)
                .Include(w => w.Product)
                    .ThenInclude(p => p.Team)
                        .ThenInclude(t => t.League)
                .OrderByDescending(w => w.CreatedAt)
                .ToListAsync();
        }

        public async Task<WishlistItem?> GetWishlistItemAsync(Guid userId, Guid productId)
        {
            return await _dbContext.WishlistItems
                .FirstOrDefaultAsync(w => w.UserId == userId && w.ProductId == productId);
        }

        public async Task RemoveAsync(WishlistItem wishlistItem)
        {
            _dbContext.WishlistItems.Remove(wishlistItem);
            await _dbContext.SaveChangesAsync();
        }

        public async Task<bool> ExistsAsync(Guid userId, Guid productId)
        {
            return await _dbContext.WishlistItems
                .AnyAsync(w => w.UserId == userId && w.ProductId == productId);
        }

        public async Task AddAsync(WishlistItem item)
        {
            await _dbContext.WishlistItems.AddAsync(item);
            await _dbContext.SaveChangesAsync();
        }
    }
}
