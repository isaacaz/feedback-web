import { ContentLayout } from '@/components/admin-panel/content-layout';
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Select, SelectTrigger, SelectValue, SelectGroup, SelectContent, SelectItem, SelectLabel } from '@/components/ui/select';
import { useEffect, useMemo, useRef, useState } from 'react';
import { reportsGroup } from '../data/reports';
import { reportSchema, Report } from '../data/schema';
import { endOfMonth, startOfMonth } from 'date-fns';
import { dummyRatings } from '@/modules/ratings/data/dummy';
import { DateRangePickerDialog } from '@/components/ui/date-range-picker-dialog';
import ReportUserPerformance from '../components/user-satisfaction/report';
import ReportDepartmentPerformance from '../components/department-satisfaction/report';
import { useAbility } from '@/modules/ability/use-ability';
import { useAppConfigStore } from '@/store/use-app-config-store';
import { useRatings } from '@/modules/ratings/hooks/use-ratings';
import { usePageStore } from '@/store/use-page-store';
import EmptyData from '@/modules/shared/components/empty-data';

const ReportsPage = () => {
  const ability = useAbility()

  const { setRangeDates, selectedRangeDates: rangeDate } = usePageStore()

  const { selectedDepartment } = useAppConfigStore()

  const defaultValues = {
    report: "",
    range: rangeDate
  }

  const [report, setReport] = useState<Report>(defaultValues)

  const form = useForm<Report>({
    resolver: zodResolver(reportSchema),
    defaultValues,
    reValidateMode: "onSubmit"
  })

  const reportRef = useRef<any>()

  const onSubmit = (data: Report) => {
    setReport(data)
  }

  const ratingsQuery = useRatings({
    where: selectedDepartment?.id ? [
      {
        field: "date",
        operator: ">=",
        value: report.range.start
      },
      {
        field: "date",
        operator: "<=",
        value: report.range.end
      },
      {
        field: "idDepartment",
        operator: "==",
        value: selectedDepartment.id
      }
    ] : [
      {
        field: "date",
        operator: ">=",
        value: report.range.start
      },
      {
        field: "date",
        operator: "<=",
        value: report.range.end
      },
    ],
  }, {
    enabled: Boolean(report.report.length) && Boolean(rangeDate.start) && (Boolean(selectedDepartment.id) || ability.can("CAMBIAR", "DEPARTAMENTO"))
  })

  const data = ratingsQuery.data || []

  useEffect(() => {
    if (report.report && data.length > 0 && reportRef.current) {
      reportRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [report, data])

  const isEmptyData = !ratingsQuery.isLoading && ratingsQuery?.data?.length === 0

  const ReportComponent = () => {
    if (ratingsQuery.isPending) return null
    if (ratingsQuery.isLoading) return <ContentLayout navbar={false} title="Reportes" filled fullWidth>Loading...</ContentLayout>
    if (ratingsQuery.isError) return <ContentLayout navbar={false} title="Reportes" filled fullWidth>Error...</ContentLayout>

    if (isEmptyData) return <ContentLayout navbar={false} title="Reportes" filled ><EmptyData /></ContentLayout>

    return <>
      {!!report.report && (
        <ContentLayout navbar={false} className='mt-0'>
          <div ref={reportRef}>
            {(() => {
              switch (report.report) {
                case "user-satisfaction":
                  return <ReportUserPerformance ratings={data} />
                case "department-satisfaction":
                  return <ReportDepartmentPerformance ratings={data} />
                default:
                  return <></>
              }
            })()}
          </div>
        </ContentLayout>
      )}

    </>
  }



  return (
    <>
      <ContentLayout>
        <div className="flex flex-col items-center justify-center space-y-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Reportes</h1>
          <p className="text-gray-600 dark:text-gray-400 text-center">
            Escoge el tipo de reporte que te gustaría generar
          </p>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-6">
              <FormField
                control={form.control}
                name="report"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo de Reporte</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange} >
                      <FormControl>
                        <SelectTrigger className="w-full" id="report-type">
                          <SelectValue placeholder="Selecciona un reporte" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {
                          reportsGroup.map(group => (
                            <SelectGroup key={group.groupName}>
                              <SelectLabel className='font-bold -ml-2'>{group.groupName}</SelectLabel>
                              {
                                group.reports.filter(x => ability.can(x.can.action, x.can.module)).map(report => (
                                  <SelectItem value={report.name} key={report.name}>{report.title}</SelectItem>
                                ))
                              }
                            </SelectGroup>
                          ))
                        }
                      </SelectContent>
                    </Select>
                    <p>
                      {reportsGroup.flatMap(x => x.reports).find(report => report.name === form.getValues("report"))?.description}

                    </p>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="range"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Rango de Fechas</FormLabel>

                    <FormControl className='inline-block'>
                      <DateRangePickerDialog
                        form
                        onUpdate={(values) => {
                          form.setValue('range', {
                            start: values.range.from,
                            end: values.range.to,
                          })
                        }}
                        initialDateFrom={field.value.start}
                        initialDateTo={field.value.end}
                        align="center"
                        locale="es-ES"
                        showCompare={false}

                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-end w-full">
                <Button>Generar Reporte</Button>
              </div>
            </form>
          </Form>
        </div>

      </ContentLayout>

      <ReportComponent />

    </>
  )
}

export default ReportsPage