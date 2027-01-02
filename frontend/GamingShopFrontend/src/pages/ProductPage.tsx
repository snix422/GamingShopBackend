import { useParams } from "react-router-dom";
import useProduct from "../hooks/useProduct";

import { useState } from "react";
import { useAppDispatch } from "../hooks/rtk";

import ProductDetails from "../components/product-page/ProductDetails";
import { selectPriceRange } from "../utils/SelectPriceRange";
import { selectSizePrice } from "../utils/SelectSizePrice";
import { addProductToCart } from "../utils/AddProduct";
import type { SizeArrayType } from "../types/Product";

const ProductPage = () => {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState<SizeArrayType | null>(null);
  const [errorSize, setErrorSize] = useState<string | null>(null);

  const { isLoading, error, product } = useProduct(id);
  const dispatch = useAppDispatch();

  const priceRangeProduct = product ? selectPriceRange(product) : null;
  const selectedPrice = product
    ? selectSizePrice(product, selectedSize)
    : undefined;

  const handleSizeSelect = (size: SizeArrayType) => {
    setErrorSize(null);
    setSelectedSize(size);
  };

  const handleAddToCart = () => {
    if (!product) {
      return;
    }

    if (!selectedSize) {
      setErrorSize("Wybierz rozmiar koszulki");
      return;
    }

    if (selectedSize.quantity <= 0) {
      setErrorSize("Ten rozmiar jest chwilowo niedostępny");
      return;
    }

    setErrorSize(null);
    addProductToCart(product, selectedSize, dispatch);
  };

  return (
    <ProductDetails
      product={product}
      selectedSize={selectedSize}
      errorSize={errorSize}
      onAddToCart={handleAddToCart}
      onSizeSelect={handleSizeSelect}
      priceRange={priceRangeProduct}
      selectedPrice={selectedPrice}
      isLoading={isLoading}
      error={error}
      slug={id}
    />
  );
};

export default ProductPage;
