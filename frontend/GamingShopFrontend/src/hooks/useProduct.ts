import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { ProductType } from "../types/Product";
import { getProductById } from "../api/getProductById";

const useProduct = (id: string | undefined) => {
  const { isLoading, error, data }: UseQueryResult<ProductType> = useQuery({
    queryKey: ["product-query-key", id],
    queryFn: () => getProductById(id!),
    enabled: !!id, // Only run the query if id is defined
  });

  if (!id) {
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
