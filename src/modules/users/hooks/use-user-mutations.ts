import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { User, UserWithoutId } from "../data/schema";
import userService from "../services/user-service";
import { getError } from "@/modules/shared/lib/get-error";

export const useUserCreate = () => {
  const client = useQueryClient();

  const userCreateMutation = useMutation({
    mutationFn: (data: UserWithoutId) =>
      toast.promise(userService.create(data), {
        loading: "Creando usuario...",
        error: (e) => getError(e).msg,
        success: "usuario creada exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["users"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return userCreateMutation;
};

export const useUserUpdate = () => {
  const client = useQueryClient();

  const userUpdateMutation = useMutation({
    mutationFn: (data: Partial<User>) =>
      toast.promise(userService.update(data), {
        loading: "Actualizando usuario...",
        error: (e) => getError(e).msg,
        success: "Usuario actualizado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["users"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return userUpdateMutation;
};

export const useUserDelete = () => {
  const client = useQueryClient();

  const userDeleteMutation = useMutation({
    mutationFn: (id: string) =>
      toast.promise(userService.remove(id), {
        loading: "Eliminando usuario...",
        error: (e) => getError(e).msg,
        success: "Usuario eliminado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["users"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return userDeleteMutation;
};

export const useUserUpdateMultiple = () => {
  const client = useQueryClient();

  const userUpdateMutation = useMutation({
    mutationFn: (data: Partial<User>[]) => {
      const promisesUpdate = data.map((user) => userService.update(user));

      return toast.promise(Promise.all(promisesUpdate), {
        loading: "Actualizando usuarios...",
        error: (e) => getError(e).msg,
        success: "Usuarios actualizado exitosamente",
      });
    },
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["users"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return userUpdateMutation;
};

export const useUserDeleteMultiple = () => {
  const client = useQueryClient();

  const userDeleteMutation = useMutation({
    mutationFn: (ids: string[]) => {
      console.log("🚀 ~ useUserDeleteMultiple ~ ids:", ids);
      const promisesDelete = ids.map((id) => userService.remove(id));

      return toast.promise(Promise.all(promisesDelete), {
        loading: "Eliminando usuarios...",
        error: (e) => getError(e).msg,
        success: "Usuarios eliminado exitosamente",
      });
    },
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["users"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return userDeleteMutation;
};
