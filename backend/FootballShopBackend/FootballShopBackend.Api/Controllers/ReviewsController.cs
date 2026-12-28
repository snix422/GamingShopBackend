using FootballShopBackend.Application.DTOs;
using FootballShopBackend.Application.Features.Reviews.Commands.CreateReview;
using FootballShopBackend.Application.Features.Reviews.Commands.DeleteProduct;
using FootballShopBackend.Application.Features.Reviews.Commands.UpdateReview;
using FootballShopBackend.Application.Features.Reviews.Queries.GetReviewDetail;
using FootballShopBackend.Application.Features.Reviews.Queries.GetReviewsList;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FootballShopBackend.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ReviewsController : Controller
    {
       private readonly IMediator _mediator;
       public ReviewsController(IMediator mediator)
       {
            _mediator = mediator;
       }


        [AllowAnonymous]
        [HttpGet()]
        public async Task<ActionResult<List<ReviewDTO>>> GetAllReviews()
        {
            var reviews = await _mediator.Send(new GetReviewsListQuery());
            return Ok(reviews);
        }

        [AllowAnonymous]
        [HttpGet("{id}")]
        public async Task<ActionResult<List<ReviewDetailVm>>> GetReviewById(Guid id)
        {
            var review = await _mediator.Send(new GetReviewDetailQuery(id));
            return Ok(review);
        }

        [HttpPost()]
        public async Task<ActionResult<ReviewDTO>> CreateReview([FromBody] CreateReviewCommand command)
        {
            var review = await _mediator.Send(command);
            return CreatedAtAction(nameof(GetReviewById), new { id = review }, review);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult> DeleteReview(Guid id)
        {
            await _mediator.Send(new DeleteReviewCommand(id));
            return NoContent();
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult> UpdateReview(Guid id, [FromBody] UpdateReviewCommand command)
        {
            await _mediator.Send(command);
            return NoContent();
        }
    }
}
