using MediatR;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FootballShopBackend.Application.Features.Wishlist.Commands.AddToWishList
{
    public record AddToWishlistCommand(Guid ProductId) : IRequest<Unit>;
    
}
