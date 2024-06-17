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


type PopoverTriggerProps = React.ComponentPropsWithoutRef<
  typeof PopoverTrigger
>;

interface DepartmentSwitcherProps extends PopoverTriggerProps { }

//TODO: FIX LOGIC
export default function DepartmentSwitcher({
  className,
}: DepartmentSwitcherProps) {
  const [open, setOpen] = React.useState(false);
  const { selectedDepartment, setSelectedDepartment } = usePageStore();

  const ability = useAbility()
  const canSeeSwitch = ability.can("CAMBIAR", "DEPARTAMENTO")

  const departmentsQuery = useDepartments({
    where: canSeeSwitch ? [] : [{
      field: "id",
      operator: "==",
      value: selectedDepartment?.id
    }],
    orderBy: [
      {
        field: "name",
        direction: "asc",
      }
    ]
  });

  const departments = departmentsQuery.data ?? [];

  React.useEffect(() => {
    if (departments.length > 0 && !selectedDepartment?.id)
      setSelectedDepartment(departments[0]);
  }, [departments, selectedDepartment, setSelectedDepartment]);

  if (!selectedDepartment) return null;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-label="Select a departamento"
          className={cn(" justify-between", className)}
        >
          <Avatar className="mr-2 h-5 w-5">
            {/*  <AvatarImage
              src={`https://avatar.vercel.sh/${selectedDepartment.value}.png`}
              alt={selectedDepartment.label}
              className="grayscale"
            /> */}
            <AvatarFallback>SC</AvatarFallback>
          </Avatar>
          {selectedDepartment?.name}
          <CaretSortIcon className="ml-auto h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full max-w-xs p-0" align="start">
        <Command>
          <CommandList>
            <CommandInput placeholder="Buscar departamento..." />
            <CommandEmpty>No departamento found.</CommandEmpty>

            <CommandGroup heading={"Departamentos"}>

              {/* <CommandItem
                //    key={department.id}
                onSelect={() => {
                  setSelectedDepartment({
                    id: "ninguno",
                    name: "Ninguno",
                  });
                  setOpen(false);
                }}
                className="text-sm"
              >
                <Avatar className="mr-2 h-5 w-5">
                  <AvatarImage
                    src={`https://avatar.vercel.sh/ninguno.png`}

                    className="grayscale"
                  />
                  <AvatarFallback>SC</AvatarFallback>
                </Avatar>
                Ninguno
                <CheckIcon
                  className={cn(
                    "ml-auto h-4 w-4",
                    selectedDepartment.name === "Ninguno"
                      ? "opacity-100"
                      : "opacity-0",
                  )}
                />
              </CommandItem> */}

              {departments.map((department) => (
                <CommandItem
                  key={department.id}
                  value={department.id}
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
                      className="grayscale"
                    />
                    <AvatarFallback>SC</AvatarFallback>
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
