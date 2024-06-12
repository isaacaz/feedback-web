import { Card, CardContent, CardHeader } from '@/components/ui/card';
//import { BarChart } from '@tremor/react';
import { groupRatingsByDepartment } from '../../lib/group-ratings-by-deparment';
import { Rating } from '../../data/schema';
import { scaleColors } from '../../data/scales';
import { useLevels } from '@/modules/levels/hooks/use-levels';
import { BarChart, Bar, Rectangle, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { chartColors } from '@/lib/chartUtils';
import { cn } from '@/lib/utils';
import TWColors from 'tailwindcss/colors'

type Props = {
  ratings: Rating[]
}

const dataFormatter = (number: number) =>
  Intl.NumberFormat('us').format(number).toString();

export const RatingsGroupByDeparments: React.FC<Props> = ({ ratings }) => {
  const levelsQuery = useLevels();
  const levels = levelsQuery.data ?? [];
  console.log("🚀 ~ levels:", levels)

  const data = groupRatingsByDepartment(ratings)
  console.log("🚀 ~ data:", data)

  const categories = levels.map((level) => ({ name: level.name, scale: level.scale })).toSorted((a, b) => a.scale - b.scale).map((level) => level.name);

  const sortedRatingsByScale = ratings.toSorted((a, b) => a.scale - b.scale);
  const scales = sortedRatingsByScale.map((rating) => rating.scale);
  const colors = scaleColors[levels.length];
  console.log("🚀 ~ scales:", scales)
  console.log("🚀 ~ colors:", colors)


  return (
    <Card>
      <CardHeader>
        <h3 className="text-lg font-medium text-tremor-content-strong dark:text-dark-tremor-content-strong">
          Writing Contest: Entries
        </h3>

      </CardHeader>

      <CardContent>
        {/*  <BarChart
          className="mt-6 h-80"
          data={data}
          index="name"
          categories={categories}
          colors={colors}
          valueFormatter={dataFormatter}
          yAxisWidth={48}
        /> */}

        <ResponsiveContainer width="100%" height={500}>
          <BarChart

            data={data}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            {categories.map((category, index) => (
              <Bar key={category} dataKey={category}
                //@ts-ignore
                fill={TWColors[colors[index]][500]}
              />
            ))
            }
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}