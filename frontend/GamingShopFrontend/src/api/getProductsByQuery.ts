import type { AxiosResponse } from "axios";
import type { ProductType } from "../types/Product";
import { api } from "../lib/axiosClient";
import { productsArraySchema } from "../components/schemas/productSchema";

export const getProductsByQuery = async (
  query: string,
  signal: AbortSignal,
): Promise<ProductType[]> => {
  const res: AxiosResponse<ProductType[]> = await api.get("/products", {
    signal,
  });
  const parsed = productsArraySchema.safeParse(res.data);
  if (!parsed.success) {
    throw new Error("Invalid data structure from API");
  }
  const filteredResults = res.data.filter((r: ProductType) =>
    r.name.toLowerCase().includes(query.toLowerCase()),
  );
  return filteredResults;
};
