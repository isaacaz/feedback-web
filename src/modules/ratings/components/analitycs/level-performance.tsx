import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Label,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceArea,
  ResponsiveContainer,
  Brush,
  ReferenceLine,
} from "recharts";
import {
  formCompareDepartmentsSchema,
  type Rating,
  FormCompareDepartments,
} from "../../data/schema";
import { usePageStore } from "@/store/use-page-store";
import { groupRatingsByField } from "../../lib/group-ratings-by-deparment";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { COLORS_HEX } from "../../data/colors";
import { getDatesConfig } from "../../lib/get-dates-config";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import SpinLoader from "@/modules/shared/components/spin-loader";
import { useAppConfigStore } from "@/store/use-app-config-store";

type LevelPerformanceProps = {
  ratings: Rating[];
  isLoading?: boolean;
};

const averageSatisfaction = (data: any[]) => {
  const totalSatisfaction = data.reduce((sum, obj) => sum + obj, 0);
  const average = totalSatisfaction / data.length;
  return Number(average.toFixed(0));
};

const LevelPerformance: React.FC<LevelPerformanceProps> = ({
  ratings = [],
  isLoading,
}) => {
  const { selectedRangeDates } = usePageStore();

  const start = selectedRangeDates.start;
  const end = selectedRangeDates.end || selectedRangeDates.start;

  const datesConfig = useMemo(
    () => getDatesConfig(start, end, { includeIntervals: true }),
    [start, end]
  );

  const { view, dates } = datesConfig;

  const onSubmitCompare = (data: FormCompareDepartments) => {
    const newData = data.items.map((item, index) => {
      return {
        ...item,
        color: COLORS_HEX[index],
      };
    });
    setSelectedDepartments({ items: newData });
  };

  const groupDataByDates = Object.groupBy(ratings, (x) => {
    if (view === "year") return x.date.getFullYear().toString();
    if (view === "month")
      return x.date.toLocaleDateString("es-ES", {
        month: "long",
        year: "numeric",
      });
    return x.date.toLocaleDateString();
  });

  const avalaibleDepartments = useMemo(() => {
    const departments = new Set<string>();
    ratings.forEach((rating) => departments.add(rating.departmentName));
    return Array.from(departments);
  }, [ratings]);

  const [selectedDepartments, setSelectedDepartments] =
    useState<FormCompareDepartments>({
      items:
        avalaibleDepartments.length > 0
          ? [
              {
                color: COLORS_HEX[0],
                name: avalaibleDepartments[0],
              },
            ]
          : [],
    });

  const data = dates.map((date) => {
    let nameDate = date.toLocaleDateString();
    if (view === "year") nameDate = date.getFullYear().toString();
    else if (view === "month")
      nameDate = date.toLocaleDateString("es-ES", {
        month: "long",
        year: "numeric",
      });

    const ratings = groupDataByDates[nameDate];

    const item: any = {};

    if (ratings) {
      const group = groupRatingsByField(ratings, (x) => x.departmentName);

      group.forEach((x) => {
        item[x.name] = x.satisfaction;
      });
    }

    return {
      name: nameDate,
      ...item,
    };
  });

  const { selectedDepartment } = useAppConfigStore();

  const isDataByUser = Boolean(selectedDepartment?.id);

  if (isLoading) return <SpinLoader className="h-[35rem]" />;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Rendimiento Departamentos</CardTitle>
        <CardDescription>
          {isDataByUser ? (
            <>
              Seguimiento al nivel de satisfacción al cliente alcanzado por el
              departamento [{selectedDepartment.name}] a lo largo del tiempo.
            </>
          ) : (
            <>
              Seguimiento al nivel de satisfacción al cliente alcanzado por los
              distintos departamentos a lo largo del tiempo.
            </>
          )}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div
          className="highlight-bar-charts"
          style={{ userSelect: "none", width: "100%" }}
        >
          <div className="flex gap-8">
            <div className="w-full">
              <ResponsiveContainer width="100%" height={400}>
                <LineChart syncId="anyId" data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <YAxis orientation="right" />
                  <Tooltip wrapperClassName="!bg-secondary !border-border" />
                  {selectedDepartments.items.map((department) => (
                    <Line
                      connectNulls
                      animateNewValues
                      key={department.name}
                      type="monotone"
                      dataKey={department.name}
                      stroke={department.color}
                      strokeWidth={2}
                      animationDuration={300}
                    />
                  ))}
                  {/*      <ReferenceLine stroke="red" label="0" y={0} /> */}
                </LineChart>
              </ResponsiveContainer>

              <ResponsiveContainer width="100%" height={80}>
                <LineChart
                  /*   width={500}
                    height={200} */
                  data={data}
                  syncId="anyId"
                >
                  <Line
                    type="monotone"
                    dataKey="Caka"
                    stroke="#82ca9d"
                    fill="red"
                  />
                  <Brush
                    /* className=' !fill-primary-400' */ stroke={
                      "hsl(var(--primary))"
                    }
                    fill="hsl(var(--background))"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-4">
              <ScrollArea>
                <div className="space-y-4 max-h-96">
                  {selectedDepartments.items.map((department) => {
                    const percentaje = averageSatisfaction(
                      data.map((x) => x[department.name]).filter(Boolean)
                    );

                    return (
                      <div
                        key={department.name}
                        className="flex flex-1 space-x-2.5 w-52 relative bg-card"
                      >
                        {/* CLOSE BUTTON */}
                        <div className="absolute top-0 right-1">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedDepartments({
                                items: selectedDepartments.items.filter(
                                  (x) => x.name !== department.name
                                ),
                              });
                            }}
                          >
                            <X className="size-4" />
                          </button>
                        </div>

                        <div
                          className="flex min-w-1.5 flex-col  rounded"
                          style={{
                            backgroundColor: department.color,
                          }}
                        />
                        <div className="flex flex-col">
                          <p className="font-semibold text-xl  text-ellipsis line-clamp-2">
                            {department.name}
                          </p>
                          <span>
                            {percentaje ? `${percentaje}%` : "Sin Datos"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>

              <SelectDepartment
                className="w-full"
                departments={avalaibleDepartments}
                selectedDepartments={selectedDepartments}
                onSubmitCompare={onSubmitCompare}
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

type SelectDepartmentProps = {
  onSubmitCompare: (data: FormCompareDepartments) => void;
  selectedDepartments?: FormCompareDepartments;
  departments: string[];
  className?: string;
};
const SelectDepartment: React.FC<SelectDepartmentProps> = ({
  onSubmitCompare,
  selectedDepartments,
  departments,
  className,
}) => {
  const form = useForm<FormCompareDepartments>({
    resolver: zodResolver(formCompareDepartmentsSchema),
    defaultValues: selectedDepartments,
  });

  const [open, setOpen] = useState(false);

  const onSubmit = (data: FormCompareDepartments) => {
    onSubmitCompare(data);
    setOpen(false);
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    form.setValue("items", selectedDepartments?.items || []);
  }, [selectedDepartments]);

  return (
    <Popover modal={false} open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className={cn(["text-primary gap-2 hover:underline", className])}
        >
          <Plus className="size-5" /> Comparar datos
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="items"
              render={() => (
                <FormItem>
                  <div className="mb-4">
                    <FormLabel className="text-base">Departamentos</FormLabel>
                    <FormDescription>
                      Selecciona el departamento que te gustaria comparar
                    </FormDescription>
                  </div>
                  {departments.map((department) => (
                    <FormField
                      key={department}
                      control={form.control}
                      name="items"
                      render={({ field }) => {
                        return (
                          <FormItem
                            key={department}
                            className="flex flex-row items-start space-x-3 space-y-0"
                          >
                            <FormControl>
                              <Checkbox
                                checked={
                                  field.value
                                    ? field.value.find(
                                        (value) => value.name === department
                                      ) !== undefined
                                    : undefined
                                }
                                onCheckedChange={(checked) => {
                                  return checked
                                    ? field.onChange([
                                        ...field.value,
                                        {
                                          color: COLORS_HEX[field.value.length],
                                          name: department,
                                        },
                                      ])
                                    : field.onChange(
                                        field.value?.filter(
                                          (value) => value.name !== department
                                        )
                                      );
                                }}
                              />
                            </FormControl>
                            <FormLabel className="font-normal">
                              {department}
                            </FormLabel>
                          </FormItem>
                        );
                      }}
                    />
                  ))}
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit">Confirmar</Button>
          </form>
        </Form>
      </PopoverContent>
    </Popover>
  );
};

export default LevelPerformance;
