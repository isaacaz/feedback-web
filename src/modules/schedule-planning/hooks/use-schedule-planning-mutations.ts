import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { SchedulePlanning, SchedulePlanningWithoutId } from "../data/schema";
import schedulePlanningService from "../services/schedule-planning-service";

export const useSchedulePlanningCreate = () => {
  const client = useQueryClient();

  const schedulePlanningCreateMutation = useMutation({
    mutationFn: (data: SchedulePlanningWithoutId) =>
      toast.promise(schedulePlanningService.create(data), {
        loading: "Creando nivel...",
        error: "Error",
        success: "Nivel creada exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["schedule-plannings"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return schedulePlanningCreateMutation
};

export const useSchedulePlanningUpdate = () => {
  const client = useQueryClient();

  const schedulePlanningUpdateMutation = useMutation({
    mutationFn: (data: SchedulePlanning) =>
      toast.promise(schedulePlanningService.update(data), {
        loading: "Actualizando nivel...",
        error: "Error",
        success: "Nivel actualizado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["schedule-plannings"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return schedulePlanningUpdateMutation
};

export const useSchedulePlanningDelete = () => {
  const client = useQueryClient();

  const schedulePlanningDeleteMutation = useMutation({
    mutationFn: (id: string) =>
      toast.promise(schedulePlanningService.remove(id), {
        loading: "Eliminando nivel..",
        error: "Error xd",
        success: "Nivel  eliminado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["schedule-plannings"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return schedulePlanningDeleteMutation
};
