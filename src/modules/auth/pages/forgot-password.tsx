import { Card } from "@/components/ui/card";
import { FormForgotPassword } from "../components/form-forgot-password";
import { BASE_URL } from "@/lib/constants";
import { Link } from "react-router-dom";

export default function ForgotPasswordPage() {
  return (
    <>
      <div className="container grid h-svh flex-col items-center justify-center lg:max-w-none lg:px-0  bg-slate-100 dark:bg-gradient-to-bl dark:from-slate-900 dark:via-primary-950 dark:to-slate-900">
        <div className="mx-auto flex w-full flex-col justify-center space-y-2 sm:w-[580px] lg:p-8">
          <div className="mb-4 flex items-center justify-center gap-4">
            <Link to="/">
              <img
                src={`${BASE_URL}/icon/feedback-full-icon-dark.png`}
                className="relative h-8 hidden dark:block"
                alt="Logo Upds"
              />

              <img
                src={`${BASE_URL}/icon/feedback-full-icon.png`}
                className="relative h-8 block dark:hidden"
                alt="Logo Upds"
              />
            </Link>

            {/*             <h1 className="text-xl font-medium">FeedBack</h1> */}
          </div>
          <Card className="p-6">
            <div className="mb-2 flex flex-col space-y-2 text-left">
              <h1 className="text-md font-semibold tracking-tight">
                ¿Olvidaste tu contraseña?
              </h1>
              <p className="text-sm text-muted-foreground">
                Ingresa tu correo electrónico y te enviaremos un enlace para
                restablecer tu contraseña.
              </p>
            </div>

            <FormForgotPassword />
          </Card>
        </div>
      </div>
    </>
  );
}
