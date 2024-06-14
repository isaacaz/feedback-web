import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import React, { useCallback, useMemo, useState } from 'react';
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
} from 'recharts';
import { Rating } from '../../data/schema';
import { differenceInMonths, differenceInYears, eachDayOfInterval, eachMonthOfInterval, eachYearOfInterval } from 'date-fns';
import { usePageStore } from '@/store/use-page-store';
import { groupRatingsByField } from '../../lib/group-ratings-by-deparment';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { COLORS_HEX } from '../../data/colors';


type LevelPerformanceProps = {
  ratings: Rating[]
}

type DatesConfig = {
  view: "year" | "month" | "day";
  //  dates: Date[]
}

const FormSchema = z.object({
  items: z.array(z.object({
    color: z.string(),
    name: z.string()
  })).refine((value) => value.some((item) => item), {
    message: "Debes seleccionar al menos 1.",
  }),
})

type FormValues = z.infer<typeof FormSchema>


const LevelPerformance: React.FC<LevelPerformanceProps> = ({ ratings }) => {
  const { selectedRangeDates } = usePageStore()

  const start = selectedRangeDates.start;
  const end = selectedRangeDates.end || selectedRangeDates.start;

  const monthsDifference = differenceInMonths(end, start);
  const yearsDifference = differenceInYears(end, start);

  const datesConfig = useMemo((): DatesConfig => {

    if (yearsDifference > 1) {
      return {
        view: "year",
        /* dates: eachYearOfInterval({
          start,
          end
        }) */
      }
    }

    if (monthsDifference > 2) {
      return {
        view: "month",
        /*   dates: eachMonthOfInterval({
            start,
            end
          }) */
      }
    }

    return {
      view: "day",
      /* dates: eachDayOfInterval({
        start,
        end
      }) */
    }
  }, [selectedRangeDates])

  const { view } = datesConfig;

  const groupDataByDates = Object.groupBy(ratings, (x) => {
    if (view === "year") {
      return x.date.getFullYear().toString();
    }
    if (view === "month") {
      return x.date.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
    }
    return x.date.toLocaleDateString();
  }
  );

  const averageSatisfaction = (data: any[]) => {
    console.log("🚀 ~ averageSatisfaction ~ data:", data)
    const totalSatisfaction = data.reduce((sum, obj) => sum + obj, 0);
    const average = totalSatisfaction / data.length;
    return Number(average.toFixed(0))
  }


  const departments = useMemo(() => {
    const departments = new Set<string>();
    ratings.forEach(rating => departments.add(rating.departmentName));
    return Array.from(departments);
  }, [])

  const [selectedDepartments, setSelectedDepartments] = useState<FormValues>({
    items: departments.length > 0 ? [{
      color: COLORS_HEX[0],
      name: departments[0]
    }] : []
  })

  const onSubmitCompare = (data: FormValues) => {
    setSelectedDepartments(data)
  }


  const data = Object.entries(groupDataByDates).sort((a, b) => a[0].localeCompare(b[0])).map(([date, ratings = []]) => {

    const item: any = {}

    /*  departments.forEach(department => {
       item[department] = 0;
     });
  */
    const group = groupRatingsByField(ratings, (x) => x.departmentName)
    group.forEach((x) => {
      /*  if (departments.includes(x.name)) { */
      item[x.name] = x.satisfaction
      /*    } */
    })

    return {
      name: date,
      ...item
    }
  })
  console.log("🚀 ~ data ~ data:", data)
  const SelectDepartment = () => {
    const form = useForm<FormValues>({
      resolver: zodResolver(FormSchema),
      defaultValues: selectedDepartments
    })

    const [open, setOpen] = useState(false)

    const onSubmit = (data: FormValues) => {
      onSubmitCompare(data)
      setOpen(false)
    }
    return <Popover modal open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" className='text-primary gap-2 hover:underline'><Plus className='size-5' /> Comparar datos</Button>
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
                                checked={field.value ? field.value.find((value) => value.name === department) !== undefined : undefined}
                                onCheckedChange={(checked) => {
                                  return checked
                                    ? field.onChange([...field.value, {
                                      color: COLORS_HEX[field.value.length],
                                      name: department
                                    }])
                                    : field.onChange(
                                      field.value?.filter(
                                        (value) => value.name !== department
                                      )
                                    )
                                }}
                              />
                            </FormControl>
                            <FormLabel className="font-normal">
                              {department}
                            </FormLabel>
                          </FormItem>
                        )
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
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Rendimiento Departamentos</CardTitle>
        <CardDescription>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione repudiandae tenetur inventore deserunt, voluptatem cupiditate eius odit, totam recusandae hic repellendus mollitia dolorum asperiores quisquam quidem numquam facilis consectetur! Consectetur!</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="highlight-bar-charts" style={{ userSelect: 'none', width: '100%' }}>
          {/*  <button type="button" className="btn update" onClick={zoomOut}>
            Zoom Out
          </button> */}

          <div className='flex gap-8'>
            <div className='w-full'>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart
                  syncId="anyId"
                  height={400}
                  data={data}
                // onMouseDown={(e) => setState((prevState: any) => ({ ...prevState, refAreaLeft: e.activeLabel }))}
                //onMouseMove={(e) => state.refAreaLeft && setState((prevState: any) => ({ ...prevState, refAreaRight: e.activeLabel }))}
                //onMouseUp={zoom}

                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name"
                  // domain={[left, right]}
                  />
                  <YAxis
                  // domain={[bottom, top]}

                  />
                  <YAxis orientation="right"
                  //domain={[bottom2, top2]}
                  />
                  <Tooltip />
                  {selectedDepartments.items.map((department) => (
                    <Line connectNulls animateNewValues key={department.name} type="monotone" dataKey={department.name} stroke={department.color} strokeWidth={2} animationDuration={300} />
                  ))}
                  {/*      <ReferenceLine stroke="red" label="0" y={0} /> */}
                </LineChart>
              </ResponsiveContainer>

              <ResponsiveContainer width="100%" height={40}>
                <LineChart
                  width={500}
                  height={200}
                  data={data}
                  syncId="anyId"

                >

                  <Line type="monotone" dataKey="Caka" stroke="#82ca9d" fill="#82ca9d" />
                  <Brush />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className='space-y-4'>

              {selectedDepartments.items.map((department) => {
                const percentaje = averageSatisfaction(data.map(x => x[department.name]).filter(Boolean))

                return <div key={department.name} className="flex flex-1 space-x-2.5 w-52">
                  <div className="flex w-1.5 flex-col  rounded" style={{
                    backgroundColor: department.color
                  }} />
                  <div className="flex flex-col">
                    <p className='font-semibold text-xl'>{department.name}</p>
                    <span>{percentaje ? `${percentaje}%` : "Sin Datos"}</span>
                  </div>
                </div>
              })}

              <SelectDepartment />


            </div>
          </div>




        </div>
      </CardContent>
    </Card>
  );
};

export default LevelPerformance;
