using FootballShopBackend.Domain.Entities;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Microsoft.Identity.Client;

namespace FootballShopBackend.Persistance;

public class FootballShopDbContext : IdentityDbContext<ApplicationUser>
{
    public FootballShopDbContext(DbContextOptions<FootballShopDbContext> options) : base(options)
    {

    }

    public DbSet<Author> Authors { get; set; }
    public DbSet<League> Leagues { get; set; }
    public DbSet<Product> Products { get; set; }
    public DbSet<ProductSize> ProductSizes { get; set; }
    public DbSet<Review> Reviews { get; set; }
    public DbSet<Team> Teams { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(FootballShopDbContext).Assembly);
        SeedData(modelBuilder);
    }

    private static void SeedData(ModelBuilder modelBuilder)
    {
        // 1. Ligi (5 lig)
        var premierLeagueId = Guid.Parse("11111111-1111-1111-1111-111111111101");
        var laLigaId = Guid.Parse("11111111-1111-1111-1111-111111111102");
        var ligue1Id = Guid.Parse("11111111-1111-1111-1111-111111111103");
        var serieAId = Guid.Parse("11111111-1111-1111-1111-111111111104");
        var bundesligaId = Guid.Parse("11111111-1111-1111-1111-111111111105");

        modelBuilder.Entity<League>().HasData(
            new League { Id = premierLeagueId, Name = "Premier League", Country = "Anglia", LogoUrl = "https://upload.wikimedia.org/wikipedia/en/f/f2/Premier_League_Logo.svg" },
            new League { Id = laLigaId, Name = "La Liga", Country = "Hiszpania", LogoUrl = "https://upload.wikimedia.org/wikipedia/commons/0/0f/LaLiga_logo_2023.svg" },
            new League { Id = ligue1Id, Name = "Ligue 1", Country = "Francja", LogoUrl = "https://upload.wikimedia.org/wikipedia/commons/5/5e/Ligue1.svg" },
            new League { Id = serieAId, Name = "Serie A", Country = "Włochy", LogoUrl = "https://upload.wikimedia.org/wikipedia/commons/e/e9/Serie_A_logo_2022.svg" },
            new League { Id = bundesligaId, Name = "Bundesliga", Country = "Niemcy", LogoUrl = "https://upload.wikimedia.org/wikipedia/en/d/df/Bundesliga_logo_%282017%29.svg" }
        );

        // 2. Drużyny (5 z Premier League + Barcelona, Real, PSG, Inter, Juve, Milan, Borussia, Bayern)
        var arsenalId = Guid.Parse("22222222-2222-2222-2222-222222222201");
        var liverpoolId = Guid.Parse("22222222-2222-2222-2222-222222222202");
        var manCityId = Guid.Parse("22222222-2222-2222-2222-222222222203");
        var manUtdId = Guid.Parse("22222222-2222-2222-2222-222222222204");
        var chelseaId = Guid.Parse("22222222-2222-2222-2222-222222222205");

        var barcelonaId = Guid.Parse("22222222-2222-2222-2222-222222222206");
        var realId = Guid.Parse("22222222-2222-2222-2222-222222222207");
        var psgId = Guid.Parse("22222222-2222-2222-2222-222222222208");
        var interId = Guid.Parse("22222222-2222-2222-2222-222222222209");
        var juveId = Guid.Parse("22222222-2222-2222-2222-222222222210");
        var milanId = Guid.Parse("22222222-2222-2222-2222-222222222211");
        var borussiaId = Guid.Parse("22222222-2222-2222-2222-222222222212");
        var bayernId = Guid.Parse("22222222-2222-2222-2222-222222222213");

        modelBuilder.Entity<Team>().HasData(
            new Team { Id = arsenalId, Name = "Arsenal FC", Country = "Anglia", LogoUrl = "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg", LeagueId = premierLeagueId },
            new Team { Id = liverpoolId, Name = "Liverpool FC", Country = "Anglia", LogoUrl = "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg", LeagueId = premierLeagueId },
            new Team { Id = manCityId, Name = "Manchester City", Country = "Anglia", LogoUrl = "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg", LeagueId = premierLeagueId },
            new Team { Id = manUtdId, Name = "Manchester United", Country = "Anglia", LogoUrl = "https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg", LeagueId = premierLeagueId },
            new Team { Id = chelseaId, Name = "Chelsea FC", Country = "Anglia", LogoUrl = "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg", LeagueId = premierLeagueId },

            new Team { Id = barcelonaId, Name = "FC Barcelona", Country = "Hiszpania", LogoUrl = "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg", LeagueId = laLigaId },
            new Team { Id = realId, Name = "Real Madrid", Country = "Hiszpania", LogoUrl = "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg", LeagueId = laLigaId },
            new Team { Id = psgId, Name = "Paris Saint-Germain", Country = "Francja", LogoUrl = "https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg", LeagueId = ligue1Id },
            new Team { Id = interId, Name = "Inter Mediolan", Country = "Włochy", LogoUrl = "https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg", LeagueId = serieAId },
            new Team { Id = juveId, Name = "Juventus FC", Country = "Włochy", LogoUrl = "https://upload.wikimedia.org/wikipedia/commons/b/bc/Juventus_FC_2017_icon_%28black%29.svg", LeagueId = serieAId },
            new Team { Id = milanId, Name = "AC Milan", Country = "Włochy", LogoUrl = "https://upload.wikimedia.org/wikipedia/commons/d/d0/Logo_of_AC_Milan.svg", LeagueId = serieAId },
            new Team { Id = borussiaId, Name = "Borussia Dortmund", Country = "Niemcy", LogoUrl = "https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg", LeagueId = bundesligaId },
            new Team { Id = bayernId, Name = "Bayern Monachium", Country = "Niemcy", LogoUrl = "https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg", LeagueId = bundesligaId }
        );

        // 3. Produkty (13 koszulek)
        var prodArsenalId = Guid.Parse("33333333-3333-3333-3333-333333333301");
        var prodLiverpoolId = Guid.Parse("33333333-3333-3333-3333-333333333302");
        var prodManCityId = Guid.Parse("33333333-3333-3333-3333-333333333303");
        var prodManUtdId = Guid.Parse("33333333-3333-3333-3333-333333333304");
        var prodChelseaId = Guid.Parse("33333333-3333-3333-3333-333333333305");

        var prodBarcaId = Guid.Parse("33333333-3333-3333-3333-333333333306");
        var prodRealId = Guid.Parse("33333333-3333-3333-3333-333333333307");
        var prodPsgId = Guid.Parse("33333333-3333-3333-3333-333333333308");
        var prodInterId = Guid.Parse("33333333-3333-3333-3333-333333333309");
        var prodJuveId = Guid.Parse("33333333-3333-3333-3333-333333333310");
        var prodMilanId = Guid.Parse("33333333-3333-3333-3333-333333333311");
        var prodBorussiaId = Guid.Parse("33333333-3333-3333-3333-333333333312");
        var prodBayernId = Guid.Parse("33333333-3333-3333-3333-333333333313");

        modelBuilder.Entity<Product>().HasData(
            new Product { Id = prodArsenalId, Name = "Koszulka domowa Arsenal FC 26/27", TeamId = arsenalId, IsRecommended = true, ImageUrl = "https://placehold.co/600x750?text=Arsenal+Home", Description = "Klasyczna czerwono-biała koszulka Kanonierów z oddychającej tkaniny meczowej." },
            new Product { Id = prodLiverpoolId, Name = "Koszulka domowa Liverpool FC 26/27", TeamId = liverpoolId, IsRecommended = true, ImageUrl = "https://placehold.co/600x750?text=Liverpool+Home", Description = "Głęboka czerwień Anfield z subtelnymi detalami na kołnierzyku." },
            new Product { Id = prodManCityId, Name = "Koszulka domowa Manchester City 26/27", TeamId = manCityId, IsRecommended = false, ImageUrl = "https://placehold.co/600x750?text=Man+City+Home", Description = "Błękitny trykot Obywateli z lekkiego materiału dryCELL." },
            new Product { Id = prodManUtdId, Name = "Koszulka domowa Manchester United 26/27", TeamId = manUtdId, IsRecommended = false, ImageUrl = "https://placehold.co/600x750?text=Man+Utd+Home", Description = "Czerwona koszulka Czerwonych Diabłów z wyszywanym herbem klubowym." },
            new Product { Id = prodChelseaId, Name = "Koszulka domowa Chelsea FC 26/27", TeamId = chelseaId, IsRecommended = false, ImageUrl = "https://placehold.co/600x750?text=Chelsea+Home", Description = "Niebieska koszulka The Blues zaprojektowana z myślą o maksymalnym komforcie." },

            new Product { Id = prodBarcaId, Name = "Koszulka domowa FC Barcelona 26/27", TeamId = barcelonaId, IsRecommended = true, ImageUrl = "https://placehold.co/600x750?text=Barcelona+Home", Description = "Tradycyjne bordowo-granatowe barwy Blaugrany w technologii Dri-FIT." },
            new Product { Id = prodRealId, Name = "Koszulka domowa Real Madrid 26/27", TeamId = realId, IsRecommended = true, ImageUrl = "https://placehold.co/600x750?text=Real+Madrid+Home", Description = "Królewska biel Realu Madryt ze złotymi akcentami i technologią AEROREADY." },
            new Product { Id = prodPsgId, Name = "Koszulka domowa Paris Saint-Germain 26/27", TeamId = psgId, IsRecommended = false, ImageUrl = "https://placehold.co/600x750?text=PSG+Home", Description = "Granatowy trykot paryżan z charakterystycznym centralnym pasem." },
            new Product { Id = prodInterId, Name = "Koszulka domowa Inter Mediolan 26/27", TeamId = interId, IsRecommended = false, ImageUrl = "https://placehold.co/600x750?text=Inter+Home", Description = "Czarno-niebieskie pasy Nerazzurrich z dwoma gwiazdami nad herbem." },
            new Product { Id = prodJuveId, Name = "Koszulka domowa Juventus FC 26/27", TeamId = juveId, IsRecommended = false, ImageUrl = "https://placehold.co/600x750?text=Juventus+Home", Description = "Klasyczne czarno-białe pasy Starej Damy w nowoczesnym kroju." },
            new Product { Id = prodMilanId, Name = "Koszulka domowa AC Milan 26/27", TeamId = milanId, IsRecommended = true, ImageUrl = "https://placehold.co/600x750?text=AC+Milan+Home", Description = "Czerwono-czarne pasy Rossonerich z kołnierzykiem w stylu retro." },
            new Product { Id = prodBorussiaId, Name = "Koszulka domowa Borussia Dortmund 26/27", TeamId = borussiaId, IsRecommended = false, ImageUrl = "https://placehold.co/600x750?text=Borussia+Home", Description = "Żółto-czarny trykot BVB stworzony na mecze na Signal Iduna Park." },
            new Product { Id = prodBayernId, Name = "Koszulka domowa Bayern Monachium 26/27", TeamId = bayernId, IsRecommended = true, ImageUrl = "https://placehold.co/600x750?text=Bayern+Home", Description = "Czerwona koszulka Bawarczyków z kultowym hasłem Mia san Mia na karku." }
        );

        modelBuilder.Entity<ProductSize>().HasData(
            CreateProductSizes(301, prodArsenalId, 359.99m)
                .Concat(CreateProductSizes(302, prodLiverpoolId, 369.99m))
                .Concat(CreateProductSizes(303, prodManCityId, 349.99m))
                .Concat(CreateProductSizes(304, prodManUtdId, 359.00m))
                .Concat(CreateProductSizes(305, prodChelseaId, 349.00m))
                .Concat(CreateProductSizes(306, prodBarcaId, 379.99m))
                .Concat(CreateProductSizes(307, prodRealId, 389.99m, xlQuantity: 0))
                .Concat(CreateProductSizes(308, prodPsgId, 369.00m))
                .Concat(CreateProductSizes(309, prodInterId, 349.99m))
                .Concat(CreateProductSizes(310, prodJuveId, 359.99m))
                .Concat(CreateProductSizes(311, prodMilanId, 355.00m))
                .Concat(CreateProductSizes(312, prodBorussiaId, 339.99m))
                .Concat(CreateProductSizes(313, prodBayernId, 379.00m))
                .ToArray()
        );

        // 4. Autorzy opinii (4 autorów)
        var author1Id = Guid.Parse("44444444-4444-4444-4444-444444444401");
        var author2Id = Guid.Parse("44444444-4444-4444-4444-444444444402");
        var author3Id = Guid.Parse("44444444-4444-4444-4444-444444444403");
        var author4Id = Guid.Parse("44444444-4444-4444-4444-444444444404");

        modelBuilder.Entity<Author>().HasData(
            new Author { Id = author1Id, Name = "Kacper", Surname = "Nowak" },
            new Author { Id = author2Id, Name = "Michał", Surname = "Kowalski" },
            new Author { Id = author3Id, Name = "Jakub", Surname = "Wiśniewski" },
            new Author { Id = author4Id, Name = "Piotr", Surname = "Zieliński" }
        );

        // 5. Przykładowe opinie (6 opinii)
        modelBuilder.Entity<Review>().HasData(
            new Review { Id = Guid.Parse("55555555-5555-5555-5555-555555555501"), AuthorId = author1Id, ProductId = prodRealId, Content = "Świetny krój i bardzo przewiewny materiał, złote detale wyglądają rewelacyjnie.", PublicationDate = new DateTime(2026, 11, 10, 12, 0, 0, DateTimeKind.Utc) },
            new Review { Id = Guid.Parse("55555555-5555-5555-5555-555555555502"), AuthorId = author2Id, ProductId = prodBarcaId, Content = "Idealnie leży w rozmiarze L, kolory dokładnie jak na zdjęciach.", PublicationDate = new DateTime(2026, 11, 12, 15, 30, 0, DateTimeKind.Utc) },
            new Review { Id = Guid.Parse("55555555-5555-5555-5555-555555555503"), AuthorId = author3Id, ProductId = prodArsenalId, Content = "Bardzo dobra jakość wykonania i szybka dostawa. Polecam!", PublicationDate = new DateTime(2026, 11, 14, 18, 15, 0, DateTimeKind.Utc) },
            new Review { Id = Guid.Parse("55555555-5555-5555-5555-555555555504"), AuthorId = author4Id, ProductId = prodMilanId, Content = "Kołnierzyk retro robi świetną robotę, jedna z ładniejszych koszulek w kolekcji.", PublicationDate = new DateTime(2026, 11, 18, 9, 45, 0, DateTimeKind.Utc) },
            new Review { Id = Guid.Parse("55555555-5555-5555-5555-555555555505"), AuthorId = author1Id, ProductId = prodBayernId, Content = "Solidny, oddychający materiał — sprawdza się zarówno na treningu, jak i na co dzień.", PublicationDate = new DateTime(2026, 11, 21, 16, 20, 0, DateTimeKind.Utc) },
            new Review { Id = Guid.Parse("55555555-5555-5555-5555-555555555506"), AuthorId = author2Id, ProductId = prodLiverpoolId, Content = "Głęboki odcień czerwieni i bardzo starannie wyszyty herb.", PublicationDate = new DateTime(2026, 11, 25, 11, 10, 0, DateTimeKind.Utc) }
        );
    }

    /*public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        foreach (var entry in ChangeTracker.Entries<AuditableEntity>())
        {
            
            
                switch (entry.State)
                {
                    case EntityState.Added:
                        entry.Entity.CreatedAt = DateTime.UtcNow;
                        break;
                    case EntityState.Modified:
                        entry.Entity.UpdatedAt = DateTime.UtcNow;
                        break;
                }
            
        }

        return base.SaveChangesAsync(cancellationToken);
    }*/

    private static ProductSize[] CreateProductSizes(
        int productNumber,
        Guid productId,
        decimal basePrice,
        int xlQuantity = 3)
    {
        return
        [
            new ProductSize { Id = Guid.Parse($"66666666-6666-6666-6666-{productNumber:D4}00000001"), ProductId = productId, Size = "S", Price = basePrice - 10m, Quantity = 6 },
            new ProductSize { Id = Guid.Parse($"66666666-6666-6666-6666-{productNumber:D4}00000002"), ProductId = productId, Size = "M", Price = basePrice - 10m, Quantity = 8 },
            new ProductSize { Id = Guid.Parse($"66666666-6666-6666-6666-{productNumber:D4}00000003"), ProductId = productId, Size = "L", Price = basePrice, Quantity = 5 },
            new ProductSize { Id = Guid.Parse($"66666666-6666-6666-6666-{productNumber:D4}00000004"), ProductId = productId, Size = "XL", Price = basePrice + 10m, Quantity = xlQuantity }
        ];
    }
}
