import { roleSchema } from "@/modules/roles/data/schema";
import { z } from "zod";

const departmentSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().optional(),
  location: z.string().optional(),
  head: z.string().optional(),
  idUserHead: z.string().optional(),
});

export const userSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  email: z.string(),
  position: z.string().optional(),
  idRol: z.string(),
  rol: roleSchema.optional().nullable(),
  provider: z.enum(["google.com", "microsoft.com"]).optional(),
  idDepartment: z.string(),
  department: departmentSchema.optional().nullable(),
  hasAccount: z.boolean().optional(),
  createAccount: z.boolean().optional(),
  sendEmail: z.boolean().optional(),
});

export type User = z.infer<typeof userSchema>;
export type UserWithoutId = Omit<User, "id">;
