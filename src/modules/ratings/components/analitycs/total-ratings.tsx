import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress";
import {
  CategoryBar,
  DeltaBar,
  MarkerBar,
  ProgressBar,
} from '@tremor/react';
import { Rating } from "../../data/schema";

type Props = {
  ratings: Rating[]
}

const TotalRatings: React.FC<Props> = ({ ratings = [] }) => {

  const sortedRatingsByScale = ratings.toSorted((a, b) => a.scale - b.scale);
  const scales = sortedRatingsByScale.map((rating) => rating.scale);

  return (
    <Card>
      <CardHeader className="">
        <span className="text-muted-foreground text-lg">Total Calificaciones</span>

        <span className="font-bold text-3xl">{ratings.length}</span>

        <span className="text-muted-foreground pt-5">Distribucion</span>

        <CategoryBar
          values={scales}
          colors={['red', 'violet', 'cyan', 'pink', 'green']}
          //markerValue={62}
          showLabels={false}
        />

      </CardHeader>

      <CardContent>
        <div className="flex flex-wrap gap-4 ">

          <div className="flex-[400px] w-full rounded-tremor-default border border-tremor-border bg-tremor-background p-2 text-tremor-default shadow-tremor-dropdown">
            <div className="flex flex-1 space-x-2.5">
              <div
                className={`flex w-1.5 flex-col bg-red-500 rounded`}
              />
              <div className="w-full">
                <div className="flex items-center justify-between space-x-8">
                  <p className="whitespace-nowrap text-right text-tremor-content">
                    Malo
                  </p>
                  <p className="whitespace-nowrap text-right font-medium text-tremor-content-emphasis">
                    12312
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-[400px] w-full rounded-tremor-default border border-tremor-border bg-tremor-background p-2 text-tremor-default shadow-tremor-dropdown">
            <div className="flex flex-1 space-x-2.5">
              <div
                className={`flex w-1.5 flex-col bg-red-500 rounded`}
              />
              <div className="w-full">
                <div className="flex items-center justify-between space-x-8">
                  <p className="whitespace-nowrap text-right text-tremor-content">
                    Masomenos
                  </p>
                  <p className="whitespace-nowrap text-right font-medium text-tremor-content-emphasis">
                    12312
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-[400px] w-full rounded-tremor-default border border-tremor-border bg-tremor-background p-2 text-tremor-default shadow-tremor-dropdown">
            <div className="flex flex-1 space-x-2.5">
              <div
                className={`flex w-1.5 flex-col bg-red-500 rounded`}
              />
              <div className="w-full">
                <div className="flex items-center justify-between space-x-8">
                  <p className="whitespace-nowrap text-right text-tremor-content">
                    Medio
                  </p>
                  <p className="whitespace-nowrap text-right font-medium text-tremor-content-emphasis">
                    12312
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-[400px] w-full rounded-tremor-default border border-tremor-border bg-tremor-background p-2 text-tremor-default shadow-tremor-dropdown">
            <div className="flex flex-1 space-x-2.5">
              <div
                className={`flex w-1.5 flex-col bg-red-500 rounded`}
              />
              <div className="w-full">
                <div className="flex items-center justify-between space-x-8">
                  <p className="whitespace-nowrap text-right text-tremor-content">
                    Bueno
                  </p>
                  <p className="whitespace-nowrap text-right font-medium text-tremor-content-emphasis">
                    12312
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-[400px] w-full rounded-tremor-default border border-tremor-border bg-tremor-background p-2 text-tremor-default shadow-tremor-dropdown">
            <div className="flex flex-1 space-x-2.5">
              <div
                className={`flex w-1.5 flex-col bg-red-500 rounded`}
              />
              <div className="w-full">
                <div className="flex items-center justify-between space-x-8">
                  <p className="whitespace-nowrap text-right text-tremor-content">
                    Excelente
                  </p>
                  <p className="whitespace-nowrap text-right font-medium text-tremor-content-emphasis">
                    12312
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>

    </Card>
  )
}
export default TotalRatings