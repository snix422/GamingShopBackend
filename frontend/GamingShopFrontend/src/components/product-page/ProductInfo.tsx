import type { ProductType } from "../../types/Product";
import React from "react";

interface ProductInfoProps {
  product: ProductType;
}

const ProductInfo: React.FC<ProductInfoProps> = ({ product }) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-emerald-700">
          {product.teamName}
        </span>
        {product && (
          <span className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-medium text-white">
            Polecana koszulka
          </span>
        )}
      </div>
      <h1 className="m-0! text-2xl! font-semibold! tracking-tight! text-gray-900! sm:text-3xl!">
        {product.name}
      </h1>
      <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
        {product.description}
      </p>
    </div>
  );
};

export default ProductInfo;
