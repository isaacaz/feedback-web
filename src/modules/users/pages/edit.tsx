import { UserForm } from "../components/form";
import { useParams } from "react-router-dom";
import { useUser } from "../hooks/use-users";
import { ContentLayout } from "@/components/admin-panel/content-layout";

export default function EditUserPage() {
  const { id = "" } = useParams<{ id: string }>();

  const userQuery = useUser(id);

  if (userQuery.isLoading) return <div>Loading...</div>;
  if (userQuery.isError) return <div>Error: {userQuery.error.message}</div>;

  const user = userQuery.data;
  console.log("🚀 ~ EditUserPage ~ user:", user)

  const breadcrumbItems = [
    {
      title: "Usuarios",
      link: "/users",
    },
    {
      title: user?.name ?? "Usuario",
      link: `/xd`,
    },
  ];


  return (
    <ContentLayout title="Usuarios" breadcrumbItems={breadcrumbItems}>
      <div className="flex flex-col gap-5 ">
        <UserForm initialData={user} />
      </div>
    </ContentLayout>
  );
}
