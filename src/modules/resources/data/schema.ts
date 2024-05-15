import z from "zod";

export const resourceSchema = z.object({
  id: z.string(),
  name: z.string(),
  url: z.string(),
  mimeType: z.string(),
  state: z.boolean(),
});

export type Resource = z.infer<typeof resourceSchema>;
