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
    <ContentLayout title="Dashboard" breadcrumbItems={breadcrumbItems}>
      <div className="flex flex-col gap-5 ">
        <UserForm initialData={null} />
      </div>
    </ContentLayout>
  );
}
