import type { HTMLAttributes } from "react";
import { useForm } from "react-hook-form";
import { Link, Navigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/ui/password-input";
import { cn } from "@/lib/utils";
import { type LoginForm, loginFormSchema } from "../data/schema";
import { useAuth } from "../hooks/use-auth";
import { getError } from "@/modules/shared/lib/get-error";
import authService from "../services/auth-service";
import { Microsoft, Google } from "@/components/custom/icons";
import { TriangleAlert } from "lucide-react";

interface FormLoginAuth extends HTMLAttributes<HTMLDivElement> {}

export function FormLoginAuth({ className, ...props }: FormLoginAuth) {
  const { signInMutation } = useAuth();

  // const navigate = useNavigate();

  const form = useForm<LoginForm>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberEmail: false,
    },
  });

  const onSubmit = async (data: LoginForm) => {
    const response = await signInMutation.mutateAsync(data);
    console.log("🚀 ~ onSubmit ~ response:", response);
    return <Navigate to="xdd" replace />;
  };

  const isLoading = signInMutation.isPending;

  return (
    <div className={cn("grid gap-5 ", className)} {...props}>
      <div className="space-y-2">
        <Button
          className="w-full "
          variant={"outline"}
          tabIndex={1}
          onClick={async () => {
            await authService.signInWithMicrosoft();
          }}
        >
          <Microsoft className="mr-2" /> Continuar con Microsoft
        </Button>
        <Button
          className="w-full "
          variant={"outline"}
          tabIndex={1}
          onClick={async () => {
            await authService.signInWithMicrosoft();
          }}
        >
          <Google className="mr-2" /> Continuar con Google
        </Button>
      </div>

      <div className="relative my-2">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            O continuar con
          </span>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid gap-2">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>Correo</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="example@example.com"
                      className="w-full"
                      tabIndex={3}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <div className="flex items-center justify-between">
                    <FormLabel>Contraseña</FormLabel>
                    <Link
                      to="/olvidaste-contrasena"
                      className="text-sm font-medium text-muted-foreground hover:opacity-75"
                      tabIndex={6}
                    >
                      Olvidaste tu contraseña?
                    </Link>
                  </div>
                  <FormControl>
                    <PasswordInput
                      tabIndex={4}
                      placeholder="********"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button tabIndex={5} className="mt-2" loading={isLoading}>
              Iniciar sesión
            </Button>

            {signInMutation.isError && (
              <div
                className={cn(
                  "my-2 rounded-lg border bg-card text-card-foreground shadow-sm p-4 flex items-center gap-2",
                )}
                role="alert"
              >
                <TriangleAlert className="size-4   text-destructive" />

                <p className="text-sm text-muted-foreground">
                  {getError(signInMutation?.error)?.msg}
                </p>
              </div>
            )}

            {/* <div className='relative my-2'>
              <div className='absolute inset-0 flex items-center'>
                <span className='w-full border-t' />
              </div>
              <div className='relative flex justify-center text-xs uppercase'>
                <span className='bg-background px-2 text-muted-foreground'>
                  Or continue with
                </span>
              </div>
            </div>

            <div className='flex items-center gap-2'>
              <Button
                variant='outline'
                className='w-full'
                type='button'
                loading={isLoading}
                leftSection={<IconBrandGithub className='h-4 w-4' />}
              >
                GitHub
              </Button>
              <Button
                variant='outline'
                className='w-full'
                type='button'
                loading={isLoading}
                leftSection={<IconBrandFacebook className='h-4 w-4' />}
              >
                Facebook
              </Button>
            </div> */}
          </div>
        </form>
      </Form>
    </div>
  );
}
