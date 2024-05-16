import { Card } from "@/components/ui/card";
import { BASE_URL } from "@/lib/constants";
import { FormSignInLink } from "../components/form-sign-in-link";
import { useParams } from "react-router-dom";

export default function SignInLinkPage() {
  const { email } = useParams<{ email: string }>();
  return (
    <>
      <div className="container grid h-svh flex-col items-center justify-center bg-background lg:max-w-none lg:px-0">
        <div className="mx-auto flex w-full flex-col justify-center space-y-2 sm:w-[580px] lg:p-8">
          <div className="mb-4 flex items-center justify-center gap-4">
            <img
              src={`${BASE_URL}/img/logo-dark.png`}
              className="relative size-7 hidden dark:block"
              alt="Logo Upds"
            />

            <img
              src={`${BASE_URL}/img/logo-light.png`}
              className="relative size-7 dark:hidden"
              alt="Logo Upds"
            />

            <h1 className="text-xl font-medium">SECAC</h1>
          </div>

          <Card className="p-6">
            <div className="mb-2 flex flex-col space-y-2 text-left">
              <h1 className="text-md font-semibold tracking-tight">
                Iniciar Sesión
              </h1>
              <p className="text-sm text-muted-foreground">
                {" "}
                Por favor, introduce tu correo electrónico para poder
                autenticarte.
              </p>
            </div>

            <FormSignInLink initialEmail={email} />
          </Card>
        </div>
      </div>
    </>
  );
}
