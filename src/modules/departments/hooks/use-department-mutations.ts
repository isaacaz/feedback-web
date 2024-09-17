import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Department, DepartmentWithoutId } from "../data/schema";
import departmentService from "../services/department-service";
import { UpdateDocument } from "@/modules/shared/types/update-document";
import { getError } from "@/modules/shared/lib/get-error";

export const useDepartmentCreate = () => {
  const client = useQueryClient();

  const departmentCreateMutation = useMutation({
    mutationFn: (data: DepartmentWithoutId) =>
      toast.promise(departmentService.create(data), {
        loading: "Creando departamento...",
        error: (e) => getError(e).msg,
        success: "Departamento creada exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["departments"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return departmentCreateMutation
};

export const useDepartmentUpdate = () => {
  const client = useQueryClient();

  const departmentUpdateMutation = useMutation({
    mutationFn: (data: UpdateDocument<Department>) =>
      toast.promise(departmentService.update(data), {
        loading: "Actualizando departamento...",
        error: (e) => getError(e).msg,
        success: "Departamento actualizado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["departments"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return departmentUpdateMutation
};

export const useDepartmentDelete = () => {
  const client = useQueryClient();

  const departmentDeleteMutation = useMutation({
    mutationFn: (id: string) =>
      toast.promise(departmentService.remove(id), {
        loading: "Eliminando departamento..",
        error: (e) => getError(e).msg,
        success: "Departamento  eliminado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["departments"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return departmentDeleteMutation
};