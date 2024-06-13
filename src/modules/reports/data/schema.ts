import z from "zod";
import { levelSchema } from "@/modules/levels/data/schema";
import { deviceSchema } from "@/modules/devices/data/schema";


export const reportSchema = z.object({
  report: z.string().min(1),
  range: z.object({
    start: z.date(),
    end: z.date().optional(),
  }),
})



export type Report = z.infer<typeof reportSchema>;

