import {
  type UndefinedInitialDataOptions,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import departmentService from "../services/department-service";
import type { Department } from "../data/schema";
import type { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";

type Config = Omit<
  UndefinedInitialDataOptions<Department[]>,
  "queryKey" | "queryFn"
>;

export const useDepartments = (
  params?: FirebaseParamsQuery<Department>,
  config?: Config,
) => {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ["departments", params],
    queryFn: async () => {
      const data = await departmentService.getAll(params);

      data.forEach((departement) => {
        queryClient.setQueryData(["departments", departement.id], departement);
      });

      return data;
    },
    staleTime: 1000 * 60 * 60,
    ...config,
  });
};

export const useDepartment = (id: string) =>
  useQuery({
    queryKey: ["departments", id],
    queryFn: () => departmentService.getById(id),
    staleTime: 1000 * 60 * 60,
  });
