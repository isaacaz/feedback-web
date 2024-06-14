import { useMemo, useState } from "react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { dummyRatings } from "../../data/dummy";
import { endOfMonth, startOfMonth } from "date-fns";
import type { RangeDate } from "../../types";
import { calculatePerformanceAvgByField } from "../../lib/calc-performance-avg-by-field";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type RatingDepartmentSummaryProps = {
  range: RangeDate
};

const RatingRadarDepartmentSummary: React.FC<RatingDepartmentSummaryProps> = (
  props,
) => {
  const { start = startOfMonth(new Date()), end = endOfMonth(new Date()) } =
    props.range;

  const [activeIndex, setActiveIndex] = useState(0);

  const filterData = dummyRatings.filter((rating) => {
    const ratingDate = rating.date;
    return ratingDate >= start && ratingDate <= end;
  });

  const data2 = useMemo(() => {
    return calculatePerformanceAvgByField(filterData, 'departmentName').map(data => ({ fullMark: 100, ...data }));
  }, [filterData]);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Índice de Satisfacción</CardTitle>
          <CardDescription>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Alias eos odit rerum accusamus  </CardDescription>
        </CardHeader>

        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data2} >
              <Tooltip />
              <PolarGrid />
              <PolarAngleAxis dataKey="name" />
              <PolarRadiusAxis domain={[0, 100]} />
              <Radar name="Mike" dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>

      </Card>

    </>
  );
};
export default RatingRadarDepartmentSummary;
