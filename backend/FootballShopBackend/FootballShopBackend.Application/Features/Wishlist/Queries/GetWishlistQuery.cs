using FootballShopBackend.Application.Features.Products.Queries.GetCoursesList;
using MediatR;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FootballShopBackend.Application.Features.Wishlist.Queries
{
    public record GetWishlistQuery() : IRequest<List<ProductListVm>>;

}
