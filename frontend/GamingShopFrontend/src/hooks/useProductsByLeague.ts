import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { ProductType } from "../types/Product";
import { getProductsByLeague } from "../api/getProductsByLeague";

const useProductsByLeague = (league: string) => {
  const { isLoading, error, data }: UseQueryResult<ProductType[]> = useQuery({
    queryKey: ["productsbyleague-query-key", league],
    queryFn: () => getProductsByLeague(league),
  });

  return {
    isLoading,
    error,
    products: data || [],
  };
};

export default useProductsByLeague;
