using FluentValidation;
using FootballShopBackend.Application.Contracts.Persistance;
using FootballShopBackend.Domain.Entities;

namespace FootballShopBackend.Application.Features.Products.Commands.CreateProduct
{
    public class CreateProductCommandValidator : AbstractValidator<CreateProductCommand>
    {
        private readonly IAsyncRepository<Product> _asyncRepository;

        public CreateProductCommandValidator(IAsyncRepository<Product> asyncRepository)
        {
            _asyncRepository = asyncRepository;

            RuleFor(p => p.Name)
                .NotEmpty().WithMessage("{PropertyName} is required.")
                .NotNull()
                .MaximumLength(100).WithMessage("{PropertyName} must not exceed 100 characters.");
            RuleFor(p => p.Description)
                .NotEmpty().WithMessage("{PropertyName} is required.")
                .NotNull()
                .MaximumLength(500).WithMessage("{PropertyName} must not exceed 500 characters.");
            RuleFor(p => p.TeamId)
                .NotEmpty().WithMessage("ID drużyny jest wymagane.")
                .MustAsync(async (teamId, cancellation) =>
                {
                    var team = await _asyncRepository.GetByIdAsync(teamId);
                    return team != null;
                }).WithMessage("Wybrana drużyna nie istnieje w bazie danych.");
            RuleFor(p => p.Sizes)
                .NotEmpty().WithMessage("Koszulka musi mieć co najmniej jeden rozmiar.");
            RuleForEach(p => p.Sizes).ChildRules(size =>
            {
                size.RuleFor(s => s.Size)
                    .NotEmpty().WithMessage("Rozmiar jest wymagany.")
                    .MaximumLength(10);
                size.RuleFor(s => s.Price)
                    .GreaterThan(0).WithMessage("Cena rozmiaru musi być większa od 0.");
                size.RuleFor(s => s.Quantity)
                    .GreaterThanOrEqualTo(0).WithMessage("Stan magazynowy nie może być ujemny.");
            });
            RuleFor(p => p.Sizes)
                .Must(sizes => sizes.Select(s => s.Size.ToUpperInvariant()).Distinct().Count() == sizes.Count)
                .WithMessage("Rozmiary koszulki nie mogą się powtarzać.");
        }
    }
}
