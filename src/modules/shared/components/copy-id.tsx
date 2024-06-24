import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { Row } from "@tanstack/react-table";
import { Copy, CopyCheck } from "lucide-react";
import { useClipboard } from "@reactuses/core"
import { useState } from "react";

type CopyIdProps = {
  row: Row<any>;
}

const CopyId: React.FC<CopyIdProps> = ({ row }) => {
  const [copy, setCopy] = useClipboard()
  const [copied, setCopied] = useState(false);

  const value = (row.getValue("id") as string) || ""

  const handleCopy = () => {
    if (copied) return;
    setCopy(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // Animación de 3 segundos
  };

  return (
    <Tooltip delayDuration={1000}>
      <TooltipTrigger className="max-w-14 truncate" onClick={handleCopy}>
        {value}
      </TooltipTrigger>

      <TooltipContent className="flex items-center gap-2">
        {value}

        <button type="button" onClick={handleCopy}>
          {copied ? <CopyCheck size={20} className="text-green-500" /> : <Copy size={20} />}


        </button>
      </TooltipContent>
    </Tooltip>
  )
}
export default CopyId