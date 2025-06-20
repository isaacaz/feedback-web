import { Card, CardContent } from "@/components/ui/card";
import { ProgressCircle } from "@/components/ui/progress-circle";
import { cn } from "@/lib/utils";
import type { Rating } from "@/modules/ratings/data/schema";
import { groupRatingsByField } from "@/modules/ratings/lib/group-ratings-by-deparment";
import SpinLoader from "@/modules/shared/components/spin-loader";
import { useMemo } from "react";

type Props = {
  ratings: Rating[];
  isLoading?: boolean;
};

const MaxLevelVoted: React.FC<Props> = ({ ratings = [], isLoading }) => {
  const data = groupRatingsByField(ratings, (x) => "total");

  const maxLevelValue = useMemo(() => {
    if (data.length === 0) return {};
    const { satisfaction, ...rest } = data[0];
    const relevantKeys = Object.keys(data[0]).filter(
      (key) => key !== "satisfaction" && key !== "name"
    );

    const total = relevantKeys.reduce(
      (sum, key: any) => (sum + rest[key]) as number,
      0
    );

    //@ts-ignore
    const maxValue = Math.max(
      ...Object.values(rest).filter((x) => typeof x === "number")
    );
    const label = Object.keys(rest).find((key) => rest[key] === maxValue) ?? "";

    const percentage =
      Number((((rest[label] as number) / total) * 100).toFixed(0)) || 0;

    return {
      label,
      value: maxValue,
      percentage,
    };
  }, [data]);

  if (isLoading) return <SpinLoader />;

  return (
    <Card className="flex items-center min-h-44">
      <CardContent className="pt-6 w-full">
        <div className="flex items-center justify-between">
          <p className="text-tremor-default font-medium text-tremor-content dark:text-dark-tremor-content">
            Más Votado
          </p>

          <span
            className={cn(
              "bg-primary text-primary-foreground rounded-xl px-2 py-1 text-md"
            )}
          >
            {maxLevelValue?.percentage || 0}%
          </span>
        </div>

        <p className="font-semibold text-xl">{maxLevelValue?.label}</p>
      </CardContent>
    </Card>
  );
};
export default MaxLevelVoted;
