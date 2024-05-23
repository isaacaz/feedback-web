import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import type { Row } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { type Device, deviceSchema } from "../../data/schema";
import { useDeviceUpdate } from "../../hooks/use-device-mutations";
import { useUsers } from "@/modules/users/hooks/use-users";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface DataTableRowActionsProps<TData> {
  row: Row<TData>;
}

export function UserRow<TData>({ row }: DataTableRowActionsProps<TData>) {
  const device = deviceSchema.parse(row.original);

  const [open, setOpen] = useState(false);

  const usersQuery = useUsers({
    where: [
      {
        field: "idDepartment",
        operator: "==",
        value: device.idDepartment,
      },
    ],
    joins: [],
  });

  const users = usersQuery.data ?? [];

  const deviceUpdateMutation = useDeviceUpdate();

  const onChangeUser = async (idUser: string) => {
    setOpen(false);
    if (device.idUser === idUser) return;
    await deviceUpdateMutation.mutateAsync({ id: device.id, idUser });
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          //    aria-expanded={open}
          className="w-[140px] justify-between rounded-full"
        >
          <label className=" truncate text-ellipsis">
            {device.idUser
              ? users.find((user) => user.id === device.idUser)?.name
              : "Seleccionar usuario..."}
          </label>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Seleccionar Usuario..." />

          <CommandList>
            <CommandEmpty>No hay resultados</CommandEmpty>
            <CommandGroup>
              {users.map((user) => (
                <CommandItem
                  key={user.id ?? ""}
                  value={user.id}
                  onSelect={onChangeUser}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      device.idUser === user.id ? "opacity-100" : "opacity-0",
                    )}
                  />
                  {user.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
