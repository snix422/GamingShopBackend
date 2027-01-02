import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import ShopPage from "./ShopPage";
import { renderWithProviders } from "../test/renderWithProviders";

describe("ShopPage", () => {
  it("pokazuje koszulki z API", async () => {
    renderWithProviders(<ShopPage />);

    expect(
      await screen.findByRole("heading", {
        name: "Koszulka domowa Real Madrid 26/27",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Koszulka domowa Borussia Dortmund 26/27",
      }),
    ).toBeInTheDocument();
  });

  it("filtruje koszulki po wybranej lidze", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ShopPage />);

    await screen.findByRole("heading", {
      name: "Koszulka domowa Real Madrid 26/27",
    });

    await user.click(
      within(screen.getByTestId("select")).getByRole("combobox"),
    );
    await user.click(await screen.findByRole("option", { name: "La Liga" }));

    expect(
      screen.getByRole("heading", {
        name: "Koszulka domowa Real Madrid 26/27",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Koszulka domowa FC Barcelona 26/27",
      }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", {
        name: "Koszulka domowa Borussia Dortmund 26/27",
      }),
    ).not.toBeInTheDocument();
  });

  it("sortuje koszulki rosnąco po cenie", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ShopPage />);

    await screen.findByRole("heading", {
      name: "Koszulka domowa Real Madrid 26/27",
    });

    await user.click(
      within(screen.getByTestId("price-select")).getByRole("combobox"),
    );
    await user.click(await screen.findByRole("option", { name: "Rosnąco" }));

    const productHeadings = screen
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent);

    expect(productHeadings).toEqual([
      "Koszulka domowa Borussia Dortmund 26/27",
      "Koszulka domowa FC Barcelona 26/27",
      "Koszulka domowa Real Madrid 26/27",
    ]);
  });
});
