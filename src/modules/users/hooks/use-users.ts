import { useQuery } from "@tanstack/react-query";
import userService, { type GetAllParams } from "../services/user-service";

export const useUsers = (params?: GetAllParams) =>
  useQuery({
    queryKey: ["users", params],
    queryFn: () => userService.getAll(params),
    staleTime: 1000 * 60 * 60,
  });

export const useUser = (id: string) =>
  useQuery({
    queryKey: ["users", id],
    queryFn: () => userService.getById(id),
    staleTime: 1000 * 60 * 60,
  });

export const useUsersByRole = (idRol: string) =>
  useQuery({
    queryKey: ["users", "roles", idRol],
    queryFn: () => userService.getUsersByRole(idRol),
    staleTime: 1000 * 60 * 60,
  });
