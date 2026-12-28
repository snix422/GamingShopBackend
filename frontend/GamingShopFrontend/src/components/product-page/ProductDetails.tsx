import type { ProductType, SizeArrayType } from "../../types/Product";
import ProductPagePlaceholder from "../placeholders/ProductPagePlaceholder";
import AddToCartButton from "./AddToCartButton";
import CommentSection from "./CommentSection";
import ProductImage from "./ProductImage";
import ProductInfo from "./ProductInfo";
import SizeSelector from "./SizeSelector";
import React from "react";

interface ProductDetailsProps {
  product: ProductType | null;
  selectedSize: SizeArrayType | null;
  onSizeSelect: (size: SizeArrayType) => void;
  onAddToCart: () => void;
  errorSize: string | null;
  priceRange: string | null;
  selectedPrice: number | undefined;
  isLoading: boolean;
  error: any;
  slug: string | undefined;
}

const statusClassName =
  "mx-auto flex min-h-[50vh] w-full max-w-7xl items-center justify-center px-4 py-12 text-center sm:px-6 lg:px-8";

const ProductDetails: React.FC<ProductDetailsProps> = ({
  product,
  selectedSize,
  onSizeSelect,
  onAddToCart,
  errorSize,
  priceRange,
  selectedPrice,
  slug,
  isLoading,
  error,
}) => {
  if (isLoading) {
    return <ProductPagePlaceholder lines={5} height={100} />;
  }

  if (!slug) {
    return (
      <main className={statusClassName}>
        <h2 className="m-0! text-xl! font-semibold! text-gray-900! sm:text-2xl!">
          Nie udało się wczytać strony koszulki
        </h2>
      </main>
    );
  }

  if (!product) {
    return (
      <main className={statusClassName}>
        <h2 className="m-0! text-xl! font-semibold! text-gray-900! sm:text-2xl!">
          Nie znaleziono koszulki
        </h2>
      </main>
    );
  }

  if (error) {
    return (
      <main className={statusClassName}>
        <h2 className="m-0! text-xl! font-semibold! text-red-700! sm:text-2xl!">
          Nie udało się wczytać koszulki. Spróbuj ponownie później.
        </h2>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:gap-10 sm:px-6 sm:py-12 lg:px-8">
      <section className="grid items-start gap-6 lg:grid-cols-2 lg:gap-10">
        <ProductImage image={product.imageUrl} name={product?.name} />
        <div className="flex flex-col gap-6 rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm sm:p-6">
          <ProductInfo product={product} />
          <SizeSelector
            sizes={[
              { size: "S", price: product.price },
              { size: "M", price: product.price },
              { size: "L", price: product.price },
              { size: "XL", price: product.price },
            ]}
            selectedSize={selectedSize}
            onSizeSelect={onSizeSelect}
            errorSize={errorSize}
            priceRange={priceRange ?? "Brak widełek cenowych dla tej koszulki"}
            price={selectedPrice ?? 0}
          />
          <AddToCartButton onAddToCart={onAddToCart} />
        </div>
      </section>
      <CommentSection productId={product.id} />
    </main>
  );
};

export default ProductDetails;
