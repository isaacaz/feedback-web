import { Rating } from "../data/schema";
import { calculatePercentage } from "./calc-percentaje";

/**
 * Groups ratings by department and calculates the count of ratings for each department and rating name level.
 * 
 * @param data - An array of Rating objects.
 * @returns An array of objects containing the department name and the count of ratings for each rating name level.
 */

type Config = {
  field: "departmentName" | "userName" | "levelName",
  extraFields?: string[]
  fillEmptyValues?: boolean
}

// TODO: ADD DINAMIC MIN AND MAX
const MIN = 1;
const MAX = 5;

export const groupRatingsByField = (data: Rating[], config: Config) => {
  const { field, extraFields = [], fillEmptyValues = false } = config

  const groupedDepartments = Object.groupBy(data, rating => rating[field]);

  const allLevels = new Set<string>();
  fillEmptyValues && data.forEach(rating => allLevels.add(rating.levelName));

  const resultArray = Object.entries(groupedDepartments).map(([department, ratings = []]) => {
    const groupedRatings = Object.groupBy(ratings ?? [], rating => rating.levelName);

    const ratingCounts = Object.fromEntries(
      Object.entries(groupedRatings).map(([rating, items = []]) => [rating, items.length])
    );

    const extraData: any = {}

    if (extraFields.length > 0) {
      Object.entries(groupedRatings).map(([rating, items = []]) => {
        extraFields.forEach(field => {
          //@ts-ignore
          extraData[field] = items[0][field]
        })
      });
    }

    fillEmptyValues && allLevels.forEach(level => {
      if (!(level in ratingCounts)) {
        ratingCounts[level] = 0;
      }
    });

    let weightedSum = 0;
    let totalVotes = 0;

    ratings.forEach(rating => {
      const percentage = calculatePercentage(rating.scale, MIN, MAX);
      weightedSum += percentage;
      totalVotes += 1;
    });

    const satisfaction = totalVotes === 0 ? 0 : (weightedSum / totalVotes);


    return {
      name: department,
      ...Object.fromEntries(Object.entries(extraData)),
      ...ratingCounts,
      satisfaction
    };
  });

  return resultArray;
}

export const groupRatingsByDepartment = (data: Rating[]) => {
  const groupedDepartments = Object.groupBy(data, rating => rating.departmentName);

  const allLevels = new Set<string>();
  data.forEach(rating => allLevels.add(rating.levelName));

  const resultArray = Object.entries(groupedDepartments).map(([department, ratings]) => {
    const groupedRatings = Object.groupBy(ratings ?? [], rating => rating.levelName);

    const ratingCounts = Object.fromEntries(
      Object.entries(groupedRatings).map(([rating, items = []]) => [rating, items.length])
    );

    /* allLevels.forEach(level => {
      if (!(level in ratingCounts)) {
        ratingCounts[level] = 0;
      }
    }); */

    return {
      name: department,
      ...ratingCounts
    };
  });

  return resultArray;
}
