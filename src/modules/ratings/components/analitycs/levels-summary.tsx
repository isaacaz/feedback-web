// 'use client';
import { cn } from '@/lib/utils';
import { SparkAreaChart } from '@tremor/react';
import { Rating } from '../../data/schema';
import { groupRatingsByFieldOld } from '../../lib/group-ratings-by-deparment';
import { useLevels } from '@/modules/levels/hooks/use-levels';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const data = [
  {
    date: 'Nov 24, 2023',
    MuyMalo: 1,
    Malo: 5,
    Medio: 8,
    Bueno: 2,
    MuyBueno: 5
  },
  {
    date: 'Nov 25, 2023',
    MuyMalo: 4,
    Malo: 1,
    Medio: 3,
    Bueno: 22,
    MuyBueno: 4
  },
  {
    date: 'Nov 26, 2023',
    GOOG: 148.7,
    AMZN: 69.8,
    SPOT: 61.5,
    AAPL: 146.1,
  },
  {
    date: 'Nov 27, 2023',
    GOOG: 155.3,
    AMZN: 73.5,
    SPOT: 57.9,
    AAPL: 147.1,
  },
  {
    date: 'Nov 28, 2023',
    GOOG: 160.1,
    AMZN: 75.2,
    SPOT: 59.6,
    AAPL: 148.1,
  },
  {
    date: 'Nov 29, 2023',
    GOOG: 175.6,
    AMZN: 89.2,
    SPOT: 57.3,
    AAPL: 149.2,
  },
  {
    date: 'Nov 30, 2023',
    GOOG: 180.2,
    AMZN: 92.7,
    SPOT: 59.8,
    AAPL: 149.1,
  },
  {
    date: 'Dec 01, 2023',
    GOOG: 185.5,
    AMZN: 95.3,
    SPOT: 62.4,
    AAPL: 142.4,
  },
  {
    date: 'Dec 02, 2023',
    GOOG: 182.3,
    AMZN: 93.8,
    SPOT: 60.7,
    AAPL: 143.6,
  },
  {
    date: 'Dec 03, 2023',
    GOOG: 180.7,
    AMZN: 91.6,
    SPOT: 58.9,
    AAPL: 144.3,
  },
  {
    date: 'Dec 04, 2023',
    GOOG: 178.5,
    AMZN: 89.7,
    SPOT: 56.2,
    AAPL: 152.4,
  },
  {
    date: 'Dec 05, 2023',
    GOOG: 176.2,
    AMZN: 87.5,
    SPOT: 54.8,
    AAPL: 156.1,
  },
  {
    date: 'Dec 06, 2023',
    GOOG: 174.8,
    AMZN: 85.3,
    SPOT: 53.4,
    AAPL: 158.6,
  },
  {
    date: 'Dec 07, 2023',
    GOOG: 178.0,
    AMZN: 88.2,
    SPOT: 55.2,
    AAPL: 159.3,
  },
  {
    date: 'Dec 08, 2023',
    GOOG: 180.6,
    AMZN: 90.5,
    SPOT: 56.8,
    AAPL: 164.6,
  },
  {
    date: 'Dec 09, 2023',
    GOOG: 182.4,
    AMZN: 92.8,
    SPOT: 58.4,
    AAPL: 166.6,
  },
  {
    date: 'Dec 10, 2023',
    GOOG: 179.7,
    AMZN: 90.2,
    SPOT: 57.0,
    AAPL: 169.2,
  },
  {
    date: 'Dec 11, 2023',
    GOOG: 154.2,
    AMZN: 88.7,
    SPOT: 55.6,
    AAPL: 169.6,
  },
  {
    date: 'Dec 12, 2023',
    GOOG: 151.9,
    AMZN: 86.5,
    SPOT: 53.9,
    AAPL: 169.1,
  },
  {
    date: 'Dec 13, 2023',
    GOOG: 149.3,
    AMZN: 83.7,
    SPOT: 52.1,
    AAPL: 169.1,
  },
  {
    date: 'Dec 14, 2023',
    GOOG: 148.8,
    AMZN: 81.4,
    SPOT: 50.5,
    AAPL: 171.6,
  },
  {
    date: 'Dec 15, 2023',
    GOOG: 145.5,
    AMZN: 79.8,
    SPOT: 48.9,
    AAPL: 171.1,
  },
  {
    date: 'Dec 16, 2023',
    GOOG: 140.2,
    AMZN: 84.5,
    SPOT: 50.2,
    AAPL: 173.6,
  },
];

const summary = [
  {
    ticker: 'AMZN',
    description: 'Amazon',
    value: '$84.5',
    change: '+0.92%',
    changeType: 'positive',
  },
  {
    ticker: 'GOOG',
    description: 'Alphabet, Inc',
    value: '$140.2',
    change: '-0.38%',
    changeType: 'negative',
  },
  {
    ticker: 'AAPL',
    description: 'Apple',
    value: '$173.6',
    change: '+1.67%',
    changeType: 'positive',
  },
  {
    ticker: 'SPOT',
    description: 'Spotify',
    value: '$50.2',
    change: '-0.25%',
    changeType: 'negative',
  },
];

type Props = {
  ratings: Rating[]
}

export const LevelsSummary: React.FC<Props> = ({ ratings }) => {
  const levelsQuery = useLevels()
  const levels = levelsQuery.data || []
  const levelNames = levels.map(level => level.name);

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
      acc[date] = createInitialObject(date);
    }

    if (acc[date][curr.levelName] !== undefined) {
      acc[date][curr.levelName] += 1;
    }

    return acc;
  }, {});

  const data = Object.values(ratingsResult);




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
                <div className="flex items-center space-x-4">
                  <SparkAreaChart
                    data={data}
                    index="date"
                    categories={[item.name]}
                    showGradient={true}
                    colors={
                      // item.changeType === 'positive' ? ['emerald'] : ['red']
                      ['red']
                    }
                    className="h-10 w-32 flex-none sm:w-44"
                  />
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