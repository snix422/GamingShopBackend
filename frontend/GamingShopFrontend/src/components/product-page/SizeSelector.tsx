import type { SizeArrayType } from "../../types/Product";
import React from "react";

interface SizeSelectorProps {
  sizes?: SizeArrayType[];
  selectedSize: SizeArrayType | null;
  onSizeSelect: (size: SizeArrayType) => void;
  errorSize: string | null;
  priceRange: string;
  price: number;
}

const SizeSelector: React.FC<SizeSelectorProps> = ({
  sizes,
  onSizeSelect,
  errorSize,
  selectedSize,
  priceRange,
  price,
}) => {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-semibold text-gray-900 sm:text-base">
        Wybierz rozmiar koszulki:
      </h3>
      <div className="flex flex-wrap gap-2">
        {sizes?.map((s) => {
          const isSelected = selectedSize?.size === s.size;
          const isUnavailable = s.quantity <= 0;

          return (
            <button
              key={s.size}
              type="button"
              disabled={isUnavailable}
              onClick={() => onSizeSelect(s)}
              className={`inline-flex h-11 min-w-11 items-center justify-center rounded-xl border px-4 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-gray-200 disabled:bg-gray-100 disabled:text-gray-400 ${
                isSelected
                  ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
                  : "border-gray-300 bg-white text-gray-700 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
              }`}
            >
              {s.size}
            </button>
          );
        })}
      </div>
      <p className="text-xl font-semibold text-gray-900">
        {selectedSize
          ? `${price.toFixed(2)} zł`
          : `Przedział cenowy: ${priceRange}`}
      </p>
      {selectedSize && (
        <p className="text-sm text-gray-600">
          {selectedSize.quantity > 0
            ? `Dostępne: ${selectedSize.quantity} szt.`
            : "Ten rozmiar jest chwilowo niedostępny."}
        </p>
      )}
      {errorSize && (
        <p
          className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
          role="alert"
        >
          {errorSize}
        </p>
      )}
    </div>
  );
};

export default SizeSelector;
