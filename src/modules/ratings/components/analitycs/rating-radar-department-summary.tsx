import { useMemo, useState } from "react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { dummyRatings } from "../../data/dummy";
import { endOfMonth, startOfMonth } from "date-fns";
import type { RangeDate } from "../../types";
import { calculatePerformanceAvgByField } from "../../lib/calc-performance-avg-by-field";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

type RatingDepartmentSummaryProps = {
  range: RangeDate
};


const data = [
  {
    subject: 'Math',
    A: 120,
    B: 110,
    fullMark: 150,
  },
  {
    subject: 'Chinese',
    A: 98,
    B: 130,
    fullMark: 150,
  },
  {
    subject: 'English',
    A: 86,
    B: 130,
    fullMark: 150,
  },
  {
    subject: 'Geography',
    A: 99,
    B: 100,
    fullMark: 150,
  },
  {
    subject: 'Physics',
    A: 85,
    B: 90,
    fullMark: 150,
  },
  {
    subject: 'History',
    A: 65,
    B: 85,
    fullMark: 150,
  },
];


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
  console.log("🚀 ~ filterData ~ filterData:", filterData)


  const data2 = useMemo(() => {
    return calculatePerformanceAvgByField(filterData, 'departmentName').map(data => ({ fullMark: 100, ...data }));
  }, [filterData]);
  console.log("🚀 ~ data2 ~ data2:", data2)


  return (
    <>
      <Card>
        <CardHeader>
          <h3 className="text-lg font-medium text-tremor-content-strong dark:text-dark-tremor-content-strong">
            Department Performance
          </h3>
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
