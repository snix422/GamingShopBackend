import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProductsList from "./ProductsList";
import { productsFixture } from "../../test/fixtures";

describe("ProductsList", () => {
  it("pokazuje placeholder podczas ładowania", () => {
    render(
      <ProductsList
        products={[]}
        isLoading
        viewFn={(product) => <p key={product.id}>{product.name}</p>}
      />,
    );

    expect(screen.getByTestId("placeholder")).toBeInTheDocument();
  });

  it("pokazuje komunikat błędu", () => {
    render(
      <ProductsList
        products={[]}
        error={new Error("fail")}
        viewFn={(product) => <p key={product.id}>{product.name}</p>}
      />,
    );

    expect(
      screen.getByText("Nie udało się pobrać koszulek. Spróbuj ponownie później."),
    ).toBeInTheDocument();
  });

  it("renderuje przekazane produkty", () => {
    render(
      <ProductsList
        products={productsFixture}
        viewFn={(product) => <p key={product.id}>{product.name}</p>}
      />,
    );

    expect(
      screen.getByText("Koszulka domowa Real Madrid 26/27"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Koszulka domowa FC Barcelona 26/27"),
    ).toBeInTheDocument();
  });
});
