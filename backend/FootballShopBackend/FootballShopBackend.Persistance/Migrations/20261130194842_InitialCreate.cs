using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace FootballShopBackend.Persistance.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "AspNetRoles",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                    NormalizedName = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                    ConcurrencyStamp = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AspNetRoles", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "AspNetUsers",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    FirstName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    LastName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    UserName = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                    NormalizedUserName = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                    Email = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                    NormalizedEmail = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                    EmailConfirmed = table.Column<bool>(type: "bit", nullable: false),
                    PasswordHash = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SecurityStamp = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ConcurrencyStamp = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PhoneNumber = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PhoneNumberConfirmed = table.Column<bool>(type: "bit", nullable: false),
                    TwoFactorEnabled = table.Column<bool>(type: "bit", nullable: false),
                    LockoutEnd = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: true),
                    LockoutEnabled = table.Column<bool>(type: "bit", nullable: false),
                    AccessFailedCount = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AspNetUsers", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Authors",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Surname = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Authors", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Leagues",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Country = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    LogoUrl = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Leagues", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "AspNetRoleClaims",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    RoleId = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    ClaimType = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ClaimValue = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AspNetRoleClaims", x => x.Id);
                    table.ForeignKey(
                        name: "FK_AspNetRoleClaims_AspNetRoles_RoleId",
                        column: x => x.RoleId,
                        principalTable: "AspNetRoles",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "AspNetUserClaims",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserId = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    ClaimType = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ClaimValue = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AspNetUserClaims", x => x.Id);
                    table.ForeignKey(
                        name: "FK_AspNetUserClaims_AspNetUsers_UserId",
                        column: x => x.UserId,
                        principalTable: "AspNetUsers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "AspNetUserLogins",
                columns: table => new
                {
                    LoginProvider = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    ProviderKey = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    ProviderDisplayName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    UserId = table.Column<string>(type: "nvarchar(450)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AspNetUserLogins", x => new { x.LoginProvider, x.ProviderKey });
                    table.ForeignKey(
                        name: "FK_AspNetUserLogins_AspNetUsers_UserId",
                        column: x => x.UserId,
                        principalTable: "AspNetUsers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "AspNetUserRoles",
                columns: table => new
                {
                    UserId = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    RoleId = table.Column<string>(type: "nvarchar(450)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AspNetUserRoles", x => new { x.UserId, x.RoleId });
                    table.ForeignKey(
                        name: "FK_AspNetUserRoles_AspNetRoles_RoleId",
                        column: x => x.RoleId,
                        principalTable: "AspNetRoles",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_AspNetUserRoles_AspNetUsers_UserId",
                        column: x => x.UserId,
                        principalTable: "AspNetUsers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "AspNetUserTokens",
                columns: table => new
                {
                    UserId = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    LoginProvider = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Value = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AspNetUserTokens", x => new { x.UserId, x.LoginProvider, x.Name });
                    table.ForeignKey(
                        name: "FK_AspNetUserTokens_AspNetUsers_UserId",
                        column: x => x.UserId,
                        principalTable: "AspNetUsers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Teams",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(40)", maxLength: 40, nullable: false),
                    Country = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    LogoUrl = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    LeagueId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Teams", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Teams_Leagues_LeagueId",
                        column: x => x.LeagueId,
                        principalTable: "Leagues",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Products",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    TeamId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Size = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false),
                    IsRecommended = table.Column<bool>(type: "bit", nullable: false),
                    ImageUrl = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    Price = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    ProductId = table.Column<Guid>(type: "uniqueidentifier", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Products", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Products_Products_ProductId",
                        column: x => x.ProductId,
                        principalTable: "Products",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Products_Teams_TeamId",
                        column: x => x.TeamId,
                        principalTable: "Teams",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Reviews",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    AuthorId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Content = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: false),
                    ProductId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    PublicationDate = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Reviews", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Reviews_Authors_AuthorId",
                        column: x => x.AuthorId,
                        principalTable: "Authors",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Reviews_Products_ProductId",
                        column: x => x.ProductId,
                        principalTable: "Products",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.InsertData(
                table: "Authors",
                columns: new[] { "Id", "Name", "Surname" },
                values: new object[,]
                {
                    { new Guid("44444444-4444-4444-4444-444444444401"), "Kacper", "Nowak" },
                    { new Guid("44444444-4444-4444-4444-444444444402"), "Michał", "Kowalski" },
                    { new Guid("44444444-4444-4444-4444-444444444403"), "Jakub", "Wiśniewski" },
                    { new Guid("44444444-4444-4444-4444-444444444404"), "Piotr", "Zieliński" }
                });

            migrationBuilder.InsertData(
                table: "Leagues",
                columns: new[] { "Id", "Country", "LogoUrl", "Name" },
                values: new object[,]
                {
                    { new Guid("11111111-1111-1111-1111-111111111101"), "Anglia", "https://upload.wikimedia.org/wikipedia/en/f/f2/Premier_League_Logo.svg", "Premier League" },
                    { new Guid("11111111-1111-1111-1111-111111111102"), "Hiszpania", "https://upload.wikimedia.org/wikipedia/commons/0/0f/LaLiga_logo_2023.svg", "La Liga" },
                    { new Guid("11111111-1111-1111-1111-111111111103"), "Francja", "https://upload.wikimedia.org/wikipedia/commons/5/5e/Ligue1.svg", "Ligue 1" },
                    { new Guid("11111111-1111-1111-1111-111111111104"), "Włochy", "https://upload.wikimedia.org/wikipedia/commons/e/e9/Serie_A_logo_2022.svg", "Serie A" },
                    { new Guid("11111111-1111-1111-1111-111111111105"), "Niemcy", "https://upload.wikimedia.org/wikipedia/en/d/df/Bundesliga_logo_%282017%29.svg", "Bundesliga" }
                });

            migrationBuilder.InsertData(
                table: "Teams",
                columns: new[] { "Id", "Country", "LeagueId", "LogoUrl", "Name" },
                values: new object[,]
                {
                    { new Guid("22222222-2222-2222-2222-222222222201"), "Anglia", new Guid("11111111-1111-1111-1111-111111111101"), "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg", "Arsenal FC" },
                    { new Guid("22222222-2222-2222-2222-222222222202"), "Anglia", new Guid("11111111-1111-1111-1111-111111111101"), "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg", "Liverpool FC" },
                    { new Guid("22222222-2222-2222-2222-222222222203"), "Anglia", new Guid("11111111-1111-1111-1111-111111111101"), "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg", "Manchester City" },
                    { new Guid("22222222-2222-2222-2222-222222222204"), "Anglia", new Guid("11111111-1111-1111-1111-111111111101"), "https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg", "Manchester United" },
                    { new Guid("22222222-2222-2222-2222-222222222205"), "Anglia", new Guid("11111111-1111-1111-1111-111111111101"), "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg", "Chelsea FC" },
                    { new Guid("22222222-2222-2222-2222-222222222206"), "Hiszpania", new Guid("11111111-1111-1111-1111-111111111102"), "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg", "FC Barcelona" },
                    { new Guid("22222222-2222-2222-2222-222222222207"), "Hiszpania", new Guid("11111111-1111-1111-1111-111111111102"), "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg", "Real Madrid" },
                    { new Guid("22222222-2222-2222-2222-222222222208"), "Francja", new Guid("11111111-1111-1111-1111-111111111103"), "https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg", "Paris Saint-Germain" },
                    { new Guid("22222222-2222-2222-2222-222222222209"), "Włochy", new Guid("11111111-1111-1111-1111-111111111104"), "https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg", "Inter Mediolan" },
                    { new Guid("22222222-2222-2222-2222-222222222210"), "Włochy", new Guid("11111111-1111-1111-1111-111111111104"), "https://upload.wikimedia.org/wikipedia/commons/b/bc/Juventus_FC_2017_icon_%28black%29.svg", "Juventus FC" },
                    { new Guid("22222222-2222-2222-2222-222222222211"), "Włochy", new Guid("11111111-1111-1111-1111-111111111104"), "https://upload.wikimedia.org/wikipedia/commons/d/d0/Logo_of_AC_Milan.svg", "AC Milan" },
                    { new Guid("22222222-2222-2222-2222-222222222212"), "Niemcy", new Guid("11111111-1111-1111-1111-111111111105"), "https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg", "Borussia Dortmund" },
                    { new Guid("22222222-2222-2222-2222-222222222213"), "Niemcy", new Guid("11111111-1111-1111-1111-111111111105"), "https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg", "Bayern Monachium" }
                });

            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "Description", "ImageUrl", "IsRecommended", "Name", "Price", "ProductId", "Size", "TeamId" },
                values: new object[,]
                {
                    { new Guid("33333333-3333-3333-3333-333333333301"), "Klasyczna czerwono-biała koszulka Kanonierów z oddychającej tkaniny meczowej.", "https://placehold.co/600x750?text=Arsenal+Home", true, "Koszulka domowa Arsenal FC 26/27", 359.99m, null, "L", new Guid("22222222-2222-2222-2222-222222222201") },
                    { new Guid("33333333-3333-3333-3333-333333333302"), "Głęboka czerwień Anfield z subtelnymi detalami na kołnierzyku.", "https://placehold.co/600x750?text=Liverpool+Home", true, "Koszulka domowa Liverpool FC 26/27", 369.99m, null, "L", new Guid("22222222-2222-2222-2222-222222222202") },
                    { new Guid("33333333-3333-3333-3333-333333333303"), "Błękitny trykot Obywateli z lekkiego materiału dryCELL.", "https://placehold.co/600x750?text=Man+City+Home", false, "Koszulka domowa Manchester City 26/27", 349.99m, null, "M", new Guid("22222222-2222-2222-2222-222222222203") },
                    { new Guid("33333333-3333-3333-3333-333333333304"), "Czerwona koszulka Czerwonych Diabłów z wyszywanym herbem klubowym.", "https://placehold.co/600x750?text=Man+Utd+Home", false, "Koszulka domowa Manchester United 26/27", 359m, null, "XL", new Guid("22222222-2222-2222-2222-222222222204") },
                    { new Guid("33333333-3333-3333-3333-333333333305"), "Niebieska koszulka The Blues zaprojektowana z myślą o maksymalnym komforcie.", "https://placehold.co/600x750?text=Chelsea+Home", false, "Koszulka domowa Chelsea FC 26/27", 349m, null, "M", new Guid("22222222-2222-2222-2222-222222222205") },
                    { new Guid("33333333-3333-3333-3333-333333333306"), "Tradycyjne bordowo-granatowe barwy Blaugrany w technologii Dri-FIT.", "https://placehold.co/600x750?text=Barcelona+Home", true, "Koszulka domowa FC Barcelona 26/27", 379.99m, null, "L", new Guid("22222222-2222-2222-2222-222222222206") },
                    { new Guid("33333333-3333-3333-3333-333333333307"), "Królewska biel Realu Madryt ze złotymi akcentami i technologią AEROREADY.", "https://placehold.co/600x750?text=Real+Madrid+Home", true, "Koszulka domowa Real Madrid 26/27", 389.99m, null, "L", new Guid("22222222-2222-2222-2222-222222222207") },
                    { new Guid("33333333-3333-3333-3333-333333333308"), "Granatowy trykot paryżan z charakterystycznym centralnym pasem.", "https://placehold.co/600x750?text=PSG+Home", false, "Koszulka domowa Paris Saint-Germain 26/27", 369m, null, "M", new Guid("22222222-2222-2222-2222-222222222208") },
                    { new Guid("33333333-3333-3333-3333-333333333309"), "Czarno-niebieskie pasy Nerazzurrich z dwoma gwiazdami nad herbem.", "https://placehold.co/600x750?text=Inter+Home", false, "Koszulka domowa Inter Mediolan 26/27", 349.99m, null, "L", new Guid("22222222-2222-2222-2222-222222222209") },
                    { new Guid("33333333-3333-3333-3333-333333333310"), "Klasyczne czarno-białe pasy Starej Damy w nowoczesnym kroju.", "https://placehold.co/600x750?text=Juventus+Home", false, "Koszulka domowa Juventus FC 26/27", 359.99m, null, "L", new Guid("22222222-2222-2222-2222-222222222210") },
                    { new Guid("33333333-3333-3333-3333-333333333311"), "Czerwono-czarne pasy Rossonerich z kołnierzykiem w stylu retro.", "https://placehold.co/600x750?text=AC+Milan+Home", true, "Koszulka domowa AC Milan 26/27", 355m, null, "M", new Guid("22222222-2222-2222-2222-222222222211") },
                    { new Guid("33333333-3333-3333-3333-333333333312"), "Żółto-czarny trykot BVB stworzony na mecze na Signal Iduna Park.", "https://placehold.co/600x750?text=Borussia+Home", false, "Koszulka domowa Borussia Dortmund 26/27", 339.99m, null, "L", new Guid("22222222-2222-2222-2222-222222222212") },
                    { new Guid("33333333-3333-3333-3333-333333333313"), "Czerwona koszulka Bawarczyków z kultowym hasłem Mia san Mia na karku.", "https://placehold.co/600x750?text=Bayern+Home", true, "Koszulka domowa Bayern Monachium 26/27", 379m, null, "XL", new Guid("22222222-2222-2222-2222-222222222213") }
                });

            migrationBuilder.InsertData(
                table: "Reviews",
                columns: new[] { "Id", "AuthorId", "Content", "ProductId", "PublicationDate" },
                values: new object[,]
                {
                    { new Guid("55555555-5555-5555-5555-555555555501"), new Guid("44444444-4444-4444-4444-444444444401"), "Świetny krój i bardzo przewiewny materiał, złote detale wyglądają rewelacyjnie.", new Guid("33333333-3333-3333-3333-333333333307"), new DateTime(2026, 11, 10, 12, 0, 0, 0, DateTimeKind.Utc) },
                    { new Guid("55555555-5555-5555-5555-555555555502"), new Guid("44444444-4444-4444-4444-444444444402"), "Idealnie leży w rozmiarze L, kolory dokładnie jak na zdjęciach.", new Guid("33333333-3333-3333-3333-333333333306"), new DateTime(2026, 11, 12, 15, 30, 0, 0, DateTimeKind.Utc) },
                    { new Guid("55555555-5555-5555-5555-555555555503"), new Guid("44444444-4444-4444-4444-444444444403"), "Bardzo dobra jakość wykonania i szybka dostawa. Polecam!", new Guid("33333333-3333-3333-3333-333333333301"), new DateTime(2026, 11, 14, 18, 15, 0, 0, DateTimeKind.Utc) },
                    { new Guid("55555555-5555-5555-5555-555555555504"), new Guid("44444444-4444-4444-4444-444444444404"), "Kołnierzyk retro robi świetną robotę, jedna z ładniejszych koszulek w kolekcji.", new Guid("33333333-3333-3333-3333-333333333311"), new DateTime(2026, 11, 18, 9, 45, 0, 0, DateTimeKind.Utc) },
                    { new Guid("55555555-5555-5555-5555-555555555505"), new Guid("44444444-4444-4444-4444-444444444401"), "Solidny, oddychający materiał — sprawdza się zarówno na treningu, jak i na co dzień.", new Guid("33333333-3333-3333-3333-333333333313"), new DateTime(2026, 11, 21, 16, 20, 0, 0, DateTimeKind.Utc) },
                    { new Guid("55555555-5555-5555-5555-555555555506"), new Guid("44444444-4444-4444-4444-444444444402"), "Głęboki odcień czerwieni i bardzo starannie wyszyty herb.", new Guid("33333333-3333-3333-3333-333333333302"), new DateTime(2026, 11, 25, 11, 10, 0, 0, DateTimeKind.Utc) }
                });

            migrationBuilder.CreateIndex(
                name: "IX_AspNetRoleClaims_RoleId",
                table: "AspNetRoleClaims",
                column: "RoleId");

            migrationBuilder.CreateIndex(
                name: "RoleNameIndex",
                table: "AspNetRoles",
                column: "NormalizedName",
                unique: true,
                filter: "[NormalizedName] IS NOT NULL");

            migrationBuilder.CreateIndex(
                name: "IX_AspNetUserClaims_UserId",
                table: "AspNetUserClaims",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_AspNetUserLogins_UserId",
                table: "AspNetUserLogins",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_AspNetUserRoles_RoleId",
                table: "AspNetUserRoles",
                column: "RoleId");

            migrationBuilder.CreateIndex(
                name: "EmailIndex",
                table: "AspNetUsers",
                column: "NormalizedEmail");

            migrationBuilder.CreateIndex(
                name: "UserNameIndex",
                table: "AspNetUsers",
                column: "NormalizedUserName",
                unique: true,
                filter: "[NormalizedUserName] IS NOT NULL");

            migrationBuilder.CreateIndex(
                name: "IX_Products_ProductId",
                table: "Products",
                column: "ProductId");

            migrationBuilder.CreateIndex(
                name: "IX_Products_TeamId",
                table: "Products",
                column: "TeamId");

            migrationBuilder.CreateIndex(
                name: "IX_Reviews_AuthorId",
                table: "Reviews",
                column: "AuthorId");

            migrationBuilder.CreateIndex(
                name: "IX_Reviews_ProductId",
                table: "Reviews",
                column: "ProductId");

            migrationBuilder.CreateIndex(
                name: "IX_Teams_LeagueId",
                table: "Teams",
                column: "LeagueId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "AspNetRoleClaims");

            migrationBuilder.DropTable(
                name: "AspNetUserClaims");

            migrationBuilder.DropTable(
                name: "AspNetUserLogins");

            migrationBuilder.DropTable(
                name: "AspNetUserRoles");

            migrationBuilder.DropTable(
                name: "AspNetUserTokens");

            migrationBuilder.DropTable(
                name: "Reviews");

            migrationBuilder.DropTable(
                name: "AspNetRoles");

            migrationBuilder.DropTable(
                name: "AspNetUsers");

            migrationBuilder.DropTable(
                name: "Authors");

            migrationBuilder.DropTable(
                name: "Products");

            migrationBuilder.DropTable(
                name: "Teams");

            migrationBuilder.DropTable(
                name: "Leagues");
        }
    }
}
