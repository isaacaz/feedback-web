import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import React, { useEffect, useMemo, useState } from "react";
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
  formCompareUsersSchema,
  type Rating,
  type FormCompareUsers,
} from "../../../data/schema";
import { usePageStore } from "@/store/use-page-store";
import { groupRatingsByField } from "../../../lib/group-ratings-by-deparment";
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
import { COLORS_HEX } from "../../../data/colors";
import { getDatesConfig } from "../../../lib/get-dates-config";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import SpinLoader from "@/modules/shared/components/spin-loader";
import { useAppConfigStore } from "@/store/use-app-config-store";

type UserPerformanceProps = {
  ratings: Rating[];
  isLoading?: boolean;
};

const averageSatisfaction = (data: any[]) => {
  const totalSatisfaction = data.reduce((sum, obj) => sum + obj, 0);
  const average = totalSatisfaction / data.length;
  return Number(average.toFixed(0));
};

const UserPerformanceCompare: React.FC<UserPerformanceProps> = ({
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

  const onSubmitCompare = (data: FormCompareUsers) => {
    const newData = data.items.map((item, index) => {
      return {
        ...item,
        color: COLORS_HEX[index],
      };
    });
    setSelectedUsers({ items: newData });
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

  const avalaibleUsers = useMemo(() => {
    const users = new Set<string>();
    ratings.forEach((rating) => users.add(rating.userName));
    return Array.from(users);
  }, [ratings]);

  const [selectedUsers, setSelectedUsers] = useState<FormCompareUsers>({
    items:
      avalaibleUsers.length > 0
        ? Array(Math.min(5, avalaibleUsers.length))
            .fill(0)
            .map((val, index) => ({
              color: COLORS_HEX[index],
              name: avalaibleUsers[index],
            }))
        : [],
  });

  const newData = dates.map((date) => {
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
      const group = groupRatingsByField(ratings, (x) => x.userName);

      group.forEach((x) => {
        /*  if (users.includes(x.name)) { */
        item[x.name] = x.satisfaction;
        /*    } */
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
        <CardTitle>Rendimiento Usuarios</CardTitle>
        <CardDescription>
          {isDataByUser ? (
            <>
              Seguimiento a la satisfacción al cliente correspondiente a los
              usuarios miembros del departamento: [{selectedDepartment.name}].
            </>
          ) : (
            <>
              Seguimiento a la satisfacción al cliente correspondiente a los
              usuarios de todos los departamentos.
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
                <LineChart syncId="anyId" data={newData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <YAxis orientation="right" />
                  <Tooltip wrapperClassName="!bg-secondary !border-border" />
                  {selectedUsers.items.map((user) => (
                    <Line
                      connectNulls
                      animateNewValues
                      key={user.name}
                      type="monotone"
                      dataKey={user.name}
                      stroke={user.color}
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
                  data={newData}
                  syncId="anyId"
                >
                  <Line
                    type="monotone"
                    dataKey="Caka"
                    stroke="#82ca9d"
                    fill="#82ca9d"
                  />
                  <Brush
                    stroke={"hsl(var(--primary))"}
                    fill="hsl(var(--background))"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-4">
              <ScrollArea>
                <div className="space-y-4 max-h-96 pr-3">
                  {selectedUsers.items.map((user) => {
                    const percentaje = averageSatisfaction(
                      newData.map((x) => x[user.name]).filter(Boolean)
                    );

                    return (
                      <div
                        key={user.name}
                        className="flex flex-1 space-x-2.5 w-52 relative"
                      >
                        {/* CLOSE BUTTON */}
                        <div className="absolute top-0 right-1">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedUsers({
                                items: selectedUsers.items.filter(
                                  (x) => x.name !== user.name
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
                            backgroundColor: user.color,
                          }}
                        />
                        <div className="flex flex-col">
                          <p className="font-semibold text-xl  text-ellipsis line-clamp-2">
                            {user.name}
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

              <SelectUser
                className="w-full"
                users={avalaibleUsers}
                selectedUsers={selectedUsers}
                onSubmitCompare={onSubmitCompare}
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

type SelectUserProps = {
  onSubmitCompare: (data: FormCompareUsers) => void;
  selectedUsers?: FormCompareUsers;
  users: string[];
  className?: string;
};
const SelectUser: React.FC<SelectUserProps> = ({
  onSubmitCompare,
  selectedUsers,
  users,
  className,
}) => {
  const form = useForm<FormCompareUsers>({
    resolver: zodResolver(formCompareUsersSchema),
    defaultValues: selectedUsers,
  });

  const [open, setOpen] = useState(false);

  const onSubmit = (data: FormCompareUsers) => {
    onSubmitCompare(data);
    setOpen(false);
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    form.setValue("items", selectedUsers?.items || []);
  }, [selectedUsers]);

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
                      Selecciona el usuario que te gustaria comparar
                    </FormDescription>
                  </div>

                  <ScrollArea>
                    <div className="max-h-96 space-y-2">
                      {users
                        .toSorted((a, b) => a.localeCompare(b))
                        .map((user) => (
                          <FormField
                            key={user}
                            control={form.control}
                            name="items"
                            render={({ field }) => {
                              return (
                                <FormItem
                                  key={user}
                                  className="flex flex-row items-start space-x-3 space-y-0"
                                >
                                  <FormControl>
                                    <Checkbox
                                      checked={
                                        field.value
                                          ? field.value.find(
                                              (value) => value.name === user
                                            ) !== undefined
                                          : undefined
                                      }
                                      onCheckedChange={(checked) => {
                                        return checked
                                          ? field.onChange([
                                              ...field.value,
                                              {
                                                color:
                                                  COLORS_HEX[
                                                    field.value.length
                                                  ],
                                                name: user,
                                              },
                                            ])
                                          : field.onChange(
                                              field.value?.filter(
                                                (value) => value.name !== user
                                              )
                                            );
                                      }}
                                    />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    {user}
                                  </FormLabel>
                                </FormItem>
                              );
                            }}
                          />
                        ))}
                    </div>
                  </ScrollArea>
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

export default UserPerformanceCompare;
