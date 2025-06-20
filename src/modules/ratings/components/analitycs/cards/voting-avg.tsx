import { Card, CardContent } from "@/components/ui/card";
import { ProgressCircle } from "@/components/ui/progress-circle";
import type { Rating } from "@/modules/ratings/data/schema";
import { groupRatingsByField } from "@/modules/ratings/lib/group-ratings-by-deparment";
import SpinLoader from "@/modules/shared/components/spin-loader";
import { useMemo } from "react";

type Props = {
  ratings: Rating[];
  isLoading?: boolean;
};

const VotingAvg: React.FC<Props> = ({ ratings = [], isLoading }) => {
  const votingAvg = useMemo(() => {
    const grouped = groupRatingsByField(ratings, (x) =>
      x.date.toDateString()
    ).length;
    const avg = ratings.length / grouped;
    return avg;
  }, [ratings]);

  if (isLoading) return <SpinLoader />;

  return (
    <Card className="flex items-center min-h-44">
      <CardContent className="pt-6 w-full">
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground font-medium">
            Promedio de votaciones por día
          </p>

          <p className="text-3xl font-bold">{votingAvg.toFixed(0) || 0}</p>
        </div>
      </CardContent>
    </Card>
  );
};
export default VotingAvg;
