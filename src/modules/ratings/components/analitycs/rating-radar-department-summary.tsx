import { useMemo } from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { calculatePerformanceAvgByField } from "../../lib/calc-performance-avg-by-field";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Rating } from "../../data/schema";
import { type Extensions, useGenerateImage } from "@/hooks/use-generate-image";
import { ExportChartSelect } from "@/modules/shared/components/export-chart-select";
import { useCallback } from "react";
import { useAppConfigStore } from "@/store/use-app-config-store";
import SpinLoader from "@/modules/shared/components/spin-loader";

type RatingDepartmentSummaryProps = {
  ratings: Rating[];
  isLoading?: boolean;
};

export const RatingRadarDepartmentSummary: React.FC<
  RatingDepartmentSummaryProps
> = ({ ratings, isLoading }) => {
  const [downloadChart, { ref, isLoading: isLoadingExport }] =
    useGenerateImage<any>({
      title: "Rendimiento",
      onlySvg: true,
    });
  const { selectedDepartment } = useAppConfigStore();

  const isDataByUser = Boolean(selectedDepartment?.id);

  const handleDownload = useCallback(
    async (extension: Extensions) => {
      await downloadChart(extension);
    },
    [downloadChart]
  );

  const data2 = useMemo(() => {
    return calculatePerformanceAvgByField(
      ratings,
      selectedDepartment?.id ? "userName" : "departmentName"
    ).map((data) => ({ fullMark: 100, ...data }));
  }, [ratings]);

  if (isLoading) return <SpinLoader className="h-[35rem]" />;

  return (
    <>
      <Card className="relative">
        <ExportChartSelect
          onExport={handleDownload}
          isLoading={isLoadingExport}
        />
        <CardHeader>
          <CardTitle>Radár de Satisfacción</CardTitle>
          <CardDescription>
            {isDataByUser ? (
              <>
                Gráfico radar indcando la distribución de satisfacción hacia los
                usuarios del departamento [{selectedDepartment.name}],
                destacándose aquellos con puntuaciones más fuertes y más
                débiles.
              </>
            ) : (
              <>
                Gráfico radar indcando la distribución de satisfacción por
                departamentos, destacándose aquellos con puntuaciones más
                fuertes y más débiles.
              </>
            )}
          </CardDescription>
        </CardHeader>

        <CardContent ref={ref}>
          <ResponsiveContainer width="100%" height={400}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data2}>
              <Tooltip wrapperClassName="!bg-secondary !border-border" />
              <PolarGrid />
              <PolarAngleAxis dataKey="name" />
              <PolarRadiusAxis domain={[0, 100]} />
              <Radar
                name="Índ. Satisf."
                dataKey="value"
                stroke="#8884d8"
                fill="#8884d8"
                fillOpacity={0.6}
              />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </>
  );
};
