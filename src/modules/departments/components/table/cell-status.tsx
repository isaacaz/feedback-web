import type { Row } from "@tanstack/react-table";
import { departmentSchema } from "../../data/schema";
import { Switch } from "@/components/ui/switch";
import { useDepartmentUpdate } from "../../hooks/use-department-mutations";

interface CellStatusProps<TData> {
  row: Row<TData>;
}

export function CellStatus<TData>({ row }: CellStatusProps<TData>) {
  const department = departmentSchema.parse(row.original);
  const departmenUpdateMutation = useDepartmentUpdate();

  const onUpdateStatus = (status: boolean) => {
    departmenUpdateMutation.mutate({
      id: department.id,
      status: status ? "Activo" : "Inactivo",
    });
  };

  return (
    <Switch
      disabled={departmenUpdateMutation.isPending}
      defaultChecked={department.status === "Activo"}
      onCheckedChange={onUpdateStatus}
    />
  );
}
