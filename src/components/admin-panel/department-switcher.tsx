"use client";

import * as React from "react";
import {
  CaretSortIcon,
  CheckIcon,
  PlusCircledIcon,
} from "@radix-ui/react-icons";

import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useDepartments } from "@/modules/departments/hooks/use-departments";
import { Department } from "@/modules/departments/data/schema";
import { usePageStore } from "@/store/use-page-store";
import { useAbility } from "@/modules/ability/use-ability";
import { useAppConfigStore } from "@/store/use-app-config-store";


type PopoverTriggerProps = React.ComponentPropsWithoutRef<
  typeof PopoverTrigger
>;

interface DepartmentSwitcherProps extends PopoverTriggerProps {
  isOpen?: boolean;
}

export default function DepartmentSwitcher({
  className,
  isOpen,
}: DepartmentSwitcherProps) {
  const [open, setOpen] = React.useState(false);
  const { selectedDepartment, setSelectedDepartment, departments } = useAppConfigStore();

  const ability = useAbility();

  const canSeeAllDeparments = ability.can("CAMBIAR", "DEPARTAMENTO");

  if (!selectedDepartment) return null;

  const departmentName = selectedDepartment?.name ?? "N A";

  const initials = departmentName.split(" ").filter(word => word.length > 2).map((word) => word[0]).join("").slice(0, 2).toUpperCase();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-label="Select a departamento"
          className={cn(" justify-between w-full", className)}
        >
          <Avatar className="mr-2 h-5 w-5">
            <AvatarFallback>{initials || "?"}</AvatarFallback>
          </Avatar>
          <p className="truncate">{selectedDepartment?.name ?? "Ninguno"}</p>
          {isOpen && <CaretSortIcon className="ml-auto h-4 w-4 shrink-0 opacity-50" />}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full max-w-xs p-0" align="start">
        <Command>
          <CommandList>
            <CommandInput placeholder="Buscar departamento..." />
            <CommandEmpty>No departamento found.</CommandEmpty>

            <CommandGroup heading={"Departamentos"}>

              {canSeeAllDeparments && <CommandItem
                onSelect={() => {
                  setSelectedDepartment({} as Department);
                  setOpen(false);
                }}
                className="text-sm"
              >
                <Avatar className="mr-2 h-5 w-5">
                  <AvatarFallback>?</AvatarFallback>
                </Avatar>
                Ninguno
                <CheckIcon
                  className={cn(
                    "ml-auto h-4 w-4",
                    selectedDepartment?.id === undefined
                      ? "opacity-100"
                      : "opacity-0",
                  )}
                />
              </CommandItem>}

              {departments.map((department) => (
                <CommandItem
                  key={department.id}
                  value={department.name}
                  onSelect={() => {
                    setSelectedDepartment(department);
                    setOpen(false);
                  }}
                  className="text-sm"
                >
                  <Avatar className="mr-2 h-5 w-5">
                    <AvatarImage
                      src={`https://avatar.vercel.sh/${department.name}.png`}
                      alt={department.name}
                    //  className="grayscale"
                    />
                    <AvatarFallback>{department.name.split(" ").filter(word => word.length > 2).map((word) => word[0]).join("").slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  {department.name}
                  <CheckIcon
                    className={cn(
                      "ml-auto h-4 w-4",
                      selectedDepartment.id === department.id
                        ? "opacity-100"
                        : "opacity-0",
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
