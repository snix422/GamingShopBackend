import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { ProductType } from "../types/Product";
import { getAllProducts } from "../api/getAllProducts";

const useProducts = () => {
  const { isLoading, error, data }: UseQueryResult<ProductType[]> = useQuery({
    queryKey: ["products-query-key"],
    queryFn: getAllProducts,
  });

  return {
    isLoading,
    error,
    products: data || [],
  };
};

export default useProducts;
