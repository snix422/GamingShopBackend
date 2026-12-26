using FootballShopBackend.Application.Contracts.Infrastracture;
using FootballShopBackend.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace FootballShopBackend.Persistance.Repositories;

public class ReviewRepository : IReviewRepository
{
    private readonly FootballShopDbContext _dbContext;

    public ReviewRepository(FootballShopDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public Task<Review> AddAsync(Review entity)
    {
        throw new NotImplementedException();
    }

    public Task DeleteAsync(Review entity)
    {
        throw new NotImplementedException();
    }

    public Task<Review> GetByIdAsync(Guid id)
    {
        throw new NotImplementedException();
    }

    public Task<Review?> GetReviewByIdAsync(Guid reviewId)
    {
        throw new NotImplementedException();
    }

    public async Task<IReadOnlyList<Review>> GetReviewsByProductIdAsync(Guid productId)
    {
        var query = _dbContext
            .Reviews
            .Include(r => r.Author)
            .Include(r => r.Product)
            .Where(r => r.ProductId == productId)
            .AsQueryable();

        return await query
            .OrderBy(r => r.PublicationDate)
            .ToListAsync();
    }

    public async Task<IReadOnlyList<Review>> ListAllAsync()
    {
        var query = _dbContext
            .Reviews
            .Include(r => r.Author)
            .Include(r => r.Product)
            .AsQueryable();

        return await query
            .OrderBy(r => r.PublicationDate)
            .ToListAsync();
    }

    public Task UpdateAsync(Review entity)
    {
        throw new NotImplementedException();
    }
}
