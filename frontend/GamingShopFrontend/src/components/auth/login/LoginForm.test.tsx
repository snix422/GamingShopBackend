import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import LoginForm from "./LoginForm";

describe("LoginForm", () => {
  it("pokazuje błędy walidacji przy pustym formularzu", async () => {
    const user = userEvent.setup();
    const handleLogin = vi.fn();

    render(
      <LoginForm handleLogin={handleLogin} loginError={null} isLoading={false} />,
    );

    await user.click(screen.getByRole("button", { name: "Zaloguj się" }));

    expect(await screen.findByText("Email jest wymagany")).toBeInTheDocument();
    expect(screen.getByText("Hasło jest wymagane")).toBeInTheDocument();
    expect(handleLogin).not.toHaveBeenCalled();
  });

  it("wysyła poprawne dane logowania", async () => {
    const user = userEvent.setup();
    const handleLogin = vi.fn();

    render(
      <LoginForm handleLogin={handleLogin} loginError={null} isLoading={false} />,
    );

    await user.type(screen.getByLabelText("E-mail"), "jan@kowalski.pl");
    await user.type(screen.getByLabelText("Hasło"), "haslo123");
    await user.click(screen.getByRole("button", { name: "Zaloguj się" }));

    expect(handleLogin).toHaveBeenCalledWith({
      email: "jan@kowalski.pl",
      password: "haslo123",
    });
  });
});
