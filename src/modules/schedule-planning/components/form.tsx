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
  schedulePlanningSchema,
  type SchedulePlanning,
  type SchedulePlanningWithoutId,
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
  useSchedulePlanningCreate,
  useSchedulePlanningUpdate,
} from "../hooks/use-schedule-planning-mutations";
import { AutosizeTextarea } from "@/components/ui/autosize-textarea";
import { DateRangePicker2 } from "@/components/ui/date-range-picker-2";
import { usePageStore } from "@/store/use-page-store";
import { addMonths, differenceInDays, endOfMonth } from "date-fns";

interface SchedulePlanningFormProps {
  initialData?: SchedulePlanning | SchedulePlanningWithoutId | null;
}

export const SchedulePlanningForm: React.FC<SchedulePlanningFormProps> = ({
  initialData,
}) => {
  const navigate = useNavigate();

  const schedulePlanningCreateMutation = useSchedulePlanningCreate();
  const schedulePlanningUpdateMutation = useSchedulePlanningUpdate();
  const { selectedDepartment } = usePageStore()

  const title = initialData ? "Editar departamento" : "Crear departamento";
  const description = initialData
    ? "Editar una departamento."
    : "Agregar nueva departamento";
  const action = initialData ? "Guardar Cambios" : "Crear";

  const defaultValues = initialData ? initialData : {
    idDepartment: selectedDepartment.id,
  };

  const form = useForm<SchedulePlanning>({
    resolver: zodResolver(
      schedulePlanningSchema.omit(
        initialData && "id" in initialData ? {} : { id: true },
      ),
    ),
    defaultValues,
  });

  const onSubmit = async (data: SchedulePlanning) => {
    console.log("🚀 ~ onSubmit ~ data:", data);

    if (initialData) {
      await schedulePlanningUpdateMutation.mutateAsync(data);
    } else {
      const id = await schedulePlanningCreateMutation.mutateAsync(data);
    }

    navigate("/schedule-planning");
  };

  const getToMonth = differenceInDays(new Date(), endOfMonth(new Date())) < 7 ? endOfMonth(addMonths(new Date(), 1)) : endOfMonth(new Date())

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
          <FormItem>
            <FormLabel>Fecha</FormLabel>
            <FormControl>
              <DateRangePicker2

                onUpdate={(value) => {
                  if (!value || !value.range || !value.range.to) return
                  form.setValue('startDate', value.range.from)
                  form.setValue('endDate', value.range.to)
                }}
                showCompare={false}
                labelButton="Crear"
                initialDateFrom={new Date()}
                initialDateTo={getToMonth}
                blockStart
                calendarProps={{
                  disabled: { before: new Date() }
                }}
              />
              {/*  <Input
                    {...field}
                    placeholder="Nombre del departamento"
                    value={field.value || ""}
                  /> */}
            </FormControl>
            <FormMessage />
          </FormItem>

          {/*  <FormField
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
          /> */}

          {/*    <Button
            //disabled={mutation.isPending}
            className="ml-auto"
          //  type="button"
          //onClick={() => form.handleSubmit(onSubmit)()}
          >
            {action}
          </Button> */}
        </form>
      </Form>
    </>
  );
};
