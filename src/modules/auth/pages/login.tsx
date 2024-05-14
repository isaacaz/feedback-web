import Copyrigth from "@/modules/shared/components/copyrigth";
import { FormLoginAuth } from "../components/form-login-auth";
import { BASE_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function SignInPage() {
  return (
    <>
      <div
        className={cn([
          "container relative grid h-svh flex-col items-center justify-center md:max-w-none md:px-0 px-4",
          "lg:items-stretch lg:justify-normal",
        ])}
      >
        <div
          className={cn([
            "rounded-lg border bg-card text-card-foreground shadow-sm p-8",
            "lg:p-0 grid lg:grid-cols-2 lg:border-none ",
          ])}
        >
          <div
            className={
              "relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex"
            }
          >
            <div className="bg-primary dark:bg-primary-950 absolute inset-0" />
            <div className="relative z-20 flex items-center text-lg font-medium">
              Universidad Privada Domingo Savio
            </div>

            <img
              src={`${BASE_URL}/img/logo-dark.png`}
              className="relative m-auto"
              width={301}
              height={60}
              alt="Logo Upds"
            />
          </div>

          <div className="md:p-8 grid place-content-center">
            <div className="mx-auto flex w-full flex-col justify-center space-y-2 sm:w-[350px]">
              {/*     <img
                src={`${BASE_URL}/img/logo-dark.png`}
                className="lg:hidden relative m-auto size-20 mb-5"
                alt="Logo Upds"
              /> */}

              <div className="flex flex-col space-y-2 text-left">
                <h1 className="text-2xl font-semibold tracking-tight">
                  Inicio de sesión
                </h1>
                <p className="text-sm text-muted-foreground">
                  Ingresa tu correo electrónico y contraseña para acceder a tu
                  cuenta.
                </p>
              </div>

              <FormLoginAuth className="pt-4" />
              {/*    <p className='px-8 text-center text-sm text-muted-foreground'>
              Al hacer clic en iniciar sesión, aceptas nuestros{' '}
              <a
                href='/terms'
                className='underline underline-offset-4 hover:text-primary'
              >
                Términos de servicio
              </a>{' '}
              y nuestra{' '}
              <a
                href='/privacy'
                className='underline underline-offset-4 hover:text-primary'
              >
                Política de privacidad
              </a>
              .
            </p> */}
            </div>
          </div>

          <div className="hidden lg:block absolute bottom-0 lg:bottom-4  left-0 lg:left-4 z-20 mt-auto">
            <p className="text-xs text-white">
              <Copyrigth />
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
