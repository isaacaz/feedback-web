import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { RatingWithoutId } from "../data/schema";
import ratingService from "../services/rating-service";
import { toast } from "@backpackapp-io/react-native-toast";
import { Timestamp } from "firebase/firestore";
import { useDeviceStore } from "~/store/use-device-store";

export const useRatingCreate = () => {
  const client = useQueryClient();

  const { device } = useDeviceStore();

  const ratingCreateMutation = useMutation({
    mutationFn: (
      data: Omit<
        RatingWithoutId,
        "date" | "idDevice" | "idUser" | "level" | "device"
      >,
    ) => {
      const newData: RatingWithoutId = {
        ...data,
        date: new Date(),
        idDevice: device.id,
        idUser: device.idUser,
      };

      return ratingService.create(newData)
    },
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

  return ratingCreateMutation;
};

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
