import { DataTable } from "../components/data-table";
import { columns } from "../components/columns";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import { usePermissions } from "../hooks/use-permissions";
import { ContentLayout } from "@/components/admin-panel/content-layout";
import DatatableSkeleton from "@/modules/shared/components/datatable-skeleton";

const breadcrumbItems = [
  {
    title: "Permisos",
    link: "/permissions",
  },
];

export default function PermissionsPage() {
  const permissionsQuery = usePermissions();

  const isLoading = permissionsQuery.isLoading;

  if (permissionsQuery.isError) return <div>Error...</div>;

  const permissions = permissionsQuery.data ?? [];

  const sortedData = permissions.toSorted((a, b) =>
    (a.permissionModule?.name ?? "").localeCompare(
      b.permissionModule?.name ?? ""
    )
  );

  return (
    <ContentLayout title="Permisos" breadcrumbItems={breadcrumbItems}>
      <div className="flex flex-col gap-5 ">
        <div className="flex items-start justify-between">
          <Heading
            title={`Permisos`}
            description="Listado de permisos disponibles en la aplicación."
          />
        </div>
        <Separator />

        {isLoading ? <DatatableSkeleton columns={columns} /> : <DataTable data={sortedData} columns={columns} />}
      </div>
    </ContentLayout>

  );
}
