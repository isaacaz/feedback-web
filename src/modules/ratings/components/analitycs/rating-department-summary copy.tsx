import { useMemo, useState } from "react";
import { PieChart, Pie, Sector, Cell, ResponsiveContainer } from "recharts";
import { dummyRatings } from "../../data/dummy";
import { endOfMonth, startOfMonth } from "date-fns";
import type { RangeDate } from "../../types";
import { Rating } from '../../data/schema';
import { calculatePerformanceAvgByField } from "../../lib/calc-performance-avg-by-field";


type RatingDepartmentSummaryProps = {
  range: RangeDate
};

const RatingDepartmentSummary: React.FC<RatingDepartmentSummaryProps> = (
  props,
) => {
  const { start = startOfMonth(new Date()), end = endOfMonth(new Date()) } =
    props.range;

  const [activeIndex, setActiveIndex] = useState(0);

  const filterData = dummyRatings.filter((rating) => {
    const ratingDate = rating.date;
    return ratingDate >= start && ratingDate <= end;
  });

  console.log("🚀 ~ data ~ data:", filterData.map(x => ({ deparmente: x.departmentName, x: x.scale })).sort((a, b) => {
    const departmentComparison = a.deparmente.localeCompare(b.deparmente);
    if (departmentComparison !== 0) {
      return departmentComparison;
    }
    // Si los nombres de los departamentos son iguales, ordenar por escala
    return a.x - b.x;
  }));

  const data = useMemo(() => {
    return calculatePerformanceAvgByField(filterData, 'departmentName');
  }, [filterData]);

  /*  const data = [
    { name: "Group A", value: 400 },
    { name: "Group B", value: 300 },
    { name: "Group C", value: 300 },
    { name: "Group D", value: 200 },
  ]; */
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"] as const;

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
      <g className="z-[999999]">
        <text x={cx} y={cy} dy={8} textAnchor="middle" fill={fill}>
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
          fill="#333"
        >{`Calificaciones ${value}`}</text>
        {/*      <text
          x={ex + (cos >= 0 ? 1 : -1) * 12}
          y={ey}
          dy={18}
          textAnchor={textAnchor}
          fill="#999"
        >
          {`(Rate ${(percent * 100).toFixed(2)}%)`}
        </text> */}
      </g>
    );
  };

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };

  return (
    <ResponsiveContainer height={300} width={"100%"} className="mx-auto">
      <PieChart
      //className="[&>svg]:bg-red-400 flex items-center justify-center"

      //onMouseEnter={this.onPieEnter}
      >
        <Pie
          activeIndex={activeIndex}
          activeShape={renderActiveShape}
          onMouseEnter={onPieEnter}
          data={data}
          /*          cx={120}
          cy={200} */
          innerRadius={60}
          outerRadius={80}
          fill="#8884d8"
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell
              key={`cell-${entry.name}`}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
};
export default RatingDepartmentSummary;
