import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Route, Routes } from "react-router-dom";
import ProductPage from "./ProductPage";
import { renderWithProviders } from "../test/renderWithProviders";

describe("ProductPage", () => {
  it("pokazuje rozmiary z API i cenę wybranego rozmiaru", async () => {
    const user = userEvent.setup();

    renderWithProviders(
      <Routes>
        <Route path="/products/:id" element={<ProductPage />} />
      </Routes>,
      { route: "/products/prod-real" },
    );

    expect(
      await screen.findByRole("heading", {
        name: "Koszulka domowa Real Madrid 26/27",
      }),
    ).toBeInTheDocument();

    expect(screen.getByRole("button", { name: "S" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "XL" })).toBeDisabled();

    await user.click(screen.getByRole("button", { name: "L" }));

    expect(screen.getByText("389.99 zł")).toBeInTheDocument();
    expect(screen.getByText("Dostępne: 5 szt.")).toBeInTheDocument();
  });
});
