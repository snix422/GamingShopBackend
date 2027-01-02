import type { Dispatch } from "@reduxjs/toolkit";
import { addToCart } from "../redux/slices/CartSlice";
import type { SizeArrayType, ProductType } from "../types/Product";

export const addProductToCart = (
  product: ProductType,
  selectedSize: SizeArrayType,
  dispatch: Dispatch,
) => {
  const newItemCart = {
    id: product.id,
    name: product.name,
    league: product.leagueName ?? "",
    isRecommended: false,
    image: product.imageUrl,
    description: product.description,
    slug: product.id,
    size: selectedSize.size,
    price: selectedSize.price,
    stock: selectedSize.quantity,
  };

  dispatch(addToCart(newItemCart));
};
