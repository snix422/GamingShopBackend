import type { ProductType } from "../types/Product";
import { getProductMaxPrice, getProductMinPrice } from "./getProductPrice";

export const selectPriceRange = (singleProduct: ProductType | []) => {
  if (!Array.isArray(singleProduct)) {
    if (singleProduct.sizes.length === 0) {
      return "Brak dostępnych cen";
    }

    const minPrice = getProductMinPrice(singleProduct);
    const maxPrice = getProductMaxPrice(singleProduct);

    if (minPrice === maxPrice) {
      return `${minPrice.toFixed(2)} zł`;
    }

    return `${minPrice.toFixed(2)} - ${maxPrice.toFixed(2)} zł`;
  }

  return "Koszulka niedostępna";
};
