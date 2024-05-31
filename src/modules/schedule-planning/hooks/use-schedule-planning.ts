import { useQuery } from "@tanstack/react-query";
import schedulePlanningService from "../services/schedule-planning-service";
import type { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";
import type { SchedulePlanningWithoutId } from "../data/schema";

export const useSchedulePlannings = (params?: FirebaseParamsQuery<SchedulePlanningWithoutId>) =>
  useQuery({
    queryKey: ["schedule-plannings", params],
    queryFn: () => schedulePlanningService.getAll(params),
    staleTime: 1000 * 60 * 60,
  });

export const useSchedulePlanning = (id: string) =>
  useQuery({
    queryKey: ["schedule-plannings", id],
    queryFn: () => schedulePlanningService.getById(id),
    staleTime: 1000 * 60 * 60,
  });

