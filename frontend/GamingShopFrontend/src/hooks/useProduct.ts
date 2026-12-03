import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { ProductType } from "../types/Product";
import { getProductById } from "../api/getProductById";

const useProduct = (slug: string | undefined) => {
  const { isLoading, error, data }: UseQueryResult<ProductType> = useQuery({
    queryKey: ["product-query-key", slug],
    queryFn: () => getProductById(slug!),
  });

  if (!slug) {
    return {
      isLoading: false,
      error: "Nie znaleziono produktu",
      product: null,
    };
  }

  return {
    isLoading,
    error,
    product: data ?? null,
  };
};

export default useProduct;
