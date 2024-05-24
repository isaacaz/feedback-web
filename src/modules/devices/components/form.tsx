/* import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Check, ChevronsUpDown } from "lucide-react";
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
import {
  type Department,
  type DepartmentWithoutId,
  departmentSchema,
} from "../data/schema";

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
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Google, Microsoft } from "@/components/custom/icons";
import {
  useDepartmentCreate,
  useDepartmentUpdate,
} from "../hooks/use-department-mutations";
import { AutosizeTextarea } from "@/components/ui/autosize-textarea";

interface DepartmentFormProps {
  initialData?: Department | DepartmentWithoutId | null;
}

export const DepartmentForm: React.FC<DepartmentFormProps> = ({
  initialData,
}) => {
  const navigate = useNavigate();

  const { departmentCreateMutation } = useDepartmentCreate();
  const { departmentUpdateMutation } = useDepartmentUpdate();

  const title = initialData ? "Editar departamento" : "Crear departamento";
  const description = initialData
    ? "Editar una departamento."
    : "Agregar nueva departamento";
  const action = initialData ? "Guardar Cambios" : "Crear";

  const defaultValues = initialData ? initialData : {};

  const form = useForm<Department>({
    resolver: zodResolver(
      departmentSchema.omit(
        initialData && "id" in initialData ? {} : { id: true },
      ),
    ),
    defaultValues,
  });

  const onSubmit = async (data: Department) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
    if (initialData) {
      await departmentUpdateMutation.mutateAsync(data);
    } else {
      const id = await departmentCreateMutation.mutateAsync(data);
    }

    navigate("/departments");
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <Heading title={title} description={description} />
      </div>
      <Separator />

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-8"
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
                    placeholder="Nombre del departamento"
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="head"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Jefe Area</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Nombre del jefe del area"
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Ubicacion</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Ubicacion del departamento"
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Descripcion</FormLabel>
                <FormControl>
                  <AutosizeTextarea
                    {...field}
                    placeholder="Descripcion del departamento"
                    value={field.value || ""}
                    maxHeight={150}
                  />
                </FormControl>
                <FormMessage />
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
 */
