type ProductCardPlaceholderProps = {
  lines?: number;
  height?: number;
};

const ProductPagePlaceholder: React.FC<ProductCardPlaceholderProps> = ({
  lines,
  height,
}) => {
  return (
    <div
      data-testid="product-page-placeholder"
      className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-10 lg:px-8"
    >
      <div className="aspect-[4/5] animate-pulse rounded-2xl bg-emerald-50" />
      <div className="flex flex-col gap-4 rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm sm:p-6">
        <div className="h-6 w-28 animate-pulse rounded-full bg-emerald-50" />
        <div className="h-8 w-4/5 animate-pulse rounded-xl bg-gray-100" />
        <div className="h-20 w-full animate-pulse rounded-xl bg-gray-100" />
        <div className="flex gap-2">
          <div className="h-11 w-11 animate-pulse rounded-xl bg-gray-100" />
          <div className="h-11 w-11 animate-pulse rounded-xl bg-gray-100" />
          <div className="h-11 w-11 animate-pulse rounded-xl bg-gray-100" />
          <div className="h-11 w-11 animate-pulse rounded-xl bg-gray-100" />
        </div>
        <div className="h-12 w-full animate-pulse rounded-xl bg-emerald-100" />
      </div>
    </div>
  );
};

export default ProductPagePlaceholder;
