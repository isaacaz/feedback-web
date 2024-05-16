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

export const useLevelUpdateAllScales = () => {
  const queryClient = useQueryClient();

  const levelUpdateAllScalesMutation = useMutation({
    mutationFn: (data: Level[]) => {
      return toast.promise(levelService.updateAllScales(data), {
        loading: "Actualizando niveles...",
        error: "Error",
        success: "Nivel actualizado exitosamente",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["levels"],
      });
    },
    onMutate: async (data) => {
      await queryClient.cancelQueries({ queryKey: ["levels"] });
      const previousLevels = queryClient.getQueryData(["levels"]);
      queryClient.setQueryData(["levels"], data);
      return { previousLevels };
    },
    onError: (err, data, context) => {
      console.log("🚀 ~ useLevelUpdateAllScales ~ err:", err);

      queryClient.setQueryData(["levels"], context?.previousLevels);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["levels"] });
    },
  });

  return levelUpdateAllScalesMutation;
};
