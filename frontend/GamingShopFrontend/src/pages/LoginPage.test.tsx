import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import LoginPage from "./LoginPage";
import { renderWithProviders } from "../test/renderWithProviders";

describe("LoginPage", () => {
  it("pokazuje formularz logowania i link do rejestracji", () => {
    renderWithProviders(<LoginPage />, { route: "/login" });

    expect(
      screen.getByRole("heading", { name: "Zaloguj się" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("E-mail")).toBeInTheDocument();
    expect(screen.getByLabelText("Hasło")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Załóż konto" })).toHaveAttribute(
      "href",
      "/register",
    );
  });
});
