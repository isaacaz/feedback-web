import { DataTable } from "../components/table/data-table";
import { columns } from "../components/table/columns";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import { ContentLayout } from "@/components/admin-panel/content-layout";
import BreadCrumb from "@/components/custom/breadcrumb";
import { useDepartments } from "../hooks/use-departments";

const breadcrumbItems = [
  {
    title: "Departamentos",
    link: "/departments",
  },
];

export default function DeparmentsPage() {
  const departmentsQuery = useDepartments();

  if (departmentsQuery.isLoading) return <div>Loading...</div>;
  if (departmentsQuery.isPending) return <div>isPending...</div>;
  if (departmentsQuery.isError) return <div>Error...</div>;

  const departments = departmentsQuery.data ?? [];

  return (
    <ContentLayout title="Departamentos" breadcrumbItems={breadcrumbItems}>
      <div className="flex flex-col gap-5 ">
        <div className="flex items-start justify-between">
          <Heading
            title={`Departamentos ${departments.length}`}
            description="Listado de departamentos de la institución registrados en el sistema. Puedes crear, editar y eliminar departamentos."
          />
        </div>
        <Separator />

        <DataTable data={departments} columns={columns} />
      </div>
    </ContentLayout>
  );
}
