import { Card, CardContent } from "@/components/ui/card"
import { ProgressCircle } from "@/components/ui/progress-circle"
import type { Rating } from "@/modules/ratings/data/schema"
import { groupRatingsByField } from "@/modules/ratings/lib/group-ratings-by-deparment"
import SpinLoader from "@/modules/shared/components/spin-loader"
import { useMemo } from "react"

type Props = {
  ratings: Rating[]
  isLoading?: boolean
}

const SatisfactionAvg: React.FC<Props> = ({ ratings = [], isLoading }) => {
  const data = groupRatingsByField(ratings, (x) => 'total')

  const satisfaction = Number((data[0]?.satisfaction || 0).toFixed(0)) ?? 0

  const color = useMemo(() => {
    if (satisfaction < 50) return 'error'
    if (satisfaction < 70) return 'warning'
    return 'success'
  }, [satisfaction])

  if (isLoading) return <SpinLoader />

  return (
    <Card className="py-4 min-h-44">
      <CardContent className='pt-6 flex justify-between items-center'>
        <p>Índice de Satisfacción</p>

        <div className="flex justify-center">
          <ProgressCircle value={Number(satisfaction)} radius={50} strokeWidth={10} variant={color}>
            {satisfaction}%
          </ProgressCircle>
        </div>
      </CardContent>
    </Card>
  )
}
export default SatisfactionAvg