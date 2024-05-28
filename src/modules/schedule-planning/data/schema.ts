import z from "zod";
import { levelSchema } from "@/modules/levels/data/schema";
import { deviceSchema } from "@/modules/devices/data/schema";

export const ratingSchema = z.object({
  id: z.string(),
  idLevel: z.string(), // ID del nivel que está siendo calificado
  idDevice: z.string(), // ID del dispositivo en que se está calificando
  idUser: z.string(), // ID del usuario al que se le está calificando
  date: z.date(), // Fecha de cuando se hizo la calificación
  comments: z.string().optional().nullable(), // Comentarios adicionales

  level: levelSchema.optional(),
  device: deviceSchema.optional(),

  userName: z.string(), // Nombre del usuario que hizo la calificación
  departmentName: z.string(), // Departamento del usuario que hizo la calificación
  levelName: z.string(), // Nombre del nivel que está siendo calificado
  scale: z.number(), // Escala de la calificación

  //TODO: Agregar el esquema de usuario
  // user: userSchema.optional(),
});

export type Rating = z.infer<typeof ratingSchema>;
export type RatingWithoutId = Omit<Rating, "id">;
