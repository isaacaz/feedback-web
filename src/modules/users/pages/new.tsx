import BreadCrumb from "@/components/custom/breadcrumb";
import { UserForm } from "../components/form";
import { ContentLayout } from "@/components/admin-panel/content-layout";

const breadcrumbItems = [
  {
    title: "Usuarios",
    link: "/users",
  },
  {
    title: "Nuevo",
    link: "/users/new",
  },
];

export default function NewUserPage() {
  return (
    <ContentLayout title="Dashboard">
      <BreadCrumb items={breadcrumbItems} />

      <div className="flex flex-col gap-5 p-8 mt-8 rounded-lg border bg-card text-card-foreground shadow-sm">
        <UserForm initialData={null} />
      </div>
    </ContentLayout>
  );
}
