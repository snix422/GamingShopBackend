import type { AxiosResponse } from "axios";
import type { ProductType } from "../types/Product";
import { productsArraySchema } from "../components/schemas/productSchema";
import { api } from "../lib/axiosClient";

export const getAllProducts = async (sortBy?: string): Promise<ProductType[]> => {
  const res: AxiosResponse<ProductType[]> = await api.get("/products", {
    params: sortBy ? { sortBy } : undefined,
  });
  const parsed = productsArraySchema.safeParse(res);
  if (!parsed.success) {
    console.error(JSON.stringify(parsed.error.issues, null, 2));
    throw new Error("Invalid data structure from API");
  }
  return parsed.data;
};
