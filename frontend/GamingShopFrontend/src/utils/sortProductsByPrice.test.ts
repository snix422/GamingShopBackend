import { describe, expect, it } from "vitest";
import { sortProductsByPrice } from "./sortProductsByPrice";
import { productsFixture } from "../test/fixtures";
import { getProductMinPrice } from "./getProductPrice";

describe("sortProductsByPrice", () => {
  it("zostawia kolejność bez zmian, gdy nie wybrano sortowania", () => {
    expect(sortProductsByPrice(productsFixture, "").map((p) => p.id)).toEqual([
      "prod-dortmund",
      "prod-real",
      "prod-barca",
    ]);
  });

  it("sortuje rosnąco po najniższej cenie rozmiaru", () => {
    expect(
      sortProductsByPrice(productsFixture, "asc").map((p) => getProductMinPrice(p)),
    ).toEqual([329.99, 369.99, 379.99]);
  });

  it("sortuje malejąco po najniższej cenie rozmiaru", () => {
    expect(
      sortProductsByPrice(productsFixture, "desc").map((p) =>
        getProductMinPrice(p),
      ),
    ).toEqual([379.99, 369.99, 329.99]);
  });
});
