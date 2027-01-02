using FootballShopBackend.Application.Contracts.Infrastracture;
using FootballShopBackend.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FootballShopBackend.Persistance.Repositories
{
    public class ProductRepository : BaseRepository<Product>, IProductRepository
    {
        private readonly FootballShopDbContext _dbContext;

        public ProductRepository(FootballShopDbContext dbContext) : base(dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<List<Product>> GetProductsByName(string name)
        {
            var query = _dbContext.Products
                .Include(p => p.Team)
                .ThenInclude(t => t.League)
                .Include(p => p.Sizes)
                .AsQueryable();


            if (!string.IsNullOrWhiteSpace(name))
            {
                query = query.Where(p => p.Name.ToLower().Contains(name.ToLower()));
            }

            return await query
                .OrderBy(p => p.Name)
                .ToListAsync();
        }

        public async Task<List<Product>> GetProductsByTeam(string teamName)
        {
            var query = _dbContext.Products
                .Include(p => p.Team)
                .Include(p => p.Sizes)
                .AsQueryable();

            if(!string.IsNullOrWhiteSpace(teamName))
            {
                query = query.Where(p => p.Team.Name.ToLower().Contains(teamName.ToLower()));
            }

            return await query
                .OrderBy(p => p.Name)
                .ToListAsync();
        }

        public async Task<List<Product>> GetProductsByLeague(string leagueName)
        {
            var query = _dbContext.Products
                .Include(p => p.Team)
                .ThenInclude(t => t.League)
                .Include(p => p.Sizes)
                .AsQueryable();

            if (!string.IsNullOrWhiteSpace(leagueName))
            {
                query = query.Where(p => p.Team.League.Name.ToLower().Contains(leagueName.ToLower()));
            }

            return await query
                .OrderBy(p => p.Name)
                .ToListAsync();
        }

        public async Task<List<Product>> GetBestsellers()   
        {
            var query = _dbContext.Products
                .Include(p => p.Team)
                .ThenInclude(t => t.League)
                .Include(p => p.Sizes)
                .Where(p => p.IsRecommended == true)
                .AsQueryable();

           

            return await query
                .OrderBy(p => p.Name)
                .ToListAsync();
        }

        public async Task<Product?> GetProductWithDetailsAsync(Guid id)
        {
            return await _dbContext.Products
                .Include(p => p.Team)
                .ThenInclude(t => t.League)
                .Include(p => p.Sizes)
                .FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task<IReadOnlyList<Product>> GetProductsWithDetailsAsync(string ? sortBy = null, string? leagueName = null)
        {
            var query = _dbContext.Products
                .Include(p => p.Team)
                .ThenInclude(t => t.League)
                .Include(p => p.Sizes)
                .AsQueryable();

            if(!string.IsNullOrWhiteSpace(leagueName))
            {
                query = query.Where(p => p.Team.League.Name.ToLower().Contains(leagueName.ToLower()));
            }

            query = sortBy?.ToLower() switch
            {
                "price_asc" => query.OrderBy(p => p.Sizes.Min(s => s.Price)),
                "price_desc" => query.OrderByDescending(p => p.Sizes.Min(s => s.Price)),
                _ => query.OrderBy(p => p.Name)
            };

            return await query.ToListAsync();

        }


    }
    
}
