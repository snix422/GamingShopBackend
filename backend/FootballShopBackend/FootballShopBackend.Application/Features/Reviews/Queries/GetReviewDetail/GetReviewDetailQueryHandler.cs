using AutoMapper;
using FootballShopBackend.Application.Contracts.Infrastracture;
using FootballShopBackend.Application.Contracts.Persistance;
using FootballShopBackend.Domain.Entities;
using MediatR;

namespace FootballShopBackend.Application.Features.Reviews.Queries.GetReviewDetail
{
    public class GetReviewDetailQueryHandler : IRequestHandler<GetReviewDetailQuery, List<ReviewDetailVm>>
    {
        private readonly IMapper _mapper;
        private readonly IReviewRepository _reviewRepository;

        public GetReviewDetailQueryHandler(IMapper mapper, IReviewRepository reviewRepository)
        {
            _mapper = mapper;
            _reviewRepository = reviewRepository;
        }

        public async Task<List<ReviewDetailVm>> Handle(GetReviewDetailQuery request, CancellationToken cancellationToken)
        {
            var review = await _reviewRepository.GetReviewsByProductIdAsync(request.ReviewId);
            return _mapper.Map<List<ReviewDetailVm>>(review);
        }
    }
}
