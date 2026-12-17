import type z from "zod";
import type { reviewSchema } from "../components/schemas/reviewSchema";

export type ReviewProduct = z.infer<typeof reviewSchema>;
