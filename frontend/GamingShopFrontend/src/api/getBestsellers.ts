import type { AxiosResponse } from "axios";
import type { ProductType } from "../types/Product";
import { api } from "../lib/axiosClient";
import { productsArraySchema } from "../components/schemas/productSchema";

export const getBestsellers = async (): Promise<ProductType[]> => {
  const res: AxiosResponse<ProductType[]> = await api.get(
    "/products/bestsellers",
  );
  const parsed = productsArraySchema.safeParse(res);
  if (!parsed.success) {
    console.error(JSON.stringify(parsed.error.issues, null, 2));
    throw new Error("Invalid data structure from API");
  }
  return parsed.data;
};
