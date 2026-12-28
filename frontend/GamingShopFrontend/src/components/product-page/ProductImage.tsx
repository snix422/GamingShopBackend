import React from "react";

interface ProductImageProps {
  image: string;
  name: string;
}

const ProductImage: React.FC<ProductImageProps> = ({ image, name }) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-emerald-100 bg-emerald-50 shadow-sm">
      <img
        src={image}
        alt={name}
        className="aspect-[4/5] h-full w-full object-cover"
      />
    </div>
  );
};

export default ProductImage;
