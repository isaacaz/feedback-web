import { Card, CardContent } from "@/components/ui/card"
import React from "react"

type BaseCardProps = React.HtmlHTMLAttributes<HTMLDivElement>

const BaseCard: React.FC<React.PropsWithChildren<BaseCardProps>> = ({ children, ...rest }) => {
  return (
    <Card {...rest}>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  )
}
export default BaseCard