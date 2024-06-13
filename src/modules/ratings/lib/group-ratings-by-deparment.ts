import { Rating } from "../data/schema";

/**
 * Groups ratings by department and calculates the count of ratings for each department and rating name level.
 * 
 * @param data - An array of Rating objects.
 * @returns An array of objects containing the department name and the count of ratings for each rating name level.
 */

type Config = {
  field: "departmentName" | "userName",
  extraFields?: string[]
  fillEmptyValues?: boolean
}
export const groupRatingsByField = (data: Rating[], config: Config) => {
  const { field, extraFields = [], fillEmptyValues = false } = config

  const groupedDepartments = Object.groupBy(data, rating => rating[field]);

  const allLevels = new Set<string>();
  fillEmptyValues && data.forEach(rating => allLevels.add(rating.levelName));

  const resultArray = Object.entries(groupedDepartments).map(([department, ratings]) => {
    const groupedRatings = Object.groupBy(ratings ?? [], rating => rating.levelName);

    const ratingCounts = Object.fromEntries(
      Object.entries(groupedRatings).map(([rating, items = []]) => [rating, items.length])
    );

    let extraData = {}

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

    return {
      name: department,
      ...Object.fromEntries(Object.entries(extraData)),
      ...ratingCounts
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
