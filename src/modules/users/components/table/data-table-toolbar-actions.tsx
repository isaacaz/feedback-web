import { Table } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { File, ListFilter, PlusCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Can } from "@/modules/ability/can";

interface DataTableViewActionsProps<TData> {
  table: Table<TData>;
}

export function DataTableToolbarActions<TData>({
  table,
}: DataTableViewActionsProps<TData>) {
  return (
    <>
      {/*       <Button variant="outline" size="sm" className="h-8 gap-1">
        <ListFilter className="h-3.5 w-3.5" />
        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
          Filtrar
        </span>
      </Button> */}

      <Button size="sm" variant="outline" className="h-8 gap-1">
        <File className="h-3.5 w-3.5" />
        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
          Acciones
        </span>
      </Button>
    </>
  );
}
