import type { ProductType } from "../types/Product";
import { getProductMinPrice } from "./getProductPrice";

export const sortProductsByPrice = (
  items: ProductType[],
  selectedPrice: string,
) => {
  const next = [...items];

  if (selectedPrice === "asc") {
    return next.sort((a, b) => getProductMinPrice(a) - getProductMinPrice(b));
  }

  if (selectedPrice === "desc") {
    return next.sort((a, b) => getProductMinPrice(b) - getProductMinPrice(a));
  }

  return next;
};
