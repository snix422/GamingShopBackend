import type z from "zod";
import type {
  productSchema,
  productSizeSchema,
} from "../components/schemas/productSchema";

export type ProductType = z.infer<typeof productSchema>;

export type SizeArrayType = z.infer<typeof productSizeSchema>;
