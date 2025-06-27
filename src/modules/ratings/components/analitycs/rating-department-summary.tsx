import { useMemo, useState } from "react";
import { PieChart, Pie, Sector, Cell, ResponsiveContainer } from "recharts";
import type { Rating } from "../../data/schema";
import { calculatePerformanceAvgByField } from "../../lib/calc-performance-avg-by-field";
import { List, ListItem } from "@tremor/react";
import { cn } from "@/lib/utils";
import { COLORS_HEX } from "../../data/colors";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { type Extensions, useGenerateImage } from "@/hooks/use-generate-image";
import { ExportChartSelect } from "@/modules/shared/components/export-chart-select";
import { useCallback } from "react";
import { useAppConfigStore } from "@/store/use-app-config-store";
import SpinLoader from "@/modules/shared/components/spin-loader";

type RatingDepartmentSummaryProps = {
  ratings: Rating[];
  isLoading?: boolean;
};

const RatingDepartmentSummary: React.FC<RatingDepartmentSummaryProps> = ({
  ratings = [],
  isLoading,
}) => {
  const [downloadChart, { ref, isLoading: isLoadingExport }] =
    useGenerateImage<any>({
      title: "Rendimiento",
    });

  const { selectedDepartment } = useAppConfigStore();

  const handleDownload = useCallback(
    async (extension: Extensions) => {
      await downloadChart(extension);
    },
    [downloadChart]
  );

  const [activeIndex, setActiveIndex] = useState(0);

  const isDataByUser = Boolean(selectedDepartment?.id);

  const data = useMemo(() => {
    return calculatePerformanceAvgByField(
      ratings,
      selectedDepartment?.id ? "userName" : "departmentName"
    ).map((x, index) => ({ ...x, color: COLORS_HEX[index] }));
  }, [ratings]);

  const percentajeFormatter = (number: number) => {
    return `${number.toFixed(0)}%`;
  };

  const renderActiveShape = (props: any) => {
    const RADIAN = Math.PI / 180;
    const {
      cx,
      cy,
      midAngle,
      innerRadius,
      outerRadius,
      startAngle,
      endAngle,
      fill,
      payload,
      percent,
      value,
    } = props;
    const sin = Math.sin(-RADIAN * midAngle);
    const cos = Math.cos(-RADIAN * midAngle);
    const sx = cx + (outerRadius + 10) * cos;
    const sy = cy + (outerRadius + 10) * sin;
    const mx = cx + (outerRadius + 30) * cos;
    const my = cy + (outerRadius + 30) * sin;
    const ex = mx + (cos >= 0 ? 1 : -1) * 22;
    const ey = my;
    const textAnchor = cos >= 0 ? "start" : "end";

    return (
      <g className="z-[999999] pointer-events-none">
        <text
          x={cx}
          // Texto Pastel
          y={cy + 120}
          dy={8}
          width={10}
          textAnchor="middle"
          fill={fill}
          className="max-w-4 t overflow-ellipsis"
        >
          {payload.name}
        </text>
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
        />
        <Sector
          cx={cx}
          cy={cy}
          startAngle={startAngle}
          endAngle={endAngle}
          innerRadius={outerRadius + 6}
          outerRadius={outerRadius + 10}
          fill={fill}
        />
        <path
          d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`}
          stroke={fill}
          fill="none"
        />
        <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" />
        <text
          x={ex + (cos >= 0 ? 1 : -1) * 12}
          y={ey}
          textAnchor={textAnchor}
          className="fill-muted-foreground"
        >{`Índ. de Satisf. ${percentajeFormatter(value)}`}</text>
        <text
          x={ex + (cos >= 0 ? 1 : -1) * 12}
          y={ey}
          dy={18}
          textAnchor={textAnchor}
          fill="#999"
        >
          {`(${(percent * 100).toFixed(2)}%)`}
        </text>
      </g>
    );
  };

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };

  if (isLoading) return <SpinLoader className="h-[35rem]" />;

  return (
    <>
      <Card className="relative">
        <ExportChartSelect
          onExport={handleDownload}
          isLoading={isLoadingExport}
        />

        <CardHeader>
          <CardTitle>Pastel de Satisfacción</CardTitle>
          <CardDescription>
            {isDataByUser ? (
              <>
                Distribución de votos totales e indice de satisfacción según los
                usuarios del departamento [{selectedDepartment.name}].
              </>
            ) : (
              <>
                Distribución de votos totales e indice de satisfacción según los
                departamentos calificados.
              </>
            )}
          </CardDescription>
        </CardHeader>

        <CardContent ref={ref}>
          <ResponsiveContainer height={300} width={"100%"} className="">
            <PieChart>
              <Pie
                activeIndex={activeIndex}
                activeShape={renderActiveShape}
                onMouseEnter={onPieEnter}
                data={data}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell
                    className="text-ou"
                    key={`cell-${entry.name}`}
                    fill={entry.color}
                    stroke="#ffffff"
                    strokeWidth={2}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <p className="mt-8 flex items-center justify-between text-tremor-label text-tremor-content dark:text-dark-tremor-content">
            <span>Departamentos</span>
            <span>Índ. Satisf.</span>
          </p>

          <ScrollArea>
            <List className="mt-2 h-52 pr-4">
              {data
                .toSorted((a, b) => b.value - a.value)
                .map((item, index) => (
                  <ListItem key={item.name} className="space-x-6">
                    <div className="flex items-center space-x-2.5 truncate">
                      <span
                        className={cn("h-2.5 w-2.5 shrink-0 rounded-sm")}
                        style={{
                          backgroundColor: item.color,
                        }}
                        aria-hidden={true}
                      />
                      <span className="truncate dark:text-dark-tremor-content-emphasis">
                        {item.name}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium tabular-nums text-tremor-content-strong dark:text-dark-tremor-content-strong">
                        {percentajeFormatter(item.value)}
                      </span>
                    </div>
                  </ListItem>
                ))}
            </List>
          </ScrollArea>
        </CardContent>
      </Card>
    </>
  );
};
export default RatingDepartmentSummary;
