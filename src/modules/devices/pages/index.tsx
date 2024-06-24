import { DataTable } from "../components/table/data-table";
import { columns } from "../components/table/columns";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import { ContentLayout } from "@/components/admin-panel/content-layout";
import { useDevices } from "../hooks/use-devices";
import DatatableSkeleton from "@/modules/shared/components/datatable-skeleton";

const breadcrumbItems = [
  {
    title: "Dispositivos",
    link: "/devices",
  },
];

export default function DeparmentsPage() {
  const devicesQuery = useDevices();

  const isLoading = devicesQuery.isLoading;

  if (devicesQuery.isError) return <div>Error...</div>;

  const devices = devicesQuery.data ?? [];

  return (
    <ContentLayout title="Dispositivos" breadcrumbItems={breadcrumbItems}>
      <div className="flex flex-col gap-5 ">
        <div className="flex items-start justify-between">
          <Heading
            title={`Dispositivos (${devices.length})`}
            description="Listado de dispositivos de la institución registrados en el sistema. Puedes crear, editar y eliminar dispositivos."
          />
        </div>
        <Separator />

        {isLoading ? <DatatableSkeleton columns={columns} /> : <DataTable data={devices} columns={columns} />}
      </div>
    </ContentLayout>
  );
}
