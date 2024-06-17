import BreadCrumb from "@/components/custom/breadcrumb";
import { PermissionForm } from "../components/form";
import { ContentLayout } from "@/components/admin-panel/content-layout";

const breadcrumbItems = [
  {
    title: "Permisos",
    link: "/permissions",
  },
  {
    title: "Nuevo",
    link: "/permissions/new",
  },
];

export default function NewPermissionPage() {
  return (
    <ContentLayout title="Permisos" breadcrumbItems={breadcrumbItems}>
      <PermissionForm initialData={null} />
    </ContentLayout>
  );
}
