import type { ProductType } from "../types/Product";

export const getProductMinPrice = (product: ProductType) => {
  if (product.sizes.length === 0) {
    return 0;
  }

  return Math.min(...product.sizes.map((size) => size.price));
};

export const getProductMaxPrice = (product: ProductType) => {
  if (product.sizes.length === 0) {
    return 0;
  }

  return Math.max(...product.sizes.map((size) => size.price));
};
