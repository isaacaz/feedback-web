import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { type SignInLinkForm, signInLinkFormSchema } from "../data/schema";
import { useAuth } from "../hooks/use-auth";
import { AlertCircle, Check } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface ForgotFormProps extends HTMLAttributes<HTMLDivElement> {
  initialEmail?: string;
}

export function FormSignInLink({
  className,
  initialEmail: email = "",
  ...props
}: ForgotFormProps) {
  const { signInLinkMutation } = useAuth();

  const form = useForm<SignInLinkForm>({
    resolver: zodResolver(signInLinkFormSchema),
    defaultValues: { email },
  });

  const onSubmit = async (data: SignInLinkForm) => {
    await signInLinkMutation.mutateAsync(data);
  };

  const isLoading = signInLinkMutation.isPending;

  if (signInLinkMutation.isSuccess) {
    return (
      <Alert variant="default" className="mt-8">
        <Check className="h-4 w-4" />
        <AlertTitle>Exito</AlertTitle>
        {/*   <AlertDescription>{signInLinkMutation.data}</AlertDescription> */}
      </Alert>
    );
  }
  return (
    <div className={cn("grid gap-6", className)} {...props}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid gap-2">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>Correo Electrónico</FormLabel>
                  <FormControl>
                    <Input placeholder="example@upds.edu.bo" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {signInLinkMutation.isError && (
              <Alert variant="destructive" className="mt-2">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  {signInLinkMutation.error?.message ||
                    "Ha occurrido un error al enviar el correo de recuperación de contraseña. Por favor, intenta de nuevo."}
                </AlertDescription>
              </Alert>
            )}

            <Button className="mt-2" loading={isLoading}>
              Continuar
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
