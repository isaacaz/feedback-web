import { useQuery } from "@tanstack/react-query";
import departmentService from "../services/department-service";

export const useDepartments = () =>
  useQuery({
    queryKey: ["departments"],
    queryFn: departmentService.getAll,
    staleTime: 1000 * 60 * 60,
  });

export const useDepartment = (id: string) =>
  useQuery({
    queryKey: ["departments", id],
    queryFn: () => departmentService.getById(id),
    staleTime: 1000 * 60 * 60,
  });
