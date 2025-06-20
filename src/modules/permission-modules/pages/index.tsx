import { DataTable } from "../components/data-table";
import { columns } from "../components/columns";

import { Separator } from "@/components/ui/separator";

import { Heading } from "@/components/ui/heading";
import { usePermissionsModule } from "../hooks/use-permissions-module";
import { ContentLayout } from "@/components/admin-panel/content-layout";
import DatatableSkeleton from "@/modules/shared/components/datatable-skeleton";

const breadcrumbItems = [
  {
    title: "Módulos Permisos",
    link: "/permission-modules",
  },
];

export default function PermissionModulesPage() {
  const permissionModulesQuery = usePermissionsModule();

  const isLoading = permissionModulesQuery.isLoading;

  if (permissionModulesQuery.isError) return <div>Error...</div>;

  const permissionModules = permissionModulesQuery.data ?? [];

  return (
    <ContentLayout title="Módulos Permisos" breadcrumbItems={breadcrumbItems}>
      <div className="flex flex-col gap-5 ">
        <div className="flex items-start justify-between">
          <Heading
            title={"Módulo de Permisos"}
            description="Listado de módulos para los permisos"
          />
        </div>
        <Separator />

        {isLoading ? (
          <DatatableSkeleton columns={columns} />
        ) : (
          <DataTable data={permissionModules} columns={columns} />
        )}
      </div>
    </ContentLayout>
  );
}
