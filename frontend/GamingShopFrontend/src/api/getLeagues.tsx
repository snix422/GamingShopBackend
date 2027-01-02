import { leaguesArraySchema } from "../components/schemas/leagueSchema";
import { api } from "../lib/axiosClient";
import type { LeagueType } from "../types/League";

export const getLeagues = async (): Promise<LeagueType[]> => {
  const res = await api.get("/league/leagues");
  const parsed = leaguesArraySchema.safeParse(res);
  if (!parsed.success) {
    console.error(JSON.stringify(parsed.error.issues, null, 2));
    throw new Error("Invalid data structure from API");
  }
  return parsed.data;
};
