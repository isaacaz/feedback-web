import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CategoryBar } from "@tremor/react";
import type { Rating } from "../../data/schema";
import { cn } from "@/lib/utils";
import { scaleColors } from "../../data/scales";
import { type Extensions, useGenerateImage } from "@/hooks/use-generate-image";
import { ExportChartSelect } from "@/modules/shared/components/export-chart-select";
import { useCallback } from "react";
import BaseCard from "@/modules/shared/components/base-card";
import { Loader2 } from "lucide-react";
import SpinLoader from "@/modules/shared/components/spin-loader";
import { useAppConfigStore } from "@/store/use-app-config-store";
import { sortLevelsByScale } from "../../lib/sort-levels-by-scale";

type Props = {
  ratings: Rating[];
  isLoading?: boolean;
};

const TotalRatings: React.FC<Props> = ({ ratings = [], isLoading }) => {
  const [downloadChart, { ref, isLoading: isLoadingExport }] =
    useGenerateImage<any>({
      title: "Total de calififcaciones",
    });

  const handleDownload = useCallback(
    async (extension: Extensions) => {
      await downloadChart(extension);
    },
    [downloadChart]
  );

  const { levels } = useAppConfigStore();
  const sortedLevels = sortLevelsByScale(levels);
  const levelNames = sortedLevels.map((level) => level.name);

  // Initialize scalesCount with all level names set to 0
  const scalesCount = levelNames.reduce((acc, levelName) => {
    acc[levelName] = 0;
    return acc;
  }, {} as { [key: string]: number });

  // Filter and count actual votes
  const validRatings = ratings.filter((rating) =>
    levelNames.includes(rating.levelName)
  );

  // Count the votes for each level
  validRatings.forEach((rating) => {
    scalesCount[rating.levelName]++;
  });

  const colors = scaleColors[levels.length] || scaleColors[5];

  if (isLoading) return <SpinLoader />;

  console.log("levels", levels);
  console.log(
    "Valid ratings:",
    validRatings.map((r) => r.levelName)
  );
  console.log("Recounting of votes in x category:", scalesCount);

  return (
    <div className="relative">
      <ExportChartSelect
        onExport={handleDownload}
        isLoading={isLoadingExport}
      />
      <Card ref={ref} className="h-full">
        <CardHeader className="">
          <span className="text-muted-foreground text-lg">
            Calificaciones Totales
          </span>

          <span className="font-bold text-3xl">
            {Object.values(validRatings).length}
          </span>

          <span className="text-muted-foreground pt-5">Distribución</span>

          <CategoryBar
            values={Object.values(scalesCount)}
            colors={colors as any}
            showLabels={false}
          />
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-2 gap-4 ">
            {sortedLevels.map((level, index) => (
              <div
                key={`${level}-${index}`}
                className={cn([
                  "w-full border  rounded-md bg-background p-2 text-tremor-default shadow-tremor-dropdown",
                  index === sortedLevels.length - 1 &&
                    sortedLevels.length % 2 !== 0 &&
                    "col-span-2",
                ])}
              >
                <div className="flex flex-1 space-x-2.5">
                  <div
                    className={`flex w-1.5 flex-col bg-${colors[index]}-500 rounded`}
                  />
                  <div className="w-full">
                    <div className="flex items-center justify-between space-x-8">
                      <p className="whitespace-nowrap text-right text-muted-foreground">
                        {level.name}
                      </p>
                      <p className="whitespace-nowrap text-right font-medium">
                        {scalesCount[level.name as any]}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
export default TotalRatings;
