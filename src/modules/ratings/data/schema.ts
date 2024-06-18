import z from "zod";
import { levelSchema } from "@/modules/levels/data/schema";
import { deviceSchema } from "@/modules/devices/data/schema";

export const ratingSchema = z.object({
  id: z.string(),
  idLevel: z.string(), // ID del nivel que está siendo calificado
  idDevice: z.string(), // ID del dispositivo en que se está calificando
  idUser: z.string(), // ID del usuario al que se le está calificando
  idDepartment: z.string(), // ID del departamento al que pertenece el usuario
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

export const formCompareDepartmentsSchema = z.object({
  items: z
    .array(
      z.object({
        color: z.string(),
        name: z.string(),
      }),
    )
    .refine((value) => value.some((item) => item), {
      message: "Debes seleccionar al menos 1.",
    }),
});

export type FormCompareDepartments = z.infer<
  typeof formCompareDepartmentsSchema
>;

export const formCompareUsersSchema = z.object({
  items: z
    .array(
      z.object({
        color: z.string(),
        name: z.string(),
      }),
    )
    .refine((value) => value.some((item) => item), {
      message: "Debes seleccionar al menos 1.",
    }),
});

export type FormCompareUsers = z.infer<typeof formCompareUsersSchema>;

export type Rating = z.infer<typeof ratingSchema>;
export type RatingWithoutId = Omit<Rating, "id">;
