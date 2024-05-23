import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import type { Row } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { deviceSchema } from "../../data/schema";
import { Can } from "@/modules/ability/can";
import { Link } from "react-router-dom";
import { links } from "../../data/data";
import { useDeviceDelete } from "../../hooks/use-device-mutations";
import { confirm } from "@/modules/shared/components/confirm";

interface DataTableRowActionsProps<TData> {
  row: Row<TData>;
}

export function DataTableRowActions<TData>({
  row,
}: DataTableRowActionsProps<TData>) {
  const device = deviceSchema.parse(row.original);

  const deviceDeleteMutation = useDeviceDelete();

  const onDelete = async () => {
    if (
      await confirm({
        description: `¿Estás seguro de eliminar el dispositivo ${device.name}?`,
      })
    ) {
      await deviceDeleteMutation.mutateAsync(device.id);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
        >
          <DotsHorizontalIcon className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[160px]">
        <Can I="ACTUALIZAR" a="USUARIO">
          <DropdownMenuItem asChild>
            <Link to={`${links.edit}/${device.id}`}>Editar</Link>
          </DropdownMenuItem>
        </Can>

        <DropdownMenuSeparator />

        <Can I="ELIMINAR" a="USUARIO">
          <DropdownMenuItem onClick={onDelete}>
            Eliminar
            <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
          </DropdownMenuItem>
        </Can>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
