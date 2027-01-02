import z from "zod";

export const leagueSchema = z.object({
    id: z.string(),
    name: z.string(),
    country: z.string(),
    imageUrl: z.string(),
});

export const leaguesArraySchema = z.array(leagueSchema);

