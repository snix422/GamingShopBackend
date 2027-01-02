using FootballShopBackend.Application.DTOs;
using FootballShopBackend.Application.Features.Products.Commands.CreateProduct;
using FootballShopBackend.Application.Features.Products.Commands.DeleteProduct;
using FootballShopBackend.Application.Features.Products.Commands.UpdateProduct;
using FootballShopBackend.Application.Features.Products.Queries.GetBestsellers;
using FootballShopBackend.Application.Features.Products.Queries.GetCoursesList;
using FootballShopBackend.Application.Features.Products.Queries.GetProductDetail;
using FootballShopBackend.Application.Features.Products.Queries.GetProductsByLeague;
using FootballShopBackend.Application.Features.Products.Queries.GetProductsByName;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FootballShopBackend.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : Controller
    {
        private readonly IMediator _mediator;

        public ProductsController(IMediator mediator)
        {
            _mediator = mediator;
        }

        [HttpGet()]
        [AllowAnonymous]
        public async Task<ActionResult<List<ProductDTO>>> GetAllProducts()
        {
            var products = await _mediator.Send(new GetProductsListQuery());
            return Ok(products);
        }

        [HttpGet("{id}")]
        [AllowAnonymous]
        public async Task<ActionResult<ProductDTO>> GetProductById(Guid id)
        {
            var product = await _mediator.Send(new GetProductDetailQuery(id));

            if (product == null)
            {
                return NotFound();
            }

            return Ok(product);
        }

        [HttpGet("bestsellers")]
        [AllowAnonymous]
        public async Task<ActionResult<List<ProductDTO>>> GetBestsellers()
        {
            var bestsellers = await _mediator.Send(new GetBestsellersQuery());

            return Ok(bestsellers);
        }

        [HttpGet("search")]
        [AllowAnonymous]
        public async Task<ActionResult<List<ProductListVm>>> SearchProducts([FromQuery] string name)
        {
            var products = await _mediator.Send(new GetProductsByNameQuery(name));
            return Ok(products);
        }

        [HttpGet("leagues/{leagueName}")]
        [AllowAnonymous]
        public async Task<ActionResult<List<ProductListVm>>> GetProductsByLeague(string leagueName)
        {
            var products = await _mediator.Send(new GetProductsByLeagueQuery(leagueName));

            return Ok(products);
        }

        [HttpPost()]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<ProductDTO>> CreateProduct([FromBody] CreateProductCommand command)
        {
            var product = await _mediator.Send(command);
            return CreatedAtAction(nameof(GetProductById), new { id = product }, product);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult> DeleteProduct(Guid id)
        {
            await _mediator.Send(new DeleteProductCommand(id));
           
            return NoContent();
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<ProductDTO>> UpdateProduct(Guid id, [FromBody] UpdateProductCommand command)
        {
            if (id != command.ProductId)
            {
                return BadRequest();
            }
            await _mediator.Send(command);
            
            return NoContent();
        }
    }
}
