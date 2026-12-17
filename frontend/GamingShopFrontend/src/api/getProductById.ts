import type { AxiosResponse } from "axios";
import type { ProductType } from "../types/Product";
import { api } from "../lib/axiosClient";
import { productSchema } from "../components/schemas/productSchema";

export const getProductById = async (id: string): Promise<ProductType> => {
  const res: AxiosResponse<ProductType> = await api.get(`/products/${id}`);
  const parsed = productSchema.safeParse(res);
  if (!parsed.success) {
    console.error(parsed.error.issues);
    throw new Error("Invalid data structure from API");
  }
  return parsed.data;
};
