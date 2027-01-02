using FootballShopBackend.Application.Features.Products.Queries.GetCoursesList;
using MediatR;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FootballShopBackend.Application.Features.Products.Queries.GetProductsByName
{
    public record GetProductsByNameQuery(string Name) : IRequest<List<ProductListVm>>;
    
}
