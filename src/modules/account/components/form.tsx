import type { User } from "@/modules/users/data/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { QuestionMarkIcon } from "@radix-ui/react-icons";
import { Microsoft } from "@/components/custom/icons";
import { userSchema } from "@/modules/users/data/schema";
import { useForm } from "react-hook-form";
import { Separator } from "@radix-ui/react-separator";
import { Input } from "@/components/ui/input";
import { useUserUpdate } from "@/modules/users/hooks/use-user-mutations";
import { Button } from "@/components/ui/button";

interface ProfileFormProps {
  initialData?: User | null;
  loadingData: boolean;
  isError: boolean;
}

export const ProfileForm: React.FC<ProfileFormProps> = ({
  initialData,
  loadingData,
  isError,
}) => {
  const userUpdateMutation = useUserUpdate();

  const partialUserSchema = userSchema.partial();

  const form = useForm<z.infer<typeof partialUserSchema>>({
    resolver: zodResolver(partialUserSchema),
    defaultValues: {}, // Valores por defecto vacios
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset, // Actualización de valores una vez que la información haya cargado
  } = form;

  const onSubmit = async (data: Partial<User>) => {
    console.log("informacion que llega a onSubmit", data);
    await userUpdateMutation.mutateAsync(data);
  };

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    }
  }, [initialData, reset]);

  return (
    <>
      {initialData && (
        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-5 ">
              <Separator />
              <h2 className="font-bold">Información del Usuario</h2>
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Nombre del usuario"
                        value={field.value || ""}
                        className="w-60"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="position"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cargo</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Cargo del usuario"
                        value={field.value || ""}
                        className="w-60"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Correo</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Correo del usuario"
                        value={field.value || ""}
                        className="w-60"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="provider"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Proveedor de Autenticación</FormLabel>
                    <Select
                      onValueChange={(value) => {
                        if (value === "none") {
                          form.setValue("provider", undefined);
                          return;
                        }

                        field.onChange(value);
                      }}
                      // defaultValue={field.value}
                      value={field.value || ""}
                      disabled={false}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona un proveedor de autenticacion" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value={"none"}>
                          <div className="flex flex-row items-center gap-2">
                            <QuestionMarkIcon /> Ninguno
                          </div>
                        </SelectItem>
                        <SelectItem value="microsoft.com">
                          <div className="flex flex-row items-center gap-2">
                            <Microsoft /> Microsoft
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Permite a los usuarios autenticarse con Microsoft
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                disabled={userUpdateMutation.isPending}
                className="ml-auto"
              >
                Guardar Cambios
              </Button>
            </div>
          </form>
        </Form>
      )}
      {loadingData && <p>Cargando...</p>}
      {isError && (
        <div>Error: suceedio un error al tratar de obtener su información</div>
      )}
    </>
  );
};
