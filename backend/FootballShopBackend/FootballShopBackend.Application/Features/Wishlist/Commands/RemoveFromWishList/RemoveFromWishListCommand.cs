using MediatR;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FootballShopBackend.Application.Features.Wishlist.Commands.RemoveFromWishList
{
    public record RemoveFromWishListCommand(Guid ProductId) : IRequest<Unit>;
    
}
