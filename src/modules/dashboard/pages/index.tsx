import { ContentLayout } from "@/components/admin-panel/content-layout";
import BreadCrumb from "@/components/custom/breadcrumb";
import PlaceholderContent from "@/components/custom/placeholder-content";

export default function DashboardPage() {
  return (
    <ContentLayout title="Dashboard">
      <BreadCrumb
        items={[
          {
            title: "Home",
            link: "/",
          },

          {
            title: "Dashboard",
            link: "/dashboard",
          },
        ]}
      />
      <PlaceholderContent />
    </ContentLayout>
  );
}
