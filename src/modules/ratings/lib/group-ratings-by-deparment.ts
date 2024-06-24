import { useAppConfigStore } from "@/store/use-app-config-store";
import { Rating } from "../data/schema";
import { calculatePercentage } from "./calc-percentaje";
import { sortLevelsByScale } from "./sort-levels-by-scale";
import levelWeights from "./level-weights";

type Config = {
  field: "departmentName" | "userName" | "levelName" | "date";
  extraFields?: string[];
  fillEmptyValues?: boolean;
};

// TODO: ADD DINAMIC MIN AND MAX
const MIN = 1;
const MAX = 5;

/**
 * Groups ratings by a specified field and calculates various statistics.
 * @deprecated Use groupRatingsByField instead.
 * @param data - The array of ratings to be grouped.
 * @param config - The configuration object specifying the grouping field and other options.
 * @returns An array of objects representing the grouped ratings with calculated statistics.
 */
export const groupRatingsByFieldOld = (data: Rating[], config: Config) => {
  const { field, extraFields = [], fillEmptyValues = false } = config;

  const groupedData = Object.groupBy(data, (rating) =>
    field === "date" ? rating[field].toLocaleDateString() : rating[field],
  );

  const allLevels = new Set<string>();
  fillEmptyValues && data.forEach((rating) => allLevels.add(rating.levelName));

  const resultArray = Object.entries(groupedData).map(
    ([department, ratings = []]) => {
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
        Object.entries(groupedRatings).map(([rating, items = []]) => {
          extraFields.forEach((field) => {
            //@ts-ignore
            extraData[field] = items[0][field];
          });
        });
      }

      fillEmptyValues &&
        allLevels.forEach((level) => {
          if (!(level in ratingCounts)) {
            ratingCounts[level] = 0;
          }
        });

      let weightedSum = 0;
      let totalVotes = 0;

      ratings.forEach((rating) => {
        const percentage = calculatePercentage(rating.scale, MIN, MAX);
        weightedSum += percentage;
        totalVotes += 1;
      });

      const satisfaction = totalVotes === 0 ? 0 : weightedSum / totalVotes;

      return {
        name: department,
        ...Object.fromEntries(Object.entries(extraData)),
        ...ratingCounts,
        satisfaction,
      };
    },
  );

  return resultArray;
};

type Config2 = {
  extraFields?: string[];
  fillEmptyValues?: boolean;
  includeSatisfaction?: boolean;
  includeName?: boolean;
};

/**
 * Groups ratings by a specified field and calculates satisfaction based on the ratings.
 * @param data - The array of ratings to be grouped.
 * @param groupByFn - The function used to group the ratings.
 * @param config - The configuration options for grouping and calculating satisfaction.
 * @returns An array of objects representing the grouped ratings with calculated satisfaction.
 * 
 * @example
 * 
 * const data = [
    * {
        "idDevice": "H6OOciTAMGwnqrGXhsEK",
        "levelName": "Muy satisfecho",
        "departmentName": "Marketing",
        "idUser": "oCoIBoYAiNDmRFh1AgBS",
        "idLevel": "8GVN08Mp28ItrGznI3Zg",
        "date": "2024-05-12T11:04:10.622Z",
        "userName": "Isac",
        "scale": 5,
        "id": "nAOo24hbFhexItaask57"
      },
      {
        "levelName": "Satisfecho",
        "idLevel": "b9gtiLmrsEB5LxXpzBK8",
        "idDevice": "7rR890GYpa53ehbh1gjD",
        "departmentName": "Caja",
        "scale": 4,
        "idUser": "clPTfBaUzYHNtg4wLk4y",
        "date": "2024-05-19T12:11:49.944Z",
        "userName": "Dante CAJA",
        "id": "8f66TXeGPUFDYCbab6lr"
      }
 * ]
 */

export const groupRatingsByField = (
  data: Rating[],
  groupByFn: (rating: Rating) => string,
  config: Config2 = {},
) => {
  if (Object.keys(levelWeights).length === 0)
    throw new Error("No levels found");

  // TODO: FILTER ACTIVE LEVEL NAMES
  //const data = dataxd.filter((rating) => rating.levelName in levelWeights);
  // const data = dataxd.filter((rating) => rating.levelName !== "Neutral");

  const { includeName = true, includeSatisfaction = true } = config;

  const { extraFields = [], fillEmptyValues = false } = config;

  const groupedData = Object.groupBy(data, groupByFn);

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

/**
 * Groups ratings by department and calculates the count of ratings for each department and rating name level.
 *
 * @deprecated Use groupRatingsByField instead.
 * @param data - An array of Rating objects.
 * @returns An array of objects containing the department name and the count of ratings for each rating name level.
 */

export const groupRatingsByDepartment = (data: Rating[]) => {
  const groupedDepartments = Object.groupBy(
    data,
    (rating) => rating.departmentName,
  );

  const allLevels = new Set<string>();
  data.forEach((rating) => allLevels.add(rating.levelName));

  const resultArray = Object.entries(groupedDepartments).map(
    ([department, ratings]) => {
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

      /* allLevels.forEach(level => {
      if (!(level in ratingCounts)) {
        ratingCounts[level] = 0;
      }
    }); */

      return {
        name: department,
        ...ratingCounts,
      };
    },
  );

  return resultArray;
};
