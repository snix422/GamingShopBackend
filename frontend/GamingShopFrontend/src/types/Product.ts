import type z from "zod";
import type { productSchema } from "../components/schemas/productSchema";

export type ProductType = z.infer<typeof productSchema>;

export type SizeArrayType = {
  size: string;
  price: number;
};
