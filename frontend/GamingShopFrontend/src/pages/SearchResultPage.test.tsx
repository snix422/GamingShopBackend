import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SearchResultPage from "./SearchResultPage";
import { renderWithProviders } from "../test/renderWithProviders";

describe("SearchResultPage", () => {
  it("pokazuje koszulki pasujące do frazy", async () => {
    renderWithProviders(<SearchResultPage />, {
      route: "/search?query=real",
    });

    expect(
      await screen.findByRole("heading", {
        name: "Wyniki wyszukiwania: real",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Koszulka domowa Real Madrid 26/27",
      }),
    ).toBeInTheDocument();
  });

  it("pokazuje pusty stan, gdy nic nie znaleziono", async () => {
    renderWithProviders(<SearchResultPage />, {
      route: "/search?query=xyzabc",
    });

    expect(
      await screen.findByRole("heading", {
        name: "Nie znaleźliśmy koszulek dla frazy: xyzabc",
      }),
    ).toBeInTheDocument();
  });
});
