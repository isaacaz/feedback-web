import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Resource, ResourceWithoutId } from "../data/schema";
import resourceService from "../services/resource-service";

export const useResourceCreate = () => {
  const client = useQueryClient();

  const resourceCreateMutation = useMutation({
    mutationFn: (data: ResourceWithoutId) =>
      toast.promise(resourceService.create(data), {
        loading: "Creando recurso...",
        error: "Error",
        success: "Recurso creada exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["resources"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return resourceCreateMutation;
};

/* export const useResourceUpdate = () => {
  const client = useQueryClient();

  const resourceUpdateMutation = useMutation({
    mutationFn: (data: Resource) =>
      toast.promise(resourceService.update(data), {
        loading: "Actualizando recurso...",
        error: "Error",
        success: "Recurso actualizado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["resources"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return {
    resourceUpdateMutation,
  };
};
 */
export const useResourceDelete = () => {
  const client = useQueryClient();

  const resourceDeleteMutation = useMutation({
    mutationFn: (id: string) =>
      toast.promise(resourceService.remove(id), {
        loading: "Eliminando recurso..",
        error: "Error xd",
        success: "Recurso  eliminado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["resources"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return resourceDeleteMutation;
};
