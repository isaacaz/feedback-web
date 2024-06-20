import { Card, CardContent, CardHeader } from "@/components/ui/card"
import {
  CategoryBar,
} from '@tremor/react';
import type { Rating } from "../../data/schema";
import { cn } from "@/lib/utils";
import { scaleColors } from "../../data/scales";
import { type Extensions, useGenerateImage } from '@/hooks/use-generate-image';
import { ExportChartSelect } from '@/modules/shared/components/export-chart-select';
import { useCallback } from "react";
import BaseCard from "@/modules/shared/components/base-card";
import { Loader2 } from "lucide-react";
import SpinLoader from "@/modules/shared/components/spin-loader";

type Props = {
  ratings: Rating[]
  isLoading?: boolean
}

const TotalRatings: React.FC<Props> = ({ ratings = [], isLoading }) => {
  const [downloadChart, { ref, isLoading: isLoadingExport }] = useGenerateImage<any>({
    title: "Total de calififcaciones",
  });

  const handleDownload = useCallback(async (extension: Extensions) => {
    await downloadChart(extension);
  }, [downloadChart]);

  const sortedRatingsByScale = ratings.toSorted((a, b) => a.scale - b.scale);
  const scales = sortedRatingsByScale.map((rating) => rating.scale);

  const scalesCount = scales.length > 0 ? scales.reduce((acc, scale) => {
    acc[scale] = acc[scale] ? acc[scale] + 1 : 1;
    return acc;
  }, {} as { [key: number]: number }) : {}

  const scalesKeys = Object.keys(scalesCount).map((key) => Number.parseInt(key));

  const colors = scaleColors[scales.length] || scaleColors[5];

  if (isLoading) return <SpinLoader />

  return (
    <div className="relative">
      <ExportChartSelect onExport={handleDownload} isLoading={isLoadingExport} />
      <Card ref={ref} className="h-full">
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
                  "w-full border  rounded-md bg-background p-2 text-tremor-default shadow-tremor-dropdown",
                  (index === scalesKeys.length - 1 && scalesKeys.length % 2 !== 0) && "col-span-2"
                ])}>
                <div className="flex flex-1 space-x-2.5">
                  <div
                    className={`flex w-1.5 flex-col bg-${colors[index]}-500 rounded`}
                  />
                  <div className="w-full">
                    <div className="flex items-center justify-between space-x-8">
                      <p className="whitespace-nowrap text-right text-muted-foreground">
                        {ratings.find((rating) => rating.scale === scale)?.levelName}
                      </p>
                      <p className="whitespace-nowrap text-right font-medium">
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
    </div>
  )
}
export default TotalRatings