import { reviewSchemaArray } from "../components/schemas/reviewSchema";
import { api } from "../lib/axiosClient";
import type { ReviewProduct } from "../types/ReviewProduct";

export const getReviewsByProduct = async (
  idProduct: string,
): Promise<ReviewProduct[]> => {
  const res = await api.get(`/reviews/${idProduct}`);
  const parsed = reviewSchemaArray.safeParse(res.data);
  if (!parsed.success) {
    throw new Error("Invalid data structure from API");
  }
  return parsed.data;
};
