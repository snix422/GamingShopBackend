using AutoMapper;
using FootballShopBackend.Application.Contracts.Infrastracture;
using FootballShopBackend.Application.Contracts.Persistance;
using FootballShopBackend.Domain.Entities;
using MediatR;

namespace FootballShopBackend.Application.Features.Products.Queries.GetCoursesList
{
    public class GetCoursesListQueryHandler : IRequestHandler<GetProductsListQuery, List<ProductListVm>>
    {

        private readonly IMapper _mapper;
        private readonly IProductRepository _productRepository;

        public GetCoursesListQueryHandler(IMapper mapper, IProductRepository productRepository)
        {
            _mapper = mapper;
            _productRepository = productRepository;
        }

        public async Task<List<ProductListVm>> Handle(GetProductsListQuery request, CancellationToken cancellationToken)
        {
            var allProducts = (await _productRepository.GetProductsWithDetailsAsync()).OrderBy(p => p.Name);
            return _mapper.Map<List<ProductListVm>>(allProducts);
        }
    }
}
