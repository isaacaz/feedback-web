import {
  differenceInMonths,
  differenceInYears,
  eachDayOfInterval,
  eachMonthOfInterval,
  eachYearOfInterval,
} from "date-fns";
import type { DatesConfig } from "../data/dates-config";

type Config = {
  includeIntervals?: boolean;
};

export const getDatesConfig = (
  start: Date,
  end: Date,
  config?: Config,
): DatesConfig => {
  const monthsDifference = differenceInMonths(end, start);
  const yearsDifference = differenceInYears(end, start);

  if (yearsDifference > 1) {
    return {
      view: "year",
      dates: config?.includeIntervals
        ? eachYearOfInterval({
            start,
            end,
          })
        : [],
    };
  }

  if (monthsDifference > 0) {
    return {
      view: "month",
      dates: config?.includeIntervals
        ? eachMonthOfInterval({
            start,
            end,
          })
        : [],
    };
  }

  return {
    view: "day",
    dates: config?.includeIntervals
      ? eachDayOfInterval({
          start,
          end,
        })
      : [],
  };
};
