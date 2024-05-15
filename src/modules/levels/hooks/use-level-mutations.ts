import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Level, LevelWithoutId } from "../data/schema";
import levelService from "../services/level-service";

export const useLevelCreate = () => {
  const client = useQueryClient();

  const levelCreateMutation = useMutation({
    mutationFn: (data: LevelWithoutId) =>
      toast.promise(levelService.create(data), {
        loading: "Creando nivel...",
        error: "Error",
        success: "Nivel creada exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["levels"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return {
    levelCreateMutation,
  };
};

export const useLevelUpdate = () => {
  const client = useQueryClient();

  const levelUpdateMutation = useMutation({
    mutationFn: (data: Level) =>
      toast.promise(levelService.update(data), {
        loading: "Actualizando nivel...",
        error: "Error",
        success: "Nivel actualizado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["levels"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return {
    levelUpdateMutation,
  };
};

export const useLevelDelete = () => {
  const client = useQueryClient();

  const levelDeleteMutation = useMutation({
    mutationFn: (id: string) =>
      toast.promise(levelService.remove(id), {
        loading: "Eliminando nivel..",
        error: "Error xd",
        success: "Nivel  eliminado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["levels"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return {
    levelDeleteMutation,
  };
};
