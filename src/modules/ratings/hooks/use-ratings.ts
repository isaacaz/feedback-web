import { UndefinedInitialDataOptions, useQuery } from "@tanstack/react-query";
import ratingService from "../services/rating-service";
import type { Rating } from "../data/schema";
import type { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";
import { dummyRatings } from "../data/dummy";
import { sleep } from "@/lib/sleep";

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
    queryFn: async () => {
      console.log(1);
      //throw new Error("Not implemented");
      /*     await sleep(1000);
      const data = dummyRatings.filter((rating) => {
        const start =
          params?.where?.find((x) => x.field === "date" && x.operator === ">=")
            ?.value || new Date();
        const end =
          params?.where?.find((x) => x.field === "date" && x.operator === "<=")
            ?.value || new Date();
        const selectedDepartmentId =
          params?.where?.find((x) => x.field === "idDepartment")?.value || "";

        const ratingDate = rating.date;

        // TODO: CHECK RERENDERS

        if (!end) {
          return (
            ratingDate >= start &&
            (!selectedDepartmentId ||
              rating.idDepartment === selectedDepartmentId)
          );
        }

        return (
          ratingDate >= start &&
          ratingDate <= end &&
          (!selectedDepartmentId ||
            rating.idDepartment === selectedDepartmentId)
        );
      });

      return data; */

      return ratingService.getAll(params);
    },
    staleTime: 1000 * 60 * 60,
    throwOnError: true,
    ...config,
  });

export const useRating = (id: string) =>
  useQuery({
    queryKey: ["ratings", id],
    queryFn: () => ratingService.getById(id),
    staleTime: 1000 * 60 * 60,
  });
