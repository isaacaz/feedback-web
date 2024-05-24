/* import BreadCrumb from "@/components/custom/breadcrumb";
import { DepartmentForm } from "../components/form";
import { useParams } from "react-router-dom";
import { useDepartment } from "../hooks/use-departments";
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

export default function EditDepartmentPage() {
  const { id = "" } = useParams<{ id: string }>();

  const departmentQuery = useDepartment(id);

  if (departmentQuery.isLoading) return <div>Loading...</div>;
  if (departmentQuery.isPending) return <div>Loading...</div>;
  if (departmentQuery.isError)
    return <div>Error: {departmentQuery.error.message}</div>;

  const department = departmentQuery.data;

  return (
    <ContentLayout title={department.name} breadcrumbItems={breadcrumbItems}>
      <div className="flex-1 space-y-4  ">
        <DepartmentForm initialData={department} />
      </div>
    </ContentLayout>
  );
}
 */
