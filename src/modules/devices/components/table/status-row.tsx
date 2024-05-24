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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { type Device, deviceSchema } from "../../data/schema";
import { Can } from "@/modules/ability/can";
import { Link } from "react-router-dom";
import { links } from "../../data/data";
import { useDeviceUpdate } from "../../hooks/use-device-mutations";

interface DataTableRowActionsProps<TData> {
  row: Row<TData>;
}

export function StatusRow<TData>({ row }: DataTableRowActionsProps<TData>) {
  const device = deviceSchema.parse(row.original);

  const deviceUpdateMutation = useDeviceUpdate();
  const onChangeStatus = (status: Device["status"]) => {
    deviceUpdateMutation.mutateAsync({ id: device.id, status });
  };

  return (
    <Select defaultValue={device.status} onValueChange={onChangeStatus}>
      <SelectTrigger className="w-[120px]">
        <SelectValue placeholder="Selecciona un estado" />
      </SelectTrigger>

      <SelectContent>
        <SelectGroup>
          <SelectLabel>Estados</SelectLabel>
          <SelectItem
            value="Pendiente"
            disabled={device.status !== "Pendiente"}
          >
            Pendiente
          </SelectItem>
          <SelectItem value="Activo">Activo</SelectItem>
          <SelectItem value="Inactivo">Inactivo</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
