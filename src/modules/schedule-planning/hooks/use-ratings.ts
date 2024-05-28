import { useQuery } from "@tanstack/react-query";
import ratingService from "../services/rating-service";

export const useRatings = () =>
  useQuery({
    queryKey: ["ratings"],
    queryFn: ratingService.getAll,
    staleTime: 1000 * 60 * 60,
  });

export const useRating = (id: string) =>
  useQuery({
    queryKey: ["ratings", id],
    queryFn: () => ratingService.getById(id),
    staleTime: 1000 * 60 * 60,
  });

