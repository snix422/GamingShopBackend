import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProductCard from "./ProductCard";
import { productsFixture } from "../../test/fixtures";
import { renderWithProviders } from "../../test/renderWithProviders";

describe("ProductCard", () => {
  it("pokazuje nazwę, cenę i link do strony koszulki", () => {
    const product = productsFixture[1]!;

    renderWithProviders(<ProductCard data={product} />);

    expect(screen.getByRole("heading", { name: product.name })).toBeInTheDocument();
    expect(screen.getByText("od 379.99 zł")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Zobacz koszulkę" })).toHaveAttribute(
      "href",
      `/products/${product.id}`,
    );
  });
});
