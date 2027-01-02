using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace FootballShopBackend.Persistance.Migrations
{
    /// <inheritdoc />
    public partial class AddProductSizes : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Price",
                table: "Products");

            migrationBuilder.DropColumn(
                name: "Size",
                table: "Products");

            migrationBuilder.CreateTable(
                name: "ProductSizes",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    ProductId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Size = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false),
                    Price = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Quantity = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ProductSizes", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ProductSizes_Products_ProductId",
                        column: x => x.ProductId,
                        principalTable: "Products",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.InsertData(
                table: "ProductSizes",
                columns: new[] { "Id", "Price", "ProductId", "Quantity", "Size" },
                values: new object[,]
                {
                    { new Guid("66666666-6666-6666-6666-030100000001"), 349.99m, new Guid("33333333-3333-3333-3333-333333333301"), 6, "S" },
                    { new Guid("66666666-6666-6666-6666-030100000002"), 349.99m, new Guid("33333333-3333-3333-3333-333333333301"), 8, "M" },
                    { new Guid("66666666-6666-6666-6666-030100000003"), 359.99m, new Guid("33333333-3333-3333-3333-333333333301"), 5, "L" },
                    { new Guid("66666666-6666-6666-6666-030100000004"), 369.99m, new Guid("33333333-3333-3333-3333-333333333301"), 3, "XL" },
                    { new Guid("66666666-6666-6666-6666-030200000001"), 359.99m, new Guid("33333333-3333-3333-3333-333333333302"), 6, "S" },
                    { new Guid("66666666-6666-6666-6666-030200000002"), 359.99m, new Guid("33333333-3333-3333-3333-333333333302"), 8, "M" },
                    { new Guid("66666666-6666-6666-6666-030200000003"), 369.99m, new Guid("33333333-3333-3333-3333-333333333302"), 5, "L" },
                    { new Guid("66666666-6666-6666-6666-030200000004"), 379.99m, new Guid("33333333-3333-3333-3333-333333333302"), 3, "XL" },
                    { new Guid("66666666-6666-6666-6666-030300000001"), 339.99m, new Guid("33333333-3333-3333-3333-333333333303"), 6, "S" },
                    { new Guid("66666666-6666-6666-6666-030300000002"), 339.99m, new Guid("33333333-3333-3333-3333-333333333303"), 8, "M" },
                    { new Guid("66666666-6666-6666-6666-030300000003"), 349.99m, new Guid("33333333-3333-3333-3333-333333333303"), 5, "L" },
                    { new Guid("66666666-6666-6666-6666-030300000004"), 359.99m, new Guid("33333333-3333-3333-3333-333333333303"), 3, "XL" },
                    { new Guid("66666666-6666-6666-6666-030400000001"), 349.00m, new Guid("33333333-3333-3333-3333-333333333304"), 6, "S" },
                    { new Guid("66666666-6666-6666-6666-030400000002"), 349.00m, new Guid("33333333-3333-3333-3333-333333333304"), 8, "M" },
                    { new Guid("66666666-6666-6666-6666-030400000003"), 359.00m, new Guid("33333333-3333-3333-3333-333333333304"), 5, "L" },
                    { new Guid("66666666-6666-6666-6666-030400000004"), 369.00m, new Guid("33333333-3333-3333-3333-333333333304"), 3, "XL" },
                    { new Guid("66666666-6666-6666-6666-030500000001"), 339.00m, new Guid("33333333-3333-3333-3333-333333333305"), 6, "S" },
                    { new Guid("66666666-6666-6666-6666-030500000002"), 339.00m, new Guid("33333333-3333-3333-3333-333333333305"), 8, "M" },
                    { new Guid("66666666-6666-6666-6666-030500000003"), 349.00m, new Guid("33333333-3333-3333-3333-333333333305"), 5, "L" },
                    { new Guid("66666666-6666-6666-6666-030500000004"), 359.00m, new Guid("33333333-3333-3333-3333-333333333305"), 3, "XL" },
                    { new Guid("66666666-6666-6666-6666-030600000001"), 369.99m, new Guid("33333333-3333-3333-3333-333333333306"), 6, "S" },
                    { new Guid("66666666-6666-6666-6666-030600000002"), 369.99m, new Guid("33333333-3333-3333-3333-333333333306"), 8, "M" },
                    { new Guid("66666666-6666-6666-6666-030600000003"), 379.99m, new Guid("33333333-3333-3333-3333-333333333306"), 5, "L" },
                    { new Guid("66666666-6666-6666-6666-030600000004"), 389.99m, new Guid("33333333-3333-3333-3333-333333333306"), 3, "XL" },
                    { new Guid("66666666-6666-6666-6666-030700000001"), 379.99m, new Guid("33333333-3333-3333-3333-333333333307"), 6, "S" },
                    { new Guid("66666666-6666-6666-6666-030700000002"), 379.99m, new Guid("33333333-3333-3333-3333-333333333307"), 8, "M" },
                    { new Guid("66666666-6666-6666-6666-030700000003"), 389.99m, new Guid("33333333-3333-3333-3333-333333333307"), 5, "L" },
                    { new Guid("66666666-6666-6666-6666-030700000004"), 399.99m, new Guid("33333333-3333-3333-3333-333333333307"), 0, "XL" },
                    { new Guid("66666666-6666-6666-6666-030800000001"), 359.00m, new Guid("33333333-3333-3333-3333-333333333308"), 6, "S" },
                    { new Guid("66666666-6666-6666-6666-030800000002"), 359.00m, new Guid("33333333-3333-3333-3333-333333333308"), 8, "M" },
                    { new Guid("66666666-6666-6666-6666-030800000003"), 369.00m, new Guid("33333333-3333-3333-3333-333333333308"), 5, "L" },
                    { new Guid("66666666-6666-6666-6666-030800000004"), 379.00m, new Guid("33333333-3333-3333-3333-333333333308"), 3, "XL" },
                    { new Guid("66666666-6666-6666-6666-030900000001"), 339.99m, new Guid("33333333-3333-3333-3333-333333333309"), 6, "S" },
                    { new Guid("66666666-6666-6666-6666-030900000002"), 339.99m, new Guid("33333333-3333-3333-3333-333333333309"), 8, "M" },
                    { new Guid("66666666-6666-6666-6666-030900000003"), 349.99m, new Guid("33333333-3333-3333-3333-333333333309"), 5, "L" },
                    { new Guid("66666666-6666-6666-6666-030900000004"), 359.99m, new Guid("33333333-3333-3333-3333-333333333309"), 3, "XL" },
                    { new Guid("66666666-6666-6666-6666-031000000001"), 349.99m, new Guid("33333333-3333-3333-3333-333333333310"), 6, "S" },
                    { new Guid("66666666-6666-6666-6666-031000000002"), 349.99m, new Guid("33333333-3333-3333-3333-333333333310"), 8, "M" },
                    { new Guid("66666666-6666-6666-6666-031000000003"), 359.99m, new Guid("33333333-3333-3333-3333-333333333310"), 5, "L" },
                    { new Guid("66666666-6666-6666-6666-031000000004"), 369.99m, new Guid("33333333-3333-3333-3333-333333333310"), 3, "XL" },
                    { new Guid("66666666-6666-6666-6666-031100000001"), 345.00m, new Guid("33333333-3333-3333-3333-333333333311"), 6, "S" },
                    { new Guid("66666666-6666-6666-6666-031100000002"), 345.00m, new Guid("33333333-3333-3333-3333-333333333311"), 8, "M" },
                    { new Guid("66666666-6666-6666-6666-031100000003"), 355.00m, new Guid("33333333-3333-3333-3333-333333333311"), 5, "L" },
                    { new Guid("66666666-6666-6666-6666-031100000004"), 365.00m, new Guid("33333333-3333-3333-3333-333333333311"), 3, "XL" },
                    { new Guid("66666666-6666-6666-6666-031200000001"), 329.99m, new Guid("33333333-3333-3333-3333-333333333312"), 6, "S" },
                    { new Guid("66666666-6666-6666-6666-031200000002"), 329.99m, new Guid("33333333-3333-3333-3333-333333333312"), 8, "M" },
                    { new Guid("66666666-6666-6666-6666-031200000003"), 339.99m, new Guid("33333333-3333-3333-3333-333333333312"), 5, "L" },
                    { new Guid("66666666-6666-6666-6666-031200000004"), 349.99m, new Guid("33333333-3333-3333-3333-333333333312"), 3, "XL" },
                    { new Guid("66666666-6666-6666-6666-031300000001"), 369.00m, new Guid("33333333-3333-3333-3333-333333333313"), 6, "S" },
                    { new Guid("66666666-6666-6666-6666-031300000002"), 369.00m, new Guid("33333333-3333-3333-3333-333333333313"), 8, "M" },
                    { new Guid("66666666-6666-6666-6666-031300000003"), 379.00m, new Guid("33333333-3333-3333-3333-333333333313"), 5, "L" },
                    { new Guid("66666666-6666-6666-6666-031300000004"), 389.00m, new Guid("33333333-3333-3333-3333-333333333313"), 3, "XL" }
                });

            migrationBuilder.CreateIndex(
                name: "IX_ProductSizes_ProductId_Size",
                table: "ProductSizes",
                columns: new[] { "ProductId", "Size" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ProductSizes");

            migrationBuilder.AddColumn<decimal>(
                name: "Price",
                table: "Products",
                type: "decimal(18,2)",
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<string>(
                name: "Size",
                table: "Products",
                type: "nvarchar(10)",
                maxLength: 10,
                nullable: false,
                defaultValue: "");

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("33333333-3333-3333-3333-333333333301"),
                columns: new[] { "Price", "Size" },
                values: new object[] { 359.99m, "L" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("33333333-3333-3333-3333-333333333302"),
                columns: new[] { "Price", "Size" },
                values: new object[] { 369.99m, "L" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("33333333-3333-3333-3333-333333333303"),
                columns: new[] { "Price", "Size" },
                values: new object[] { 349.99m, "M" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("33333333-3333-3333-3333-333333333304"),
                columns: new[] { "Price", "Size" },
                values: new object[] { 359m, "XL" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("33333333-3333-3333-3333-333333333305"),
                columns: new[] { "Price", "Size" },
                values: new object[] { 349m, "M" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("33333333-3333-3333-3333-333333333306"),
                columns: new[] { "Price", "Size" },
                values: new object[] { 379.99m, "L" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("33333333-3333-3333-3333-333333333307"),
                columns: new[] { "Price", "Size" },
                values: new object[] { 389.99m, "L" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("33333333-3333-3333-3333-333333333308"),
                columns: new[] { "Price", "Size" },
                values: new object[] { 369m, "M" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("33333333-3333-3333-3333-333333333309"),
                columns: new[] { "Price", "Size" },
                values: new object[] { 349.99m, "L" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("33333333-3333-3333-3333-333333333310"),
                columns: new[] { "Price", "Size" },
                values: new object[] { 359.99m, "L" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("33333333-3333-3333-3333-333333333311"),
                columns: new[] { "Price", "Size" },
                values: new object[] { 355m, "M" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("33333333-3333-3333-3333-333333333312"),
                columns: new[] { "Price", "Size" },
                values: new object[] { 339.99m, "L" });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: new Guid("33333333-3333-3333-3333-333333333313"),
                columns: new[] { "Price", "Size" },
                values: new object[] { 379m, "XL" });
        }
    }
}
