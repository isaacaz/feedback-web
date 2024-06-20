import { Card, CardContent } from "@/components/ui/card"
import { ProgressCircle } from "@/components/ui/progress-circle"
import { useCountDevices } from "@/modules/devices/hooks/use-devices"
import type { Rating } from "@/modules/ratings/data/schema"
import { groupRatingsByField } from "@/modules/ratings/lib/group-ratings-by-deparment"
import SpinLoader from "@/modules/shared/components/spin-loader"
import { useMemo } from "react"



const DevicesOnline: React.FC = () => {
  const devicesOnline = useCountDevices({
    where: [
      /*  {
         field: "status",
         operator: "!=",
         value: "Eliminado"
       }, */
      {
        field: "isOnline",
        operator: "==",
        value: true
      }
    ]
  })
  const count = devicesOnline.data || 0

  if (devicesOnline.isLoading) return <SpinLoader />

  return (
    <Card className="flex items-center min-h-44">
      <CardContent className='pt-6 w-full'>
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground font-medium">
            Dispositivos en Linea
          </p>

          <p className="text-3xl font-bold">
            {count}
          </p>
        </div>


      </CardContent>
    </Card>
  )
}
export default DevicesOnline