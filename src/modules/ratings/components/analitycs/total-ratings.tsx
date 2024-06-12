import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress";
import {
  CategoryBar,
  DeltaBar,
  MarkerBar,
  ProgressBar,
} from '@tremor/react';
import { Rating } from "../../data/schema";
import { cn } from "@/lib/utils";
import { groupRatingsByDepartment } from "../../lib/group-ratings-by-deparment";
import { scaleColors } from "../../data/scales";

type Props = {
  ratings: Rating[]
}



const TotalRatings: React.FC<Props> = ({ ratings = [] }) => {

  const sortedRatingsByScale = ratings.toSorted((a, b) => a.scale - b.scale);
  const scales = sortedRatingsByScale.map((rating) => rating.scale);

  const scalesCount = scales.length > 0 ? scales.reduce((acc, scale) => {
    acc[scale] = acc[scale] ? acc[scale] + 1 : 1;
    return acc;
  }, {} as { [key: number]: number }) : {}

  const scalesKeys = Object.keys(scalesCount).map((key) => parseInt(key));


  const colors = scaleColors[scales.length] || scaleColors[5];


  return (
    <Card>
      <CardHeader className="">
        <span className="text-muted-foreground text-lg">Total Calificaciones</span>

        <span className="font-bold text-3xl">{ratings.length}</span>

        <span className="text-muted-foreground pt-5">Distribucion</span>

        <CategoryBar
          values={Object.values(scalesCount)}
          colors={colors as any}
          showLabels={false}
        />

      </CardHeader>

      <CardContent>




        <div className="grid grid-cols-2 gap-4 ">
          {scalesKeys.map((scale, index) =>
            <div
              key={`${scale}-${index}`}
              className={cn([
                "w-full rounded-tremor-default border border-tremor-border bg-tremor-background p-2 text-tremor-default shadow-tremor-dropdown",
                (index === scalesKeys.length - 1 && scalesKeys.length % 2 !== 0) && "col-span-2"
              ])}>
              <div className="flex flex-1 space-x-2.5">
                <div
                  className={`flex w-1.5 flex-col bg-${colors[index]}-500 rounded`}
                />
                <div className="w-full">
                  <div className="flex items-center justify-between space-x-8">
                    <p className="whitespace-nowrap text-right text-tremor-content">
                      {ratings.find((rating) => rating.scale === scale)?.levelName}
                    </p>
                    <p className="whitespace-nowrap text-right font-medium text-tremor-content-emphasis">
                      {Object.values(scalesCount)[index] as any}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}



        </div>
      </CardContent>

    </Card>
  )
}
export default TotalRatings