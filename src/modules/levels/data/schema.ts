import { resourceSchema } from "@/modules/resources/data/schema";
import z from "zod";

export const levelSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().optional(),
  state: z.boolean().default(true),
  idResource: z.string(),
  resource: resourceSchema.optional().nullable(),
  scale: z.number().default(-1),
});

export type Level = z.infer<typeof levelSchema>;
export type LevelWithoutId = Omit<Level, "id">;
