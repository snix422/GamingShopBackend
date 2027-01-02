import { describe, expect, it } from "vitest";
import { signInSchema } from "./signInSchema";

describe("signInSchema", () => {
  it("odrzuca pusty email", () => {
    const result = signInSchema.safeParse({
      email: "",
      password: "haslo123",
    });

    expect(result.success).toBe(false);
  });

  it("odrzuca zbyt krótkie hasło", () => {
    const result = signInSchema.safeParse({
      email: "jan@kowalski.pl",
      password: "123",
    });

    expect(result.success).toBe(false);
  });

  it("przyjmuje poprawne dane logowania", () => {
    const result = signInSchema.safeParse({
      email: "jan@kowalski.pl",
      password: "haslo123",
    });

    expect(result.success).toBe(true);
  });
});
