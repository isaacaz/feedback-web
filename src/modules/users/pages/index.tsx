import { DataTable } from "../components/table/data-table";
import { columns } from "../components/table/columns";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import { useUsers } from "../hooks/use-users";
import { ContentLayout } from "@/components/admin-panel/content-layout";
import BreadCrumb from "@/components/custom/breadcrumb";

export default function UsersPage() {
  const usersQuery = useUsers();

  if (usersQuery.isLoading) return <div>Loading...</div>;
  if (usersQuery.isPending) return <div>isPending...</div>;
  if (usersQuery.isError) return <div>Error...</div>;

  const users = usersQuery.data ?? [];

  return (
    <ContentLayout title="Dashboard">
      <BreadCrumb
        items={[
          {
            title: "Inicio",
            link: "/",
          },

          {
            title: "Dashboard",
            link: "/dashboard",
          },
        ]}
      />

      <div className="flex flex-col gap-5 p-8 mt-8 rounded-lg border bg-card text-card-foreground shadow-sm">
        <div className="flex items-start justify-between">
          <Heading
            title={`Usuarios ${users.length}`}
            description="Listado de usuarios en la aplicación."
          />
        </div>
        <Separator />

        <DataTable data={users} columns={columns} />
      </div>
    </ContentLayout>
  );
}
