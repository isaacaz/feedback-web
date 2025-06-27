// 'use client';
import { cn } from "@/lib/utils";
import { SparkAreaChart } from "@tremor/react";
import { Rating } from "../../data/schema";
import { groupRatingsByField } from "../../lib/group-ratings-by-deparment";
import { useLevels } from "@/modules/levels/hooks/use-levels";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { usePageStore } from "@/store/use-page-store";
import { useCallback, useMemo } from "react";
import { getDatesConfig } from "../../lib/get-dates-config";
import { useAppConfigStore } from "@/store/use-app-config-store";
import {
  Area,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip as ChartTooltip,
  XAxis,
  ReferenceLine,
  Tooltip,
  YAxis,
} from "recharts";
import { type Extensions, useGenerateImage } from "@/hooks/use-generate-image";
import { ExportChartSelect } from "@/modules/shared/components/export-chart-select";
import SpinLoader from "@/modules/shared/components/spin-loader";

type Props = {
  ratings: Rating[];
  isLoading?: boolean;
};

export const LevelsSummary: React.FC<Props> = ({ ratings = [], isLoading }) => {
  const [downloadChart, { ref, isLoading: isLoadingExport }] =
    useGenerateImage<any>({
      title: "Rendimiento",
    });

  const { selectedRangeDates } = usePageStore();
  const { levels } = useAppConfigStore();
  const levelNames = levels.map((level) => level.name);

  const { selectedDepartment } = useAppConfigStore();

  const start = selectedRangeDates.start;
  const end = selectedRangeDates.end || selectedRangeDates.start;
  const datesConfig = useMemo(
    () => getDatesConfig(start, end, { includeIntervals: true }),
    [start, end]
  );
  const { view, dates } = datesConfig;

  const handleDownload = useCallback(
    async (extension: Extensions) => {
      await downloadChart(extension);
    },
    [downloadChart]
  );

  const groupDataByDates = Object.groupBy(ratings, (x) => {
    if (view === "year") return x.date.getFullYear().toString();
    if (view === "month")
      return x.date.toLocaleDateString("es-ES", {
        month: "long",
        year: "numeric",
      });
    return x.date.toLocaleDateString();
  });

  function sumarValoresPorClave(array: any[]) {
    const sums: any = {};

    array.forEach((item) => {
      for (const key in item) {
        if (sums[key] === undefined) {
          sums[key] = 0;
        }
        sums[key] += item[key];
      }
    });

    return sums;
  }

  const newData = dates.map((date) => {
    let nameDate = date.toLocaleDateString();
    if (view === "year") nameDate = date.getFullYear().toString();
    else if (view === "month")
      nameDate = date.toLocaleDateString("es-ES", {
        month: "long",
        year: "numeric",
      });

    const ratings = groupDataByDates[nameDate];

    let item: any = {};

    if (ratings) {
      const group = groupRatingsByField(ratings, (x) => x.levelName, {
        fillEmptyValues: true,
        includeName: false,
        includeSatisfaction: false,
      });

      item = sumarValoresPorClave(group);
    }

    return {
      name: nameDate,
      ...item,
    };
  });

  const isDataByUser = Boolean(selectedDepartment?.id);

  if (isLoading) return <SpinLoader />;

  return (
    <Card className="relative">
      <CardHeader>
        <ExportChartSelect
          onExport={handleDownload}
          isLoading={isLoadingExport}
        />

        <CardTitle>Rendimiento</CardTitle>

        <CardDescription>
          {isDataByUser ? (
            <>
              Seguimiento al número de votos realizado a través del tiempo según
              los niveles correspondientes hacia el departamento [
              {selectedDepartment.name}].
            </>
          ) : (
            <>
              Seguimiento global al número de votos realizado a través del
              tiempo según los niveles correspondientes.
            </>
          )}
        </CardDescription>
      </CardHeader>

      <CardContent ref={ref}>
        <ul className="mt-8 space-y-0">
          {levels.map((item) => (
            <li
              key={item.name}
              className="flex items-center justify-between space-x-6"
            >
              <div className="truncate">
                <p className="truncate text-tremor-default font-medium text-tremor-content-strong dark:text-dark-tremor-content-strong">
                  {item.name}
                </p>
              </div>
              <div className="flex-1">
                {/*  <SparkAreaChart
                    data={data}
                    index="date"
                    categories={[item.name]}
                    showGradient={true}
                    colors={
                      // item.changeType === 'positive' ? ['emerald'] : ['red']
                      ['red']
                    }
                    className="h-10 w-32 flex-none sm:w-44"
                  /> */}

                <ResponsiveContainer width={"100%"} height={80}>
                  <LineChart data={newData}>
                    <Tooltip wrapperClassName="!bg-secondary !border-border" />
                    <XAxis dataKey={"name"} hide />
                    {/*  */}
                    <YAxis domain={[0, 5]} hide />
                    {/*  <Area type="monotone" dataKey={item.name} stroke="#82ca9d" fill="#82ca9d" /> */}

                    <Line
                      connectNulls
                      type="monotone"
                      dataKey={item.name}
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                    />
                    {/* LINE REFERCENCE RECHARTS ON 0 */}
                    <ReferenceLine y={0} stroke="hsl(var(--border))" />
                  </LineChart>
                </ResponsiveContainer>
                {/*    <div className="w-14 text-right sm:w-16">
                  <p className="text-tremor-default font-medium text-tremor-content-strong dark:text-dark-tremor-content-strong">
                    {item.value}
                  </p>
                  <p
                    className={cn(
                      item.changeType === 'positive'
                        ? 'text-emerald-700 dark:text-emerald-500 '
                        : 'text-red-700 dark:text-red-500',
                      'text-tremor-label font-medium',
                    )}
                  >
                    {item.change}
                  </p>
                </div> */}
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};
