import { z } from "zod";

import { zodResolver } from "@hookform/resolvers/zod";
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
  type Device,
  type DeviceWithoutId,
  deviceSchema,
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
import { useDeviceUpdate, } from '../hooks/use-device-mutations';
import { AutosizeTextarea } from "@/components/ui/autosize-textarea";

interface DeviceFormProps {
  initialData?: Device | DeviceWithoutId | null;
}

export const DeviceForm: React.FC<DeviceFormProps> = ({
  initialData,
}) => {
  const navigate = useNavigate();
  const deviceUpdateMutation = useDeviceUpdate();

  const title = initialData ? "Editar dispositivo" : "Crear dispositivo";
  const description = initialData
    ? "Editar un dispositivo."
    : "Agregar nuevo dispositivo";
  const action = initialData ? "Guardar Cambios" : "Crear";

  const defaultValues = initialData ? initialData : {};

  const form = useForm<Device>({
    resolver: zodResolver(
      deviceSchema.omit(
        initialData && "id" in initialData ? {} : { id: true },
      ),
    ),
    defaultValues,
  });

  const onSubmit = async (data: Device) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
    if (initialData) {
      await deviceUpdateMutation.mutateAsync(data);
    } else {
      // const id = await deviceCreateMutation.mutateAsync(data);
    }

    navigate("/devices");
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
          className="w-full space-y-4"
        >
          {/* <FormField
            control={form.control}
            name="idUser"
            render={({ field }) => (
              <FormItem>
                <FormLabel>ID del Usuario</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="ID del usuario"
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          /> */}

          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre del Punto</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Nombre del punto del dispositivo"
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* <FormField
            control={form.control}
            name="deviceId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>ID Único del Dispositivo</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="ID único del dispositivo"
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          /> */}

          <FormField
            control={form.control}
            name="deviceName"

            render={({ field }) => (
              <FormItem>
                <FormLabel>Dispositivo</FormLabel>
                <FormControl>
                  <Input
                    disabled
                    placeholder="Nombre del dispositivo"
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/*    <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Fecha de Solicitud</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="date"
                    placeholder="Fecha de solicitud"
                    value={field.value ? field.value.toISOString().substring(0, 10) : ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          /> */}

          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Estado</FormLabel>
                <FormControl>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione el estado" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pendiente">Pendiente</SelectItem>
                      <SelectItem value="Activo">Activo</SelectItem>
                      <SelectItem value="Inactivo">Inactivo</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/*   <FormField
            control={form.control}
            name="isOnline"
            render={({ field }) => (
              <FormItem>
                <FormLabel>¿Está en línea?</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="checkbox"
                    checked={field.value}
                    onChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          /> */}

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
