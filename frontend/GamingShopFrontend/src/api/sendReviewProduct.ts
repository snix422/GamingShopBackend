import type { ReviewProduct } from "../types/ReviewProduct";
import { reviewSchema } from "../components/schemas/reviewSchema";
import { api } from "../lib/axiosClient";

export const sendReviewProduct = async (
  review: ReviewProduct,
): Promise<void> => {
  const parsed = reviewSchema.safeParse(review);
  if (!parsed.success) {
    throw new Error("Nieprawidłowy dane opinii");
  }

  await api.post("/reviews", review);
};
