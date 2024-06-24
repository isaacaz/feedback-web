import { z } from "zod";
import { departmentSchema } from "@/modules/departments/data/schema";
import { userSchema } from "@/modules/users/data/schema";

export const deviceSchema = z.object({
  id: z.string(),
  idDepartment: z.string(),
  idUser: z.string(), //  Id del usuario al que se califican el formulario de satisfacción del cliente
  name: z.string(), // Nombre del punto del dispositivo
  deviceId: z.string(), // ID único del dispositivo solicitado
  deviceName: z.string(), // Nombre del dispositivo solicitado
  date: z.date(), // Fecha de solicitud
  status: z.enum(["Pendiente", "Activo", "Inactivo", "Eliminado"]),
  department: departmentSchema.optional(),
  user: userSchema.optional(),

  isOnline: z.boolean().default(false),
});

export type Device = z.infer<typeof deviceSchema>;
export type DeviceWithoutId = Omit<Device, "id">;
