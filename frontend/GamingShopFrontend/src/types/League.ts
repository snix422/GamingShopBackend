import type z from "zod";
import type { leagueSchema } from "../components/schemas/leagueSchema";

export type LeagueType = z.infer<typeof leagueSchema>;
