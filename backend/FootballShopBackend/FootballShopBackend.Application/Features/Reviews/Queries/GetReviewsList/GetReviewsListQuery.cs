using MediatR;

namespace FootballShopBackend.Application.Features.Reviews.Queries.GetReviewsList
{
    public class GetReviewsListQuery : IRequest<List<ReviewListVm>>
    {
    }
}
