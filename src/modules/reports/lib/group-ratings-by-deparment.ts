import { Rating } from "@/modules/ratings/data/schema";

/**
 * Groups ratings by department and calculates the count of ratings for each department and rating name level.
 * 
 * @param data - An array of Rating objects.
 * @returns An array of objects containing the department name and the count of ratings for each rating name level.
 */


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
