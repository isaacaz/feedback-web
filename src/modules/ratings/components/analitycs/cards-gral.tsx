// 'use client';
import { ProgressCircle } from '@/components/ui/progress-circle';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';


const data = [
  {
    name: 'Promedio x Dia',
    stat: '50%',
    change: '+0.2',
    changeType: 'positive',
  },
  {
    name: 'Usuarios',
    stat: '250',
    change: '+12.1%',
    changeType: 'negative',
  },
  {
    name: 'Mas votado',
    stat: 'Muy Satifecho',
    change: '+7.7%',
    changeType: 'positive',
  },
];

export default function CardsGral() {
  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {data.map((item) => (
          <Card key={item.name}>
            <CardContent className='pt-6'>
              <div className="flex items-center justify-between">
                <p className="text-tremor-default font-medium text-tremor-content dark:text-dark-tremor-content">
                  {item.name}
                </p>
                <span
                  className={cn(
                    item.changeType === 'positive'
                      ? 'bg-emerald-100 text-emerald-800 ring-emerald-600/10 dark:bg-emerald-400/10 dark:text-emerald-500 dark:ring-emerald-400/20'
                      : 'bg-red-100 text-red-800 ring-red-600/10 dark:bg-red-400/10 dark:text-red-500 dark:ring-red-400/20',
                    'inline-flex items-center rounded-tremor-small px-2 py-1 text-tremor-label font-medium ring-1 ring-inset',
                  )}
                >
                  {item.change}
                </span>
              </div>
              <p className="font-semibold text-xl">
                {item.stat}
              </p>
            </CardContent>
          </Card>
        ))}

        <Card>
          <CardContent className='pt-6'>

            <div className="mx-auto grid grid-cols-1 gap-12">
              <div className="flex justify-center">
                <ProgressCircle value={72} >
                  75%
                </ProgressCircle>
              </div>
            </div>

          </CardContent>
        </Card>
      </div>
    </>
  );
}