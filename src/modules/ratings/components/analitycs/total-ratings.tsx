import { Card, CardHeader } from "@/components/ui/card"

const TotalRatings = () => {
  return (
    <Card>
      <CardHeader className="text-muted-foreground text-lg">
        <span className="text-foreground text-lg">Total Calificaciones</span>

        <span className="font-bold text-3xl">100</span>

        <span className="text-foreground">Distribucion</span>
      </CardHeader>


    </Card>
  )
}
export default TotalRatings