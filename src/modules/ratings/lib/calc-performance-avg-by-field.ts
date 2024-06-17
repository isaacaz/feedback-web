import type { Rating } from "../data/schema";
import { calculatePercentage } from "./calc-percentaje";

/**
 * Calculates the average performance by a specified field in the given data array.
 *
 * @param data - The array of ratings data.
 * @param field - The field by which to calculate the average performance. Can be "departmentName" or "userName".
 * @param minScale - The minimum scale value.
 * @param maxScale - The maximum scale value.
 * @returns An object containing the average performance for each unique value in the specified field.
 */
const MIN = 1;
const MAX = 5;

export const calculatePerformanceAvgByField = (
  data: Rating[],
  field: "departmentName" | "userName",
  minScale?: number,
  maxScale?: number,
) => {
  const performanceByField: any = {};

  //const scales = data.map(x => x.scale);

  data.forEach((item) => {
    const key = item[field];
    // TODO: Add dinamic min and max scale

    //const percentage = calculatePercentage(item.scale, minScale ? minScale : Math.min(...scales), maxScale ? maxScale : Math.max(...scales));
    const percentage = calculatePercentage(item.scale, MIN, MAX);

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
      // @ts-ignore
      value: Number((value as number).toFixed(0)),
    }),
  );

  return formattedData;
};
