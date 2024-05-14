import { ContentLayout } from "@/components/admin-panel/content-layout";
import BreadCrumb from "@/components/custom/breadcrumb";
import PlaceholderContent from "@/components/custom/placeholder-content";
import { Button } from "@/components/ui/button";
import { getAuth, unlink } from "firebase/auth";

export default function DashboardPage() {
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

      <PlaceholderContent />

      {/*    <Button
        onClick={() => {
          unlink(getAuth().currentUser, "google.com");
        }}
      >
        UNLINK
      </Button> */}
    </ContentLayout>
  );
}
