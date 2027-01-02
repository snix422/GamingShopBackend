import { z } from "zod";

export const productSizeSchema = z.object({
  size: z.string(),
  price: z.number(),
  quantity: z.number(),
});

export const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  sizes: z.array(productSizeSchema),
  imageUrl: z.string().url(),
  description: z.string(),
  teamName: z.string(),
  leagueName: z.string().optional(),
});

export const productsArraySchema = z.array(productSchema);
export const productArraySchema = z.tuple([productSchema]);
