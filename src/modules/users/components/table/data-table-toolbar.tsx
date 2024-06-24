import { Cross2Icon } from "@radix-ui/react-icons";
import type { Table } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DataTableViewOptions } from "./data-table-view-options";
import { DataTableToolbarOptions } from "./data-table-toolbar-options";
import { DataTableFacetedFilter } from "./data-table-faceted-filter";
import { useMemo } from "react";
import { User } from "../../data/schema";
import { DataTableToolbarActions } from "./data-table-toolbar-actions";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
}

export function DataTableToolbar<TData>({
  table,
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0;

  const data = table.options.data as User[]

  const positionsFilter = useMemo(() => {
    const positionsSet = new Set<string>()
    data.forEach((user) => {
      if (user.position) positionsSet.add(user.position)
    })

    const positions = Array.from(positionsSet)

    return positions.map((position) => ({
      label: position,
      value: position
    }))
  }, [data])

  const rolesFilter = useMemo(() => {
    const rolesSet = new Set<string>()
    data.forEach((user) => {
      if (user.rol?.name) rolesSet.add(user.rol.name)
    })

    const roles = Array.from(rolesSet)

    return roles.map((position) => ({
      label: position,
      value: position
    }))
  }, [data])

  return (
    <div className="flex  flex-col  gap-4">
      <div className="flex flex-1 flex-col-reverse items-start gap-y-2 sm:flex-row sm:items-center sm:space-x-2">
        <Input
          placeholder="Buscar..."
          onChange={(event) =>
            table.setGlobalFilter(event.target.value || undefined)
          }
          className="h-8 w-[150px] lg:w-[250px]"
        />
      </div>

      <div className="flex justify-between items-center">
        {table.getColumn("position") && (
          <DataTableFacetedFilter
            column={table.getColumn("position")}
            title="Cargo"
            options={positionsFilter}
          />
        )}

        {table.getColumn("rol") && (
          <DataTableFacetedFilter
            column={table.getColumn("rol")}
            title="Rol"
            options={rolesFilter}
          />
        )}

        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => table.resetColumnFilters()}
            className="h-8 px-2 lg:px-3"
          >
            Reiniciar
            <Cross2Icon className="ml-2 h-4 w-4" />
          </Button>
        )}

        <div className="ml-auto flex items-center gap-2">
          <DataTableToolbarActions table={table} />
          <DataTableViewOptions table={table} />
          <DataTableToolbarOptions table={table} />
        </div>
      </div>
    </div>
  );
}
