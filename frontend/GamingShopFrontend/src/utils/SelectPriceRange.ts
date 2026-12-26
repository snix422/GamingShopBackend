import type { ProductType } from "../types/Product";

export const selectPriceRange = (singleProduct: ProductType | []) => {
  if (!Array.isArray(singleProduct)) {
    const prices = singleProduct.size.map((s) => s.price);
    if (prices.length === 0) {
      return "Brak dostępnych cen";
    }
    const priceRange = `${Math.min(...prices)} - ${Math.max(...prices)} zł`;
    return priceRange;
  } else {
    return "Koszulka niedostępna";
  }
};
