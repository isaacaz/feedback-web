import { ColumnDef } from "@tanstack/react-table";

import { Checkbox } from "@/components/ui/checkbox";
import { DataTableColumnHeader } from "./data-table-column-header";
import { DataTableRowActions } from "./data-table-row-actions";
import { Device } from "../../data/schema";
import { StatusRow } from "./status-row";
import { UserRow } from "./user-row";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Info } from "lucide-react";
import CopyId from "@/modules/shared/components/copy-id";
import { Badge } from "@/components/ui/badge";
import { Can } from "@/modules/ability/can";
import { Button } from "@/components/ui/button";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import { useCanAny } from "@/modules/shared/hooks/use-can";

export const columns: ColumnDef<Device>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
        className="translate-y-[2px]"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
        className="translate-y-[2px]"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "id",
    header: ({ column }) => <DataTableColumnHeader column={column} title="#" />,
    cell: ({ row }) => <CopyId row={row} />,
  },
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Nombre" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {row.getValue("name") || "N/A"}
        </span>
      </div>
    ),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "deviceName",

    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Dispositivo" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {row.getValue("deviceName") || "N/A"}
        </span>
      </div>
    ),
  },
  {
    accessorKey: "department",
    accessorFn: (row) => (row?.department ? row.department.name : "S/N"),
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Departamento" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {row.getValue("department") ?? "N/A"}
        </span>
      </div>
    ),
  },
  {
    accessorKey: "user",
    accessorFn: (row) => (row?.user ? row.user.name : "S/N"),
    header: ({ column }) => (
      <div className="flex flex-row">
        <DataTableColumnHeader column={column} title="Usuario" />

        <Tooltip>
          <TooltipTrigger>
            <Info className="size-4" />
          </TooltipTrigger>
          <TooltipContent className="max-w-48">
            El usuario asignado es al que se le realizan las calificaciones.
            Cambiar el usuario segun corresponda
          </TooltipContent>
        </Tooltip>
      </div>
    ),
    cell: ({ row }) => (
      <>
        <Can I={"ACTUALIZAR"} a={"DEPARTAMENTO"}>
          <UserRow row={row} />
        </Can>

        <Can I={"ACTUALIZAR"} a={"DEPARTAMENTO"} not>
          <div className="flex space-x-2">
            <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
              {row.getValue("user") ?? "N/A"}
            </span>
          </div>
        </Can>
      </>
    ),
  },
  {
    accessorKey: "status",
    /*   accessorFn: (row) =>
      row?.ofertaMateria?.materia ? row.ofertaMateria.materia.nombre : 'S/N', */
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Estado" />
    ),
    cell: ({ row }) => (
      <>
        <Can I={"ACTUALIZAR"} a={"DEPARTAMENTO"}>
          <StatusRow row={row} />
        </Can>

        <Can I={"ACTUALIZAR"} a={"DEPARTAMENTO"} not>
          <div className="flex space-x-2">
            <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
              {row.getValue("status") ?? "N/A"}
            </span>
          </div>
        </Can>
      </>
    ),
    /* cell: ({ row }) => (
      <div className="flex space-x-2">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {row.getValue("status") || "N/A"}
        </span>
      </div>
    ), */
  },
  {
    accessorKey: "isOnline",
    header: () => null,
    cell: ({ row }) => (
      <div className="grid place-items-center">
        {row.getValue("isOnline") ? (
          <Badge variant={"success"}>En Línea</Badge>
        ) : (
          <Badge variant={"danger"}>Fuera de Línea</Badge>
        )}
      </div>
    ),
  },
  // {
  //   id: "actions",
  //   cell: ({ row }) => (
  //     <>
  //       <Can I={"ACTUALIZAR"} a={"DISPOSITIVO"}>
  //         {(allowed) =>
  //           allowed ? (
  //             <DataTableRowActions row={row} />
  //           ) : (
  //             <Button
  //               disabled={true}
  //               variant="ghost"
  //               className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
  //             >
  //               <DotsHorizontalIcon className="h-4 w-4" />
  //               <span className="sr-only">Open menu</span>
  //             </Button>
  //           )
  //         }
  //       </Can>
  //     </>
  //   ),
  // },
  {
    id: "actions",
    cell: ({ row }) => {
      // safe to use hooks here
      const canEditOrDelete = useCanAny(
        ["ACTUALIZAR", "ELIMINAR"],
        "DISPOSITIVO"
      );

      return canEditOrDelete ? (
        <DataTableRowActions row={row} />
      ) : (
        <Button
          disabled
          variant="ghost"
          className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
        >
          <DotsHorizontalIcon className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      );
    },
  },
];
