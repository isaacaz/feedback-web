import { useQuery } from "@tanstack/react-query";
import userService from "../services/user-service";
import type { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";
import type { User } from "../data/schema";

export const useUsers = (params?: FirebaseParamsQuery<User>) =>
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
