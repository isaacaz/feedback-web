import { DataTable } from "../components/table/data-table";
import { columns } from "../components/table/columns";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import { ContentLayout } from "@/components/admin-panel/content-layout";
import { useDepartments } from "../hooks/use-departments";
import DatatableSkeleton from "@/modules/shared/components/datatable-skeleton";

const breadcrumbItems = [
  {
    title: "Departamentos",
    link: "/departments",
  },
];

export default function DeparmentsPage() {
  const departmentsQuery = useDepartments({
    where: [
      {
        field: "status",
        operator: "!=",
        value: "Eliminado",
      },
    ],
  });

  const isLoading = departmentsQuery.isLoading;

  if (departmentsQuery.isError) return <div>Error...</div>;

  const departments = departmentsQuery.data ?? [];

  return (
    <ContentLayout title="Departamentos" breadcrumbItems={breadcrumbItems}>
      <div className="flex flex-col gap-5 ">
        <div className="flex items-start justify-between">
          <Heading
            title={`Departamentos (${departments.length})`}
            description="Listado de departamentos de la institución registrados en el sistema. Puedes crear, editar y eliminar departamentos."
          />
        </div>
        <Separator />

        {isLoading ? (
          <DatatableSkeleton columns={columns} />
        ) : (
          <DataTable data={departments} columns={columns} />
        )}
      </div>
    </ContentLayout>
  );
}
