import * as React from "react"

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { extensions, type Extensions } from "@/hooks/use-generate-image";
import { Download, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";


type Props = {
  onExport: (type: Extensions) => void;
  isLoading?: boolean;
  className?: string;
}

export const ExportChartSelect: React.FC<Props> = ({ onExport, isLoading, className }) => {
  const [open, setOpen] = React.useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className={cn([
        "absolute top-4 right-4",
        className
      ])} >
        {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Download size={20} />}

      </PopoverTrigger>
      <PopoverContent className="w-fit p-0" side="bottom">
        <ul>
          {Object.keys(extensions).map((extension) => (
            <button type="button" key={extension} className={"block px-4 hover:bg-muted cursor-pointer py-1 w-full"} onClick={() => {
              setOpen(false)
              onExport(extension as Extensions)
            }}>
              Exportar .{extension}
            </button>
          ))}
        </ul>

      </PopoverContent>
    </Popover>


  )
}


