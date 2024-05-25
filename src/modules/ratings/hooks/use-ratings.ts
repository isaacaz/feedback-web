/* import { useQuery } from "@tanstack/react-query";
import levelService from "../services/rating-service";

export const useLevels = () =>
  useQuery({
    queryKey: ["levels"],
    queryFn: levelService.getAll,
    staleTime: 1000 * 60 * 60,
  });

export const useLevel = (id: string) =>
  useQuery({
    queryKey: ["levels", id],
    queryFn: () => levelService.getById(id),
    staleTime: 1000 * 60 * 60,
  });
 */
