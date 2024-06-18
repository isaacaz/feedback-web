import { useMemo } from "react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { calculatePerformanceAvgByField } from "../../lib/calc-performance-avg-by-field";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Rating } from "../../data/schema";
import { type Extensions, useGenerateImage } from '@/hooks/use-generate-image';
import { ExportChartSelect } from '@/modules/shared/components/export-chart-select';
import { useCallback } from 'react';

type RatingDepartmentSummaryProps = {
  ratings: Rating[]
};

export const RatingRadarDepartmentSummary: React.FC<RatingDepartmentSummaryProps> = (
  {
    ratings
  },
) => {
  const [downloadChart, { ref, isLoading }] = useGenerateImage<any>({
    title: "Rendimiento",
    onlySvg: true
  });
  const handleDownload = useCallback(async (extension: Extensions) => {
    await downloadChart(extension);
  }, [downloadChart]);

  const data2 = useMemo(() => {
    return calculatePerformanceAvgByField(ratings, 'departmentName').map(data => ({ fullMark: 100, ...data }));
  }, [ratings]);

  return (
    <>
      <Card className="relative">
        <ExportChartSelect onExport={handleDownload} isLoading={isLoading} />
        <CardHeader>
          <CardTitle>Índice de Satisfacción</CardTitle>
          <CardDescription>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Alias eos odit rerum accusamus  </CardDescription>
        </CardHeader>

        <CardContent ref={ref}>
          <ResponsiveContainer width="100%" height={400}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data2} >
              <Tooltip wrapperClassName='!bg-secondary !border-border' />
              <PolarGrid />
              <PolarAngleAxis dataKey="name" />
              <PolarRadiusAxis domain={[0, 100]} />
              <Radar name="Índ. Satisf." dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>

      </Card>

    </>
  );
};
