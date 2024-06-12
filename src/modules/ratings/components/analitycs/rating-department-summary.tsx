import { useMemo, useState } from "react";
import { PieChart, Pie, Sector, Cell, ResponsiveContainer } from "recharts";
import { dummyRatings } from "../../data/dummy";
import { endOfMonth, startOfMonth } from "date-fns";
import type { RangeDate } from "../../types";
import { Rating } from '../../data/schema';
import { calculatePerformanceAvgByField } from "../../lib/calc-performance-avg-by-field";
import { DonutChart, List, ListItem } from '@tremor/react';
import { cn } from "@/lib/utils";

type RatingDepartmentSummaryProps = {
  range: RangeDate
};

const data = [
  {
    name: 'Travel',
    amount: 6730,
    share: '32.1%',
    color: 'bg-cyan-500',
  },
  {
    name: 'IT & equipment',
    amount: 4120,
    share: '19.6%',
    color: 'bg-blue-500',
  },
  {
    name: 'Training & development',
    amount: 3920,
    share: '18.6%',
    color: 'bg-indigo-500',
  },
  {
    name: 'Office supplies',
    amount: 3210,
    share: '15.3%',
    color: 'bg-violet-500',
  },
  {
    name: 'Communication',
    amount: 3010,
    share: '14.3%',
    color: 'bg-fuchsia-500',
  },
];

type CustomTooltipTypeDonut = {
  payload: any;
  active: boolean | undefined;
  label: any;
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


  const data2 = useMemo(() => {
    return calculatePerformanceAvgByField(filterData, 'departmentName');
  }, [filterData]);


  const percentajeFormatter = (number: number) => {
    return `${number.toFixed(0)}%`
  };

  const customTooltip = (props: CustomTooltipTypeDonut) => {
    const { payload, active } = props;
    if (!active || !payload) return null;
    const categoryPayload = payload?.[0];
    if (!categoryPayload) return null;
    return (
      <div className="rounded-tremor-default border border-tremor-border bg-tremor-background p-2 text-tremor-default shadow-tremor-dropdown">
        <div className="flex flex-1 space-x-2.5">
          <div
            className={`flex w-1.5 flex-col bg-${categoryPayload?.color}-500 rounded`}
          />
          <div className="w-full">
            <div className="flex items-center justify-between space-x-8">
              <p className="whitespace-nowrap text-right text-tremor-content">
                {categoryPayload.name}
              </p>
              <p className="whitespace-nowrap text-right font-medium text-tremor-content-emphasis">
                {percentajeFormatter(categoryPayload.value)}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const maxElement = data2.reduce((max, current) => (max.value > current.value) ? max : current);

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
        >{`Puntuacion ${percentajeFormatter(value)}`}</text>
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
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"] as const;
  return (
    <>
      {/*  <DonutChart
        className="mt-8"
        data={data2}
        category="value"
        index="name"
        valueFormatter={percentajeFormatter}
        colors={['cyan', 'blue', 'indigo', 'violet', 'pink']}
        //@ts-ignore
        label={<>
          <span>{maxElement.name}</span>
          <span>{percentajeFormatter(maxElement.value)}</span>
        </>}
        customTooltip={customTooltip}
      /> */}

      <ResponsiveContainer height={300} width={"100%"} className="mx-auto">

        <PieChart
        //className="[&>svg]:bg-red-400 flex items-center justify-center"

        //onMouseEnter={this.onPieEnter}
        >
          <Pie
            activeIndex={activeIndex}
            activeShape={renderActiveShape}
            onMouseEnter={onPieEnter}
            data={data2}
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

      <p className="mt-8 flex items-center justify-between text-tremor-label text-tremor-content dark:text-dark-tremor-content">
        <span>Departamentos</span>
        <span>Calificacion</span>
      </p>

      <List className="mt-2">
        {data2.map((item) => (
          <ListItem key={item.name} className="space-x-6">
            <div className="flex items-center space-x-2.5 truncate">
              <span
                className={cn(
                  "bg-red-400",
                  'h-2.5 w-2.5 shrink-0 rounded-sm',
                )}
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

    </>
  );
};
export default RatingDepartmentSummary;
