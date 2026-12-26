using AutoMapper;
using FootballShopBackend.Application.Contracts.Infrastracture;
using FootballShopBackend.Application.Contracts.Persistance;
using FootballShopBackend.Domain.Entities;
using MediatR;

namespace FootballShopBackend.Application.Features.Reviews.Queries.GetReviewsList
{
    public class GetReviewsListQueryHandler : IRequestHandler<GetReviewsListQuery, List<ReviewListVm>>
    {
        private readonly IMapper _mapper;
        private readonly IReviewRepository _reviewRepository;

        public GetReviewsListQueryHandler(IMapper mapper, IReviewRepository reviewRepository)
        {
            _mapper = mapper;
            _reviewRepository = reviewRepository;
        }

        public async Task<List<ReviewListVm>> Handle(GetReviewsListQuery request, CancellationToken cancellationToken)
        {
            var reviews = (await _reviewRepository.ListAllAsync()).OrderBy(r => r.PublicationDate).ToList();

            return _mapper.Map<List<ReviewListVm>>(reviews);
        }
    }
}
