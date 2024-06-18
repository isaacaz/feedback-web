import { UndefinedInitialDataOptions, useQuery } from "@tanstack/react-query";
import ratingService from "../services/rating-service";
import type { Rating } from "../data/schema";
import type { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";

type Config = Omit<
  UndefinedInitialDataOptions<Rating[]>,
  "queryKey" | "queryFn"
>;

export const useRatings = (
  params?: FirebaseParamsQuery<Rating>,
  config?: Config,
) =>
  useQuery({
    queryKey: ["ratings", params],
    queryFn: () => ratingService.getAll(params),
    staleTime: 1000 * 60 * 60,
    ...config,
  });

export const useRating = (id: string) =>
  useQuery({
    queryKey: ["ratings", id],
    queryFn: () => ratingService.getById(id),
    staleTime: 1000 * 60 * 60,
  });
