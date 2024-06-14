import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import React, { useMemo, useState } from 'react';
import {
  Label,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceArea,
  ResponsiveContainer,
} from 'recharts';
import { Rating } from '../../data/schema';
import { differenceInMonths, differenceInYears, eachDayOfInterval, eachMonthOfInterval, eachYearOfInterval } from 'date-fns';
import { usePageStore } from '@/store/use-page-store';
import { groupRatingsByField } from '../../lib/group-ratings-by-deparment';

const initialData = [
  { name: 1, cost: 4.11, impression: 100 },
  { name: 2, cost: 2.39, impression: 120 },
  { name: 3, cost: 1.37, impression: 150 },
  { name: 4, cost: 1.16, impression: 180 },
  { name: 5, cost: 2.29, impression: 200 },
  { name: 6, cost: 3, impression: 499 },
  { name: 7, cost: 0.53, impression: 50 },
  { name: 8, cost: 2.52, impression: 100 },
  { name: 9, cost: 1.79, impression: 200 },
  { name: 10, cost: 2.94, impression: 222 },
  { name: 11, cost: 4.3, impression: 210 },
  { name: 12, cost: 4.41, impression: 300 },
  { name: 13, cost: 2.1, impression: 50 },
  { name: 14, cost: 8, impression: 190 },
  { name: 15, cost: 0, impression: 300 },
  { name: 16, cost: 9, impression: 400 },
  { name: 17, cost: 3, impression: 200 },
  { name: 18, cost: 2, impression: 50 },
  { name: 19, cost: 3, impression: 100 },
  { name: 20, cost: 7, impression: 100 },
];

const getAxisYDomain = (from: any, to: any, ref: any, offset: any) => {
  const refData: any = initialData.slice(from - 1, to);
  let [bottom, top] = [refData[0][ref], refData[0][ref]];
  refData.forEach((d: any) => {
    if (d[ref] > top) top = d[ref];
    if (d[ref] < bottom) bottom = d[ref];
  });

  return [(bottom | 0) - offset, (top | 0) + offset];
};

type LevelPerformanceProps = {
  ratings: Rating[]
}

type DatesConfig = {
  view: "year" | "month" | "day";
  //  dates: Date[]
}

const LevelPerformance: React.FC<LevelPerformanceProps> = ({ ratings }) => {
  const { selectedRangeDates } = usePageStore()

  const start = selectedRangeDates.start;
  const end = selectedRangeDates.end || selectedRangeDates.start;

  const monthsDifference = differenceInMonths(end, start);
  const yearsDifference = differenceInYears(end, start);

  const datesConfig = useMemo((): DatesConfig => {

    if (yearsDifference > 1) {
      return {
        view: "year",
        /* dates: eachYearOfInterval({
          start,
          end
        }) */
      }
    }

    if (monthsDifference > 2) {
      return {
        view: "month",
        /*   dates: eachMonthOfInterval({
            start,
            end
          }) */
      }
    }

    return {
      view: "day",
      /* dates: eachDayOfInterval({
        start,
        end
      }) */
    }
  }, [selectedRangeDates])


  const { view } = datesConfig;

  const groupData = groupRatingsByField(ratings, (x) => {
    if (view === "year") {
      return x.date.getFullYear().toString();
    }
    if (view === "month") {
      return x.date.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
    }
    return x.date.toLocaleDateString();
  }
  );

  const averageSatisfaction = useMemo(() => {
    const totalSatisfaction = groupData.reduce((sum, obj) => sum + obj.satisfaction, 0);
    const average = totalSatisfaction / groupData.length;
    return ((average / 100) * 100).toFixed(0);
  }, [groupData])

  /*   const data2 = dates.map((date) => {
      const rating = groupData.find((rating) => {
        if (view === "year") {
          return rating.name === date.getFullYear().toString();
        }
        if (view === "month") {
          return rating.name === date.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
        }
        return rating.name === date.toLocaleDateString();
      });
  
      let tooltip = date.toLocaleDateString();
  
      if (view === "year") tooltip = date.getFullYear().toString();
      if (view === "month") tooltip = date.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
  
      tooltip += ` - ${rating?.satisfaction || 0}%`;
  
      let color = "bg-gray-500"
  
      if (!rating) return { color, tooltip };
  
      if (rating.satisfaction >= 60) color = "bg-emerald-500";
      else if (rating.satisfaction >= 40) color = "bg-yellow-500";
      else color = "bg-red-500";
  
      return { color, tooltip, satisfaction: rating.satisfaction }
    }); */

  const [state, setState] = useState<any>({
    data: groupData,
    left: 'dataMin',
    right: 'dataMax',
    refAreaLeft: '',
    refAreaRight: '',
    top: 'dataMax',
    bottom: 'dataMin',
    top2: 'dataMax',
    bottom2: 'dataMin',
    animation: true,
  });

  const zoom = () => {
    let { refAreaLeft, refAreaRight } = state;
    const { data } = state;

    if (refAreaLeft === refAreaRight || refAreaRight === '') {
      setState((prevState: any) => ({
        ...prevState,
        refAreaLeft: '',
        refAreaRight: '',
      }));
      return;
    }

    if (refAreaLeft > refAreaRight) [refAreaLeft, refAreaRight] = [refAreaRight, refAreaLeft];

    const [bottom, top] = getAxisYDomain(refAreaLeft, refAreaRight, 'cost', 1);
    const [bottom2, top2] = getAxisYDomain(refAreaLeft, refAreaRight, 'impression', 50);

    setState((prevState: any) => ({
      ...prevState,
      refAreaLeft: '',
      refAreaRight: '',
      data: data.slice(),
      left: refAreaLeft,
      right: refAreaRight,
      bottom,
      top,
      bottom2,
      top2,
    }));
  };

  const zoomOut = () => {
    const { data } = state;
    setState((prevState: any) => ({
      ...prevState,
      data: data.slice(),
      refAreaLeft: '',
      refAreaRight: '',
      left: 'dataMin',
      right: 'dataMax',
      top: 'dataMax+1',
      bottom: 'dataMin',
      top2: 'dataMax+50',
      bottom2: 'dataMin+50',
    }));
  };

  const { data, left, right, refAreaLeft, refAreaRight, top, bottom, top2, bottom2 } = state;


  const dataDev = Object.groupBy(ratings, (rating) => rating.departmentName);

  const xd = Object.entries(dataDev).map(([userName, ratings = []]) => {
    const groupData = groupRatingsByField(ratings, (x) => {
      if (view === "year") {
        return x.date.getFullYear().toString();
      }
      if (view === "month") {
        return x.date.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
      }
      return x.date.toLocaleDateString();
    }
    );
    console.log("🚀 ~ groupData ~ groupData:", groupData)

  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Level Performance</CardTitle>
        <CardDescription>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione repudiandae tenetur inventore deserunt, voluptatem cupiditate eius odit, totam recusandae hic repellendus mollitia dolorum asperiores quisquam quidem numquam facilis consectetur! Consectetur!</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="highlight-bar-charts" style={{ userSelect: 'none', width: '100%' }}>
          <button type="button" className="btn update" onClick={zoomOut}>
            Zoom Out
          </button>

          <div className='flex gap-2'>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart
                height={400}
                data={data}
                onMouseDown={(e) => setState((prevState: any) => ({ ...prevState, refAreaLeft: e.activeLabel }))}
                onMouseMove={(e) => state.refAreaLeft && setState((prevState: any) => ({ ...prevState, refAreaRight: e.activeLabel }))}
                onMouseUp={zoom}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name"
                  domain={[left, right]}
                />
                <YAxis
                  domain={[bottom, top]}
                  yAxisId="1"
                />
                <YAxis orientation="right"
                  //domain={[bottom2, top2]}
                  yAxisId="2" />
                <Tooltip />
                <Line yAxisId="1" type="monotone" dataKey="satisfaction" stroke="#8884d8" strokeWidth={2} animationDuration={300} />
                {/*                 <Line yAxisId="2" type="natural" dataKey="impression" stroke="#82ca9d" strokeWidth={2} animationDuration={300} /> */}

                {refAreaLeft && refAreaRight ? (
                  <ReferenceArea yAxisId="1" x1={refAreaLeft} x2={refAreaRight} strokeOpacity={0.3} />
                ) : null}
              </LineChart>
            </ResponsiveContainer>
            <div className='space-y-4'>

              {[1, 2, 3, 4, 6].map((x) => (<div key={x} className="flex flex-1 space-x-2.5 w-52">
                <div className="flex w-1.5 flex-col bg-green-500 rounded" />
                <div className="flex flex-col">
                  <p className='font-semibold text-xl'>Sistemas</p>
                  <span>99%</span>

                </div>
              </div>))}


            </div>
          </div>




        </div>
      </CardContent>
    </Card>
  );
};

export default LevelPerformance;
