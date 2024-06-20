import { Loader2 } from "lucide-react"
import BaseCard from "./base-card"
import React from "react"
import { cn } from "@/lib/utils"

type SpinLoaderProps = React.HTMLAttributes<HTMLDivElement>

const SpinLoader: React.FC<React.PropsWithChildren<SpinLoaderProps>> = ({ className, ...rest }) => {
  return (
    <BaseCard className={cn([
      "grid place-items-center h-96",
      className
    ])}
      {...rest}>
      <Loader2 className="animate-spin size-10 text-primary" />
    </BaseCard>
  )
}
export default SpinLoader