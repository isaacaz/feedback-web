import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
//import { BarChart } from '@tremor/react';
import { groupRatingsByField } from "../../lib/group-ratings-by-deparment";
import type { Rating } from "../../data/schema";
import { scaleColors } from "../../data/scales";
import { useLevels } from "@/modules/levels/hooks/use-levels";
import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { chartColors } from "@/lib/chartUtils";
import { cn } from "@/lib/utils";
import TWColors from "tailwindcss/colors";
import { type Extensions, useGenerateImage } from "@/hooks/use-generate-image";
import { ExportChartSelect } from "@/modules/shared/components/export-chart-select";
import { useCallback, useRef } from "react";
import { useFullscreen } from "@reactuses/core";
import { EnterFullScreenIcon, ExitFullScreenIcon } from "@radix-ui/react-icons";
import { useAppConfigStore } from "@/store/use-app-config-store";
import SpinLoader from "@/modules/shared/components/spin-loader";

type Props = {
  ratings: Rating[];
  isLoading?: boolean;
};

export const RatingsGroupByDeparments: React.FC<Props> = ({
  ratings = [],
  isLoading,
}) => {
  const [downloadChart, { ref, isLoading: isLoadingExport }] =
    useGenerateImage<any>({
      title: "Rendimiento",
      onlySvg: true,
    });
  const handleDownload = useCallback(
    async (extension: Extensions) => {
      await downloadChart(extension);
    },
    [downloadChart]
  );

  const levelsQuery = useLevels();
  const levels = levelsQuery.data ?? [];

  const { selectedDepartment } = useAppConfigStore();

  const isDataByUser = Boolean(selectedDepartment?.id);

  const data = groupRatingsByField(ratings, (x) =>
    isDataByUser ? x.userName : x.departmentName
  );

  const categories = levels
    .map((level) => ({ name: level.name, scale: level.scale }))
    .toSorted((a, b) => a.scale - b.scale)
    .map((level) => level.name);

  const departments = data.map((x) => x.name);
  const maxLengthDepartment = Math.max(...departments.map((x) => x.length));

  const colors = scaleColors[levels.length];
  if (isLoading) return <SpinLoader className="h-[40rem]" />;

  return (
    <div className="relative">
      <ExportChartSelect
        onExport={handleDownload}
        isLoading={isLoadingExport}
      />

      <Card className="h-full" ref={ref}>
        <CardHeader>
          <CardTitle>
            Calificaciones por nivel y{" "}
            {isDataByUser ? "usuario" : "departamento"}
          </CardTitle>
          {isDataByUser ? (
            // Descripcion para usuarios
            <CardDescription>
              Representación de calificaciones realizadas hacia el personal del
              deparamtento [{selectedDepartment.name}].
            </CardDescription>
          ) : (
            // Descripcion para departamentos
            <CardDescription>
              Representación por departamentos de las calificaciones realizadas
              hacia el personal.
            </CardDescription>
          )}
        </CardHeader>

        <CardContent className="">
          <ResponsiveContainer width="100%" height={600} className={""}>
            <BarChart
              data={data}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 6 * Math.min(40, maxLengthDepartment),
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="name"
                angle={departments.length > 4 ? -45 : 0}
                textAnchor="end"
                className="z-50"
              />
              <YAxis />
              <Tooltip wrapperClassName="!bg-secondary !border-border" />
              <Legend verticalAlign="top" />
              {categories.map((category, index) => (
                <Bar
                  key={category}
                  dataKey={category}
                  //@ts-ignore
                  fill={TWColors[colors[index]][500]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};
