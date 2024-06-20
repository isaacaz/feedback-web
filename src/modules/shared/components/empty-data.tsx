import BaseCard from "./base-card"
import React from "react"
import { cn } from "@/lib/utils"
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DatabaseIcon } from "lucide-react"

type EmptyDataProps = React.HTMLAttributes<HTMLDivElement>

const EmptyData: React.FC<React.PropsWithChildren<EmptyDataProps>> = ({ className, ...rest }) => {
  return (
    <BaseCard className={cn([
      "grid place-items-center h-96",
      className
    ])}
      {...rest}
    >
      <CardHeader className="flex flex-col items-center gap-4 py-8">
        <DatabaseIcon className="h-12 w-12 text-muted-foreground" />
        <CardTitle className="text-2xl font-bold">No hay datos disponibles</CardTitle>
      </CardHeader>

      <CardContent className="text-center text-muted-foreground">
        <p>
          Parece que no hay datos para mostrar en este momento. Por favor, vuelve a intentarlo más tarde o intenta con una búsqueda diferente.
        </p>
      </CardContent>

    </BaseCard>
  )
}
export default EmptyData