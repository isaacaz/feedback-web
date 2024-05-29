import { SchedulePlanningForm } from "../components/form";
import { ContentLayout } from "@/components/admin-panel/content-layout";

const breadcrumbItems = [
  {
    title: "Departamentos",
    link: "/departments",
  },
  {
    title: "Nuevo",
    link: "/departments/new",
  },
];

export default function NewDepartmentPage() {
  return (
    <ContentLayout title="Dashboard" breadcrumbItems={breadcrumbItems}>
      <div className="flex flex-col gap-5 ">
        <SchedulePlanningForm initialData={null} />
      </div>
    </ContentLayout>
  );
}
