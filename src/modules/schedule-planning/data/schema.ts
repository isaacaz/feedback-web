import z from "zod";
import { levelSchema } from "@/modules/levels/data/schema";
import { deviceSchema } from "@/modules/devices/data/schema";
import { userSchema } from "@/modules/users/data/schema";

export const userScheduleSchema = z.object({
  idUser: z.string(), // ID del usuario que atenderá en el horario especificado
  startTime: z.date(), // Hora de inicio del turno en formato "HH:mm"
  endTime: z.date(), // Hora de fin del turno en formato "HH:mm"

  user: userSchema.optional(), // Información del usuario que atenderá en el horario especificado
});

export const schedulePlanningSchema = z.object({
  id: z.string(), // ID de la planificación
  idDepartment: z.string(), // ID del departamento que está planificando

  schedules: z.array(userScheduleSchema).default([]), // Array de horarios de atención para usuarios
  startDate: z.date(), // Fecha de inicio de la planificación
  endDate: z.date(), // Fecha de fin de la planificación
  date: z.date().default(new Date()), // Fecha de creación de la planificación
  state: z.boolean().default(true), // Estado de la planificación
});

export type SchedulePlanning = z.infer<typeof schedulePlanningSchema>;
export type SchedulePlanningWithoutId = Omit<SchedulePlanning, "id">;
