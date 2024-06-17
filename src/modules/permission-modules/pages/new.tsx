import BreadCrumb from "@/components/custom/breadcrumb";
import { PermissionForm } from "../components/form";
import { ContentLayout } from "@/components/admin-panel/content-layout";

const breadcrumbItems = [
  {
    title: "Modulos Permisos",
    link: "/permission-modules",
  },
  {
    title: "Nuevo",
    link: "/permission-modules/new",
  },
];

export default function NewPermissionModulePage() {
  return (
    <ContentLayout title="Modulos Permisos" breadcrumbItems={breadcrumbItems}>
      <PermissionForm initialData={null} />
    </ContentLayout>

  );
}
