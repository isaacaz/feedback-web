import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { RatingWithoutId } from "../data/schema";
import ratingService from "../services/rating-service";
import { toast } from "react-hot-toast";
import { Timestamp } from "firebase/firestore";



/* export const useRatingUpdate = () => {
  const client = useQueryClient();

  const ratingUpdateMutation = useMutation({
    mutationFn: (data: Rating) =>
      toast.promise(ratingService.update(data), {
        loading: "Actualizando calificacion...",
        error: "Error",
        success: "Nivel actualizado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["ratings"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return {
    ratingUpdateMutation,
  };
};

export const useRatingDelete = () => {
  const client = useQueryClient();

  const ratingDeleteMutation = useMutation({
    mutationFn: (id: string) =>
      toast.promise(ratingService.remove(id), {
        loading: "Eliminando calificacion..",
        error: "Error xd",
        success: "Nivel  eliminado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["ratings"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return {
    ratingDeleteMutation,
  };
}; */
