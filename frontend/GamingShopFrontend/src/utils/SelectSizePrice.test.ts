import { describe, expect, it } from "vitest";
import { selectSizePrice } from "./SelectSizePrice";
import { productsFixture } from "../test/fixtures";

describe("selectSizePrice", () => {
  const product = productsFixture[1]!;

  it("zwraca undefined, gdy nie wybrano rozmiaru", () => {
    expect(selectSizePrice(product, null)).toBeUndefined();
  });

  it("zwraca cenę wybranego rozmiaru", () => {
    expect(
      selectSizePrice(product, { size: "L", price: 389.99, quantity: 5 }),
    ).toBe(389.99);
    expect(
      selectSizePrice(product, { size: "XL", price: 399.99, quantity: 0 }),
    ).toBe(399.99);
  });
});
