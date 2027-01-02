using FootballShopBackend.Application.Features.Wishlist.Commands.AddToWishList;
using FootballShopBackend.Application.Features.Wishlist.Commands.RemoveFromWishList;
using FootballShopBackend.Application.Features.Wishlist.Queries;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FootballShopBackend.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class WishListController : Controller
    {
        private readonly IMediator _mediator;

        public WishListController(IMediator mediator)
        {
            _mediator = mediator;
        }

        [HttpGet]
        public async Task<IActionResult> GetWishlist()
        {
            
            var wishlist = await _mediator.Send(new GetWishlistQuery());
            return Ok(wishlist);
        }

        [HttpPost("{productId:guid}")]
        public async Task<IActionResult> AddToWishlist(Guid productId)
        {
            
            await _mediator.Send(new AddToWishlistCommand(productId));
            return NoContent();
        }

        [HttpDelete("{productId:guid}")]
        public async Task<IActionResult> RemoveFromWishlist(Guid productId)
        {
            await _mediator.Send(new RemoveFromWishListCommand(productId));
            return NoContent();
        }
    }
}
