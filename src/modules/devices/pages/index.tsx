import { DataTable } from "../components/table/data-table";
import { columns } from "../components/table/columns";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import { ContentLayout } from "@/components/admin-panel/content-layout";
import { useDepartmentDevices, useDevices } from "../hooks/use-devices";
import DatatableSkeleton from "@/modules/shared/components/datatable-skeleton";
import { useAppConfigStore } from "@/store/use-app-config-store";
import { useDepartment } from "@/modules/departments/hooks/use-departments";

const breadcrumbItems = [
  {
    title: "Dispositivos",
    link: "/devices",
  },
];

export default function DeparmentsPage() {
  const { selectedDepartment } = useAppConfigStore();

  const isDepartmentSelected = Boolean(selectedDepartment?.id);

  console.log(selectedDepartment);

  const devicesQuery = isDepartmentSelected
    ? useDepartmentDevices(selectedDepartment.id)
    : useDevices();

  const isLoading = devicesQuery.isLoading;

  if (devicesQuery.isError) return <div>Error...</div>;

  const devices = devicesQuery.data ?? [];

  return (
    <ContentLayout title="Dispositivos" breadcrumbItems={breadcrumbItems}>
      <div className="flex flex-col gap-5 ">
        <div className="flex items-start justify-between">
          <Heading
            title={`Dispositivos - ${selectedDepartment.name ?? ""} (${
              devices.length
            })`}
            description="Listado de dispositivos registrados."
          />
        </div>
        <Separator />

        {isLoading ? (
          <DatatableSkeleton columns={columns} />
        ) : (
          <DataTable data={devices} columns={columns} />
        )}
      </div>
    </ContentLayout>
  );
}
