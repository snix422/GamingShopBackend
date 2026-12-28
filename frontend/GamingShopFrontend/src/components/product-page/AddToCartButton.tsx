import React from "react";

interface AddToCartButtonProps {
  onAddToCart: () => void;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({ onAddToCart }) => {
  return (
    <button
      type="button"
      className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-emerald-600 px-6 text-base font-medium text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 active:bg-emerald-700"
      onClick={onAddToCart}
    >
      Dodaj do koszyka
    </button>
  );
};

export default AddToCartButton;
