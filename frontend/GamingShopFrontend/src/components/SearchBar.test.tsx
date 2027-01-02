import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Route, Routes } from "react-router-dom";
import SearchBar from "./SearchBar";
import SearchResultPage from "../pages/SearchResultPage";
import { renderWithProviders } from "../test/renderWithProviders";

describe("SearchBar", () => {
  it("przenosi do wyników wyszukiwania po wpisaniu frazy", async () => {
    const user = userEvent.setup();

    renderWithProviders(
      <Routes>
        <Route path="/" element={<SearchBar />} />
        <Route path="/search" element={<SearchResultPage />} />
      </Routes>,
    );

    await user.type(screen.getByLabelText("Wyszukaj koszulkę"), "real");
    await user.click(screen.getByRole("button", { name: "Szukaj" }));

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
});
