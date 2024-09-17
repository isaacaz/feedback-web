import { userSchema } from "@/modules/users/data/schema";
import { z } from "zod";

export const departmentSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().optional(),
  location: z.string().optional(),
  head: z.string().optional(),
  idHead: z.string().optional(),
  //userHead: userSchema.optional(),
  status: z.enum(["Activo", "Inactivo", "Eliminado"]).optional(), //!REMOVE optional
});

export type Department = z.infer<typeof departmentSchema>;
export type DepartmentWithoutId = Omit<Department, "id">;
