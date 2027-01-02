using AutoMapper;
using FootballShopBackend.Application.Contracts.Infrastracture;
using FootballShopBackend.Application.Features.Products.Queries.GetCoursesList;
using MediatR;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FootballShopBackend.Application.Features.Wishlist.Queries
{
    public class GetWishListQueryHandler : IRequestHandler<GetWishlistQuery, List<ProductListVm>>
    {
        private readonly IWishListRepository _wishlistRepository;
        private readonly IProductRepository _productRepository;
        private readonly IMapper _mapper;

        private readonly ICurrentUserService _currentUserService;
        public GetWishListQueryHandler(IWishListRepository wishlistRepository, IProductRepository productRepository, ICurrentUserService currentUserService)
        {
            _wishlistRepository = wishlistRepository;
            _productRepository = productRepository;
            _currentUserService = currentUserService;
        }
        public async Task<List<ProductListVm>> Handle(GetWishlistQuery request, CancellationToken cancellationToken)
        {
            if (!Guid.TryParse(_currentUserService.UserId, out var userId))
            {
                throw new UnauthorizedAccessException("Invalid user ID.");
            }

            var wishListItems = await _wishlistRepository.GetByUserIdAsync(userId);
            var products = wishListItems.Select(w => w.Product).ToList();
            return _mapper.Map<List<ProductListVm>>(products);


        }
    }
    
   }

