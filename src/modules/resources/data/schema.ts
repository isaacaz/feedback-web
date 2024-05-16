import z from "zod";

export const resourceSchema = z.object({
  id: z.string(),
  name: z.string(),
  url: z.string(),
  mimeType: z.string(),
  ref: z.string(),
  state: z.boolean().default(true),
});

export type Resource = z.infer<typeof resourceSchema>;
export type ResourceWithoutId = Omit<Resource, "id">;
