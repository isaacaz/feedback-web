import { useAppConfigStore } from "@/store/use-app-config-store";
import type { Rating } from "../data/schema";
import levelWeights from "./level-weights";

type Config = {
  extraFields?: string[];
  fillEmptyValues?: boolean;
  includeSatisfaction?: boolean;
  includeName?: boolean;
};

/**
 * Groups ratings by a specified field and calculates satisfaction based on the ratings.
 * @param newData - The array of ratings to be grouped.
 * @param groupByFn - The function used to group the ratings.
 * @param config - The configuration options for grouping and calculating satisfaction.
 * @returns An array of objects representing the grouped ratings with calculated satisfaction.
 *
 */

export const groupRatingsByField = (
  data: Rating[],
  groupByFn: (rating: Rating) => string,
  config: Config = {},
) => {
  if (Object.keys(levelWeights).length === 0)
    throw new Error("No levels found");

  const newData = data.filter((rating) => rating.levelName in levelWeights);

  const { includeName = true, includeSatisfaction = true } = config;

  const { extraFields = [], fillEmptyValues = false } = config;

  const groupedData = Object.groupBy(newData, groupByFn);

  const allLevels = useAppConfigStore
    .getState()
    .levels.map((level) => level.name);

  const resultArray = Object.entries(groupedData).map(
    ([group, ratings = []]) => {
      const groupedRatings = Object.groupBy(
        ratings ?? [],
        (rating) => rating.levelName,
      );

      const ratingCounts = Object.fromEntries(
        Object.entries(groupedRatings).map(([rating, items = []]) => [
          rating,
          items.length,
        ]),
      );

      const extraData: any = {};

      if (extraFields.length > 0) {
        Object.entries(groupedRatings).forEach(([rating, items = []]) => {
          extraFields.forEach((field) => {
            //@ts-ignore
            extraData[field] = items[0][field];
          });
        });
      }

      if (fillEmptyValues) {
        allLevels.forEach((level) => {
          if (!(level in ratingCounts)) {
            ratingCounts[level] = 0;
          }
        });
      }

      let weightedSum = 0;
      let totalVotes = 0;

      ratings.forEach((rating) => {
        const weightedPercentage = levelWeights[rating.levelName] || 0;
        weightedSum += weightedPercentage;
        totalVotes += 1;
      });

      const satisfaction =
        totalVotes === 0 ? 0 : Number((weightedSum / totalVotes).toFixed(2));

      let obj: any = { ...ratingCounts };

      if (includeSatisfaction) obj = { ...obj, satisfaction };
      if (includeName) obj = { ...obj, name: group };
      if (extraFields.length > 0)
        obj = { ...obj, ...Object.fromEntries(Object.entries(extraData)) };

      return obj;
      // console.log(ratingCounts);
      /*  return {
        name: group,
        ...Object.fromEntries(Object.entries(extraData)),
        ...ratingCounts,
        satisfaction: Number(satisfaction.toFixed(2)),
      }; */
    },
  );
  return resultArray;
};
