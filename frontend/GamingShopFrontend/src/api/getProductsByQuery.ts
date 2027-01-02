import type { AxiosResponse } from "axios";
import type { ProductType } from "../types/Product";
import { api } from "../lib/axiosClient";
import { productsArraySchema } from "../components/schemas/productSchema";

export const getProductsByQuery = async (
  query: string,
  signal: AbortSignal,
): Promise<ProductType[]> => {
  const res: AxiosResponse<ProductType[]> = await api.get(`/products/search?name=${encodeURIComponent(query)}`, {
    signal,
  });
  const parsed = productsArraySchema.safeParse(res);
  if (!parsed.success) {
    throw new Error("Invalid data structure from API");
  }
 
  return parsed.data;
};
