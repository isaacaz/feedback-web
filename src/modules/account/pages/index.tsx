import { ContentLayout } from "@/components/admin-panel/content-layout";
import { useAuth } from "@/modules/auth/hooks/use-auth";
import { Heading } from "@/components/ui/heading";
import { useUser } from "@/modules/users/hooks/use-users";
import { ProfileForm } from "../components/form";
import { Separator } from "@radix-ui/react-separator";

const breadcrumbItems = [
  {
    title: "Cuenta",
    link: "/account",
  },
];

export default function PersonalPage() {
  const { user } = useAuth();

  const userId = user?.id ?? "";

  const userQuery = useUser(userId, {
    enabled: !!userId, // La consulta solo llama cuando el userID no es null
  });

  const userData = userQuery.data;

  return (
    <ContentLayout title="Mi Perfil Personal" breadcrumbItems={breadcrumbItems}>
      <Heading title="Perfil Personal" description="" />

      <div className="flex items-start justify-between">
        <ProfileForm
          initialData={userData}
          loadingData={userQuery.isLoading}
          isError={userQuery.isError}
        />
        <div className="flex flex-col gap-5 ">
          {/* <Separator />
          <h2 className="font-bold">Placeholder segunda columna</h2>
          <p>Soy un campo</p>
          <p>Soy otro</p>
          <p>Soy</p> */}
        </div>
      </div>
    </ContentLayout>
  );
}
