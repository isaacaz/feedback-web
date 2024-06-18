import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2Icon, CheckCircle, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge"
import type { Rating } from "@/modules/ratings/data/schema";
import { Tracker } from "@/components/ui/tracker";
import { usePageStore } from "@/store/use-page-store";
import { differenceInMonths, differenceInYears, eachDayOfInterval, eachMonthOfInterval, eachYearOfInterval } from "date-fns";
import { groupRatingsByField } from "@/modules/ratings/lib/group-ratings-by-deparment";
import { forwardRef, useMemo, useState } from "react";
import { Virtuoso } from 'react-virtuoso'
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { CheckIcon, PlusCircledIcon } from "@radix-ui/react-icons";

type Props = {
  ratings: Rating[]
}

type DatesConfig = {
  view: "year" | "month" | "day";
  dates: Date[]
}

const categories = [
  {
    label: "Destacable"
  },
  {
    label: "Aceptable"
  },
  {
    label: "Mejorable"
  }
]

type FilterConfig = {
  name: string;
  categories: string[]
}

export const UsersActivity: React.FC<Props> = ({ ratings }) => {
  const groupData = Object.groupBy(ratings, (rating) => `${rating.userName}|${rating.departmentName}`);
  const [filter, setFilter] = useState<FilterConfig>({
    name: '',
    categories: []
  })

  const { selectedRangeDates } = usePageStore()

  const start = selectedRangeDates.start;
  const end = selectedRangeDates.end || selectedRangeDates.start;

  const monthsDifference = differenceInMonths(end, start);
  const yearsDifference = differenceInYears(end, start);

  const datesConfig = useMemo((): DatesConfig => {

    if (yearsDifference > 1) {
      return {
        view: "year",
        dates: eachYearOfInterval({
          start,
          end
        })
      }
    }

    if (monthsDifference > 2) {
      return {
        view: "month",
        dates: eachMonthOfInterval({
          start,
          end
        })
      }
    }

    return {
      view: "day",
      dates: eachDayOfInterval({
        start,
        end
      })
    }
  }, [selectedRangeDates])

  const { view } = datesConfig

  const data = Object.entries(groupData).sort((a, b) => a[0].localeCompare(b[0]));

  const filterData = useMemo(() => {
    if (!filter.name && !filter.categories.length) return data;

    let filtered = data.filter(([key]) => {
      const name = key.split("|")[0];
      return name.toLowerCase().includes(filter.name.toLowerCase())
    })

    if (filter.categories.length) {
      filtered = filtered.filter(([key, ratings = []]) => {
        const group = groupRatingsByField(ratings, (x) => {
          if (view === "year") {
            return x.date.getFullYear().toString();
          }
          if (view === "month") {
            return x.date.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
          }
          return x.date.toLocaleDateString();
        })

        const totalSatisfaction = group.reduce((sum, obj) => sum + obj.satisfaction, 0);
        const average = totalSatisfaction / group.length;

        if (filter.categories.includes("Destacable") && average > 60) return true;
        if (filter.categories.includes("Aceptable") && average >= 40 && average <= 60) return true;
        if (filter.categories.includes("Mejorable") && average < 40) return true;
        return false;
      })
    }




    return filtered

  }, [data])

  /*  const gridComponents = {
     List: forwardRef(({ style, children, ...props }, ref) => (
       <div
         ref={ref}
         {...props}
         style={{
           display: "flex",
           flexWrap: "wrap",
           ...style,
         }}
       >
         {children}
       </div>
     )),
     Item: ({ children, ...props }) => (
       <div
         {...props}
         style={{
           padding: "0.5rem",
           width: "33%",
           display: "flex",
           flex: "none",
           alignContent: "stretch",
           boxSizing: "border-box",
         }}
       >
         {children}
       </div>
     )
   } */

  return (
    <div className="space-y-4">
      {/* <Virtuoso
        components={gridComponents}
        style={{
          height: "100vh"
        }}
        //className="flex flex-wrap gap-2"
        //cols={2}
        totalCount={data.length}
        itemContent={index => <div className="flex-1">
          <UserDisplay ratings={data[index][1] ?? []} datesConfig={datesConfig} />
        </div>}
      /> */}

      <div className="flex gap-4">
        <Input
          placeholder="Buscar..."
          onChange={(event) =>
            setFilter((prev) => ({
              ...prev,
              name: event.target.value
            })
            )
          }
          name="name"
          className="h-8 w-full lg:w-[250px]"
        />

        <>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 border-dashed">
                <PlusCircledIcon className="mr-2 h-4 w-4" />
                Clasificación
                {filter.categories.length > 0 && (
                  <>
                    <Separator orientation="vertical" className="mx-2 h-4" />
                    <Badge
                      variant="secondary"
                      className="rounded-sm px-1 font-normal lg:hidden"
                    >
                      {filter.categories.length}
                    </Badge>
                    <div className="hidden space-x-1 lg:flex">
                      {filter.categories.length > 2 ? (
                        <Badge
                          variant="secondary"
                          className="rounded-sm px-1 font-normal"
                        >
                          {filter.categories.length} selected
                        </Badge>
                      ) : (
                        filter.categories
                          //.filter((option) => selectedValues.has(option.value))
                          .map((option) => (
                            <Badge
                              variant="secondary"
                              key={option}
                              className="rounded-sm px-1 font-normal"
                            >
                              {option}
                            </Badge>
                          ))
                      )}
                    </div>
                  </>
                )}
              </Button>
            </PopoverTrigger>

            <PopoverContent className="w-[200px] p-0" align="start">
              <Command>
                <CommandInput placeholder={"Buscar"} />
                <CommandList>
                  <CommandEmpty>No results found.</CommandEmpty>
                  <CommandGroup>
                    <CommandList>
                      {categories.map((option) => {
                        const isSelected = filter.categories.includes(option.label)
                        return (
                          <CommandItem
                            key={option.label}
                            onSelect={() => {
                              if (isSelected) {
                                setFilter((prev) => ({
                                  ...prev,
                                  categories: prev.categories.filter((x) => x !== option.label)
                                }))
                              } else {
                                setFilter((prev) => ({
                                  ...prev,
                                  categories: [...prev.categories, option.label]
                                }))
                              }

                            }}
                          >
                            <div
                              className={cn(
                                "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                                isSelected
                                  ? "bg-primary text-primary-foreground"
                                  : "opacity-50 [&_svg]:invisible"
                              )}
                            >
                              <CheckIcon className={cn("h-4 w-4")} />
                            </div>
                            {/*    {option.icon && (
                              <option.icon className="mr-2 h-4 w-4 text-muted-foreground" />
                            )} */}
                            <span>{option.label}</span>
                          </CommandItem>
                        );
                      })}
                    </CommandList>
                  </CommandGroup>
                  {filter.categories.length > 0 && (
                    <>
                      <CommandSeparator />
                      <CommandGroup>
                        <CommandItem
                          onSelect={() => setFilter((prev) => ({ ...prev, categories: [] }))}
                          className="justify-center text-center"
                        >
                          Limpiar Filtros
                        </CommandItem>
                      </CommandGroup>
                    </>
                  )}
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </>
      </div >

      <ul className="flex flex-wrap gap-2">
        {filterData.map(([userName, ratings = []]) => (
          <li key={userName} className="basis-96 flex-1">
            <UserDisplay ratings={ratings} datesConfig={datesConfig} />
          </li>
        ))}
      </ul>
    </div >
  )
}

type UserDisplayProps = {
  ratings: Rating[];
  datesConfig: DatesConfig
}
const UserDisplay: React.FC<UserDisplayProps> = ({ ratings, datesConfig }) => {
  const departement = ratings[0].departmentName;
  const userName = ratings[0].userName;

  const { view, dates } = datesConfig;

  const groupData = groupRatingsByField(ratings, (x) => {
    if (view === "year") {
      return x.date.getFullYear().toString();
    }
    if (view === "month") {
      return x.date.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
    }
    return x.date.toLocaleDateString();
  }
  );

  const averageSatisfaction = useMemo(() => {
    const totalSatisfaction = groupData.reduce((sum, obj) => sum + obj.satisfaction, 0);
    const average = totalSatisfaction / groupData.length;
    return Number(((average / 100) * 100).toFixed(0));
  }, [groupData])

  const data = dates.map((date) => {
    const rating = groupData.find((rating) => {
      if (view === "year") {
        return rating.name === date.getFullYear().toString();
      }
      if (view === "month") {
        return rating.name === date.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
      }
      return rating.name === date.toLocaleDateString();
    });

    let tooltip = date.toLocaleDateString();

    if (view === "year") tooltip = date.getFullYear().toString();
    if (view === "month") tooltip = date.toLocaleDateString("es-ES", { month: "long", year: "numeric" });

    tooltip += ` - ${rating?.satisfaction || 0}%`;

    let color = "bg-gray-500"

    if (!rating) return { color, tooltip };

    if (rating.satisfaction >= 60) color = "bg-emerald-500";
    else if (rating.satisfaction >= 40) color = "bg-yellow-500";
    else color = "bg-red-500";

    return { color, tooltip, satisfaction: rating.satisfaction }
  });

  return (
    <Card>
      <CardHeader >
        <div className="flex flex-1 space-x-2.5">
          <div className={cn([
            "flex w-1.5 flex-col rounded",
            averageSatisfaction > 60 && "bg-emerald-500",
            averageSatisfaction >= 40 && averageSatisfaction <= 60 && "bg-yellow-500",
            averageSatisfaction < 40 && "bg-red-500"
          ])} />
          <div className="flex flex-col">
            <div className={cn([
              " flex gap-2 items-center",
              averageSatisfaction > 60 && "text-emerald-500",
              averageSatisfaction >= 40 && averageSatisfaction <= 60 && "text-yellow-500",
              averageSatisfaction < 40 && "text-red-500"
            ])}>
              <CheckCircle2 className=" size-5" />
              {averageSatisfaction > 60 && "Destacable"}
              {averageSatisfaction >= 40 && averageSatisfaction <= 60 && "Aceptable"}
              {averageSatisfaction < 40 && "Mejorable"}
            </div>
            <p>{userName}</p>

            <div className="flex mt-2">
              <Badge variant={"secondary"} className="  rounded-md text-muted-foreground flex items-center gap-2">
                <Building2Icon className="size-4" /> {departement}
              </Badge>
            </div>
          </div>
        </div>

      </CardHeader>

      <CardContent>
        <p className="text-tremor-default flex items-center justify-between">
          <span className="text-tremor-content-strong dark:text-dark-tremor-content-strong font-medium">Satisfacción</span>
          <span className="text-tremor-content dark:text-dark-tremor-content">{averageSatisfaction}%</span>
        </p>
        <Tracker data={data} className="mt-2 gap-0.5" />
      </CardContent>
    </Card>
  )
}
