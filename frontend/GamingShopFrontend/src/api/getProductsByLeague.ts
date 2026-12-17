import type { AxiosResponse } from "axios";
import type { ProductType } from "../types/Product";
import { api } from "../lib/axiosClient";
import { productsArraySchema } from "../components/schemas/productSchema";

export const getProductsByLeague = async (
  league: string,
): Promise<ProductType[]> => {
  const res: AxiosResponse<ProductType[]> = await api.get("/products", {
    params: { league },
  });
  const parsed = productsArraySchema.safeParse(res.data);
  if (!parsed.success) {
    console.error(parsed.error);
    throw new Error("Invalid data structure from API");
  }
  return parsed.data;
};
