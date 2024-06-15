// 'use client';
import { cn } from '@/lib/utils';
import { SparkAreaChart } from '@tremor/react';
import { Rating } from '../../data/schema';
import { groupRatingsByField } from '../../lib/group-ratings-by-deparment';
import { useLevels } from '@/modules/levels/hooks/use-levels';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { usePageStore } from '@/store/use-page-store';
import { useMemo } from 'react';
import { getDatesConfig } from '../../lib/get-dates-config';
import { useAppConfigStore } from '@/store/use-app-config-store';
import { Area, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

type Props = {
  ratings: Rating[]
}

export const LevelsSummary: React.FC<Props> = ({ ratings }) => {
  const { selectedRangeDates } = usePageStore()
  const { levels } = useAppConfigStore()
  const levelNames = levels.map(level => level.name);

  const start = selectedRangeDates.start;
  const end = selectedRangeDates.end || selectedRangeDates.start;
  const datesConfig = useMemo(() => getDatesConfig(start, end, { includeIntervals: true }), [start, end])
  const { view, dates } = datesConfig;

  const groupDataByDates = Object.groupBy(ratings, (x) => {
    if (view === "year") return x.date.getFullYear().toString();
    if (view === "month") return x.date.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
    return x.date.toLocaleDateString();
  }
  );

  function sumarValoresPorClave(array: any[]) {
    const sums: any = {};

    array.forEach(item => {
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
    else if (view === "month") nameDate = date.toLocaleDateString("es-ES", { month: "long", year: "numeric" });

    const ratings = groupDataByDates[nameDate]


    let item: any = {}

    if (ratings) {
      const group = groupRatingsByField(ratings, (x) => x.levelName, { fillEmptyValues: true, includeName: false, includeSatisfaction: false })

      item = sumarValoresPorClave(group)

    }
    console.log(item);

    return {
      name: nameDate,
      ...item
    }
  })

  console.log(newData);


  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric'
    });
  };

  const createInitialObject = (date: any) => {
    const initialObject: any = { date };
    levelNames.forEach(levelName => {
      initialObject[levelName] = 0;
    });
    return initialObject;
  };

  const ratingsResult = ratings.reduce((acc: any, curr) => {
    const date = formatDate(curr.date);

    if (!acc[date]) {
      acc[date] = {}
    }

    if (!acc[date][curr.levelName]) {
      acc[date][curr.levelName] = 0
    }

    if (acc[date][curr.levelName] !== undefined) {
      acc[date][curr.levelName] += 1;
    }

    return acc;
  }, {});

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="label">{`${label} : ${payload[0].value}`}</p>
          <p className="intro">{label}</p>
          <p className="desc">Anything you want can be displayed here.</p>
        </div>
      );
    }

    return null;
  };


  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Rendimiento</CardTitle>

          <CardDescription>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aperiam hic quos vero saepe maiores? Maxime deleniti si.</CardDescription>
        </CardHeader>

        <CardContent>
          <ul className="mt-8 space-y-8">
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

                  <ResponsiveContainer width={"100%"} height={60} className={"w-full"}>
                    <LineChart data={newData} >
                      {/*     <Tooltip content={<CustomTooltip />} /> */}
                      {/*   <XAxis dataKey={"name"} /> */}
                      {/*  <Area type="monotone" dataKey={item.name} stroke="#82ca9d" fill="#82ca9d" /> */}
                      <Line dot={false} connectNulls type="monotone" dataKey={item.name} stroke="#8884d8" strokeWidth={2} />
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
    </>
  );
}