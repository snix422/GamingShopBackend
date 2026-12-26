using FootballShopBackend.Application.Contracts.Persistance;
using FootballShopBackend.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FootballShopBackend.Application.Contracts.Infrastracture
{
    public interface IReviewRepository : IAsyncRepository<Review>
    {
        Task<IReadOnlyList<Review>> GetReviewsByProductIdAsync(Guid productId);
        Task<Review?> GetReviewByIdAsync(Guid reviewId);
    }
}
