import { z } from "zod";

export const reviewSchema = z.object({
  id: z.string(),
  content: z.string(),
  authorName: z.string(),
  productName: z.string(),
  publicationDate: z.string(),
});

export const reviewSchemaArray = z.array(reviewSchema);
