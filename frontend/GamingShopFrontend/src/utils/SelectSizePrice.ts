import type { ProductType, SizeArrayType } from "../types/Product";

export const selectSizePrice = (
  product: ProductType,
  selectedSize: SizeArrayType | null,
) => {
  if (!selectedSize) {
    return undefined;
  }
  if (Array.isArray(product.size)) {
    const sizeEntry = product.size.find((s) => s.size === selectedSize.size);
    return sizeEntry?.price;
  }
  return selectedSize.price ?? product.price;
};
