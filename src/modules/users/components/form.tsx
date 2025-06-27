import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Check, ChevronsUpDown, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import { type User, type UserWithoutId, userSchema } from "../data/schema";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useNavigate } from "react-router-dom";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useUserCreate, useUserUpdate } from "../hooks/use-user-mutations";
import { Input } from "@/components/ui/input";
import { useRoles } from "@/modules/roles/hooks/use-roles";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Google, Microsoft } from "@/components/custom/icons";
import { useDepartments } from "@/modules/departments/hooks/use-departments";
import { QuestionMarkIcon } from "@radix-ui/react-icons";
import { Checkbox } from "@/components/ui/checkbox";
import { useEffect } from "react";

interface UserFormProps {
  initialData?: User | UserWithoutId | null;
}

export const UserForm: React.FC<UserFormProps> = ({ initialData }) => {
  const navigate = useNavigate();

  const userCreateMutation = useUserCreate();
  const userUpdateMutation = useUserUpdate();

  const rolesQuery = useRoles();
  const roles =
    rolesQuery.data?.toSorted((a, b) => a.name.localeCompare(b.name)) ?? [];

  const departmentsQuery = useDepartments();
  const departments =
    departmentsQuery.data?.toSorted((a, b) => a.name.localeCompare(b.name)) ??
    [];

  const title = initialData ? "Editar usuario" : "Crear usuario";
  const description = initialData
    ? "Editar una usuario."
    : "Agregar nueva usuario";
  const action = initialData ? "Guardar Cambios" : "Crear";

  const initialDataId =
    initialData && "id" in initialData ? initialData.id : null;

  const defaultValues = initialData
    ? initialData
    : ({
        provider: "microsoft.com",
        createAccount: true,
        sendEmail: true,
      } as Partial<User>);

  const form = useForm<User>({
    resolver: zodResolver(userSchema.omit(initialDataId ? {} : { id: true })),
    defaultValues,
  });

  const isEdit = Boolean(initialDataId) || Boolean(form.getValues("id"));
  const hasAccount = initialData?.hasAccount;

  const onSubmit = async (data: User) => {
    if (initialData) {
      await userUpdateMutation.mutateAsync(data);
    } else {
      const id = await userCreateMutation.mutateAsync(data);
    }

    navigate("/users");
  };

  useEffect(() => {
    if (hasAccount) return;
    if (isEdit && !form.formState.dirtyFields.name) return;
    const name = form.getValues("name")?.trim();
    if (!name) return;

    const nameSplit = name.split(" ");

    if (nameSplit.length === 1) {
      form.setValue("email", `${nameSplit[0].toLowerCase()}@upds.edu.bo`);
      return;
    }
    if (nameSplit.length === 2) {
      form.setValue(
        "email",
        `${nameSplit[0].toLowerCase()}.${nameSplit[1].toLowerCase()}@upds.edu.bo`
      );
      return;
    }
    if (nameSplit.length >= 3) {
      form.setValue(
        "email",
        `${nameSplit[0].toLowerCase()}.${nameSplit[2].toLowerCase()}@upds.edu.bo`
      );
      return;
    }
  }, [form.watch("name")]);

  return (
    <>
      <div className="flex items-center justify-between">
        <Heading title={title} description={description} />
      </div>
      <Separator />

      {isEdit && !hasAccount && (
        <Alert variant={"warning"}>
          <Info className="h-4 w-4" />
          <AlertTitle>Usuario sin cuenta!</AlertTitle>
          <AlertDescription>
            El usuario no tiene una cuenta de acceso, puedes modificar los datos
            para crear una cuenta si así se requiere.
          </AlertDescription>
        </Alert>
      )}

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-4"
        >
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
                    disabled={isEdit && hasAccount}
                    type="emai"
                    placeholder="Correo del usuario"
                    value={field.value || ""}
                  />
                </FormControl>
                <FormDescription>
                  Asegurate de que el correo sea correcto, ya que se creara una
                  cuenta con este correo y se enviara un email de confirmacion y
                  con las credenciales de acceso.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="provider"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Proveedor de Autenticacion</FormLabel>
                <Select
                  onValueChange={(value) => {
                    if (value === "none") {
                      form.setValue("provider", undefined);
                      return;
                    }

                    field.onChange(value);
                  }}
                  defaultValue={field.value}
                  disabled={isEdit && hasAccount}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un proveedor de autenticacion" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {/* <SelectItem value="google.com">
                      <div className="flex flex-row items-center gap-2">
                        <Google /> Google
                      </div>
                    </SelectItem> */}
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

          <FormField
            control={form.control}
            name="idRol"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Rol</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn(
                          " justify-between",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value
                          ? roles?.find((rol) => rol.id === field.value)?.name
                          : "Selecciona un rol "}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0" align="start">
                    <Command>
                      <CommandInput placeholder="Buscar..." />
                      <CommandEmpty>No hay resultados</CommandEmpty>
                      <CommandList>
                        <CommandGroup>
                          {roles.map((rol) => (
                            <CommandItem
                              value={rol.name}
                              key={rol.id}
                              onSelect={() => {
                                form.setValue("idRol", rol.id || "");
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  rol.id === field.value
                                    ? "opacity-100"
                                    : "opacity-0"
                                )}
                              />
                              {rol.name}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>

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
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="idDepartment"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Departamento</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn(
                          " justify-between",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value
                          ? departments?.find(
                              (department) => department.id === field.value
                            )?.name
                          : "Selecciona un departamento "}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0" align="start">
                    <Command>
                      <CommandInput placeholder="Buscar..." />
                      <CommandEmpty>No hay resultados</CommandEmpty>
                      <CommandList>
                        <CommandGroup>
                          {departments.map((department) => (
                            <CommandItem
                              value={department.name}
                              key={department.id}
                              onSelect={() => {
                                form.setValue(
                                  "idDepartment",
                                  department.id || ""
                                );
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  department.id === field.value
                                    ? "opacity-100"
                                    : "opacity-0"
                                )}
                              />
                              {department.name}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>

                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="createAccount"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    disabled={hasAccount}
                  />
                </FormControl>
                <div
                  className={cn([
                    "space-y-1 leading-none",
                    hasAccount && "opacity-60",
                  ])}
                >
                  <FormLabel>
                    Crear cuenta
                    <FormDescription className="mt-1">
                      Marque esta opción si desea crear una cuenta para el
                      usuario y permitirle iniciar sesión.
                    </FormDescription>
                  </FormLabel>
                </div>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="sendEmail"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel>
                    Notificar al usuario por email
                    <FormDescription className="mt-1">
                      Marque esta opción para enviar un email al usuario
                      notificándole que su cuenta ha sido creada. El email
                      también incluirá sus credenciales de acceso.
                    </FormDescription>
                  </FormLabel>
                </div>
              </FormItem>
            )}
          />

          <Button
            //disabled={mutation.isPending}
            className="ml-auto"
            //  type="button"
            //onClick={() => form.handleSubmit(onSubmit)()}
          >
            {action}
          </Button>
        </form>
      </Form>
    </>
  );
};
