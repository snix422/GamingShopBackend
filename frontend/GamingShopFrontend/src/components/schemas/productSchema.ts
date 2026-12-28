import { z } from "zod";

/*const sizeSchema = z.object({
  size: z.string(),
  price: z.number(),
});*/

export const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  size: z.string(),
  imageUrl: z.string().url(),
  description: z.string(),
  teamName: z.string(),
  leagueName: z.string().optional(),
  price: z.number(),
});

export const productsArraySchema = z.array(productSchema);
export const productArraySchema = z.tuple([productSchema]);
