import BreadCrumb from "@/components/custom/breadcrumb";
import { DeviceForm } from "../components/form";
import { useParams } from "react-router-dom";
import { useDevice } from "../hooks/use-devices";
import { ContentLayout } from "@/components/admin-panel/content-layout";

const breadcrumbItems = [
  {
    title: "Dispositivos",
    link: "/devices",
  },
  {
    title: "Nuevo",
    link: "/devices/new",
  },
];

export default function EditDevicePage() {
  const { id = "" } = useParams<{ id: string }>();

  const deviceQuery = useDevice(id);

  if (deviceQuery.isLoading) return <div>Loading...</div>;
  if (deviceQuery.isPending) return <div>Loading...</div>;
  if (deviceQuery.isError)
    return <div>Error: {deviceQuery.error.message}</div>;

  const device = deviceQuery.data;

  return (
    <ContentLayout title={device.name} breadcrumbItems={breadcrumbItems}>
      <div className="flex-1 space-y-4">
        <DeviceForm initialData={device} />
      </div>
    </ContentLayout>
  );
}
