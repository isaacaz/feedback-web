// 'use client';
import { cn } from '@/lib/utils';
import { SparkAreaChart } from '@tremor/react';
import { Rating } from '../../data/schema';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ProgressCircle } from '@/components/ui/progress-circle';

type Props = {
  ratings: Rating[]
}

export const SatisfactionGral: React.FC<Props> = ({ ratings }) => {


  return (

    <Card>
      <CardHeader>
        <CardTitle>Satisfaccion</CardTitle>
      </CardHeader>

      <CardContent className=''>

        <div className="mx-auto grid grid-cols-1 gap-12">
          <div className="flex justify-center">
            <ProgressCircle value={72} radius={60} strokeWidth={10}>
              75%
            </ProgressCircle>
          </div>
        </div>

      </CardContent>
    </Card>

  );
}