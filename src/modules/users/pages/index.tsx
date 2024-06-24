import { DataTable } from "../components/table/data-table";
import { columns } from "../components/table/columns";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import { useUsers } from "../hooks/use-users";
import { ContentLayout } from "@/components/admin-panel/content-layout";
import BreadCrumb from "@/components/custom/breadcrumb";
import DatatableSkeleton from "@/modules/shared/components/datatable-skeleton";

const breadcrumbItems = [
  {
    title: "Usuarios",
    link: "/users",
  },
];
export default function UsersPage() {
  const usersQuery = useUsers({
    orderBy: [
      {
        field: "name",
        direction: "asc",
      }
    ]
  });

  const isLoading = usersQuery.isLoading;

  if (usersQuery.isError) return <div>Error...</div>;

  const users = usersQuery.data ?? [];

  return (
    <ContentLayout title="Dashboard" breadcrumbItems={breadcrumbItems}>
      <div className="flex flex-col gap-5 ">
        <div className="flex items-start justify-between">
          <Heading
            title={`Usuarios (${users.length})`}
            description="Listado de usuarios en la aplicación."
          />
        </div>
        <Separator />

        {isLoading ? <DatatableSkeleton columns={columns} /> : <DataTable data={users} columns={columns} />}
      </div>
    </ContentLayout>
  );
}
