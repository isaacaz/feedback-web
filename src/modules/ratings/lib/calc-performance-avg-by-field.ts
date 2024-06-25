import type { Rating } from "../data/schema";
import levelWeights from "./level-weights";

/**
 * Calculates the average performance by a specified field in the given data.
 * @param newData - The array of ratings data.
 * @param field - The field by which to calculate the average performance. Can be "departmentName" or "userName".
 * @returns An array of objects containing the name of the field and its corresponding average performance value.
 * @throws Error if no levelsWeights are found.
 */

export const calculatePerformanceAvgByField = (
  data: Rating[],
  field: "departmentName" | "userName",
) => {
  const performanceByField: any = {};

  if (Object.keys(levelWeights).length === 0)
    throw new Error("No levels found");

  const newData = data.filter((rating) => rating.levelName in levelWeights);

  newData.forEach((item) => {
    const key = item[field];

    const percentage = levelWeights[item.levelName] || 0;

    if (!performanceByField[key]) {
      performanceByField[key] = { totalPercentage: 0, count: 0 };
    }

    performanceByField[key].totalPercentage += percentage;
    performanceByField[key].count += 1;
  });

  const averagePerformanceByField: any = {};

  for (const key in performanceByField) {
    averagePerformanceByField[key] =
      performanceByField[key].totalPercentage / performanceByField[key].count;
  }

  const formattedData = Object.entries(averagePerformanceByField).map(
    ([key, value]) => ({
      name: key,
      value: Number((value as number).toFixed(0)),
    }),
  );

  return formattedData;
};
