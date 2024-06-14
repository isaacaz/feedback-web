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


const ReportsPage = () => {
  const today = new Date();

  const defaultValues = {
    report: "",
    range: {
      start: startOfMonth(today),
      end: endOfMonth(today),
    }
  }

  const [report, setReport] = useState<Report>(defaultValues)

  const form = useForm<Report>({
    resolver: zodResolver(reportSchema),
    defaultValues,
    reValidateMode: "onSubmit"
  })

  const reportRef = useRef<any>()
  /*
 async function export_data() {
   const XLSX = await import("xlsx");



 const prez = raw_data.filter((row: any) => row.terms.some((term: any) => term.type === "prez"));

   prez.forEach(row => row.start = row.terms.find((term: any) => term.type === "prez").start);
   prez.sort((l, r) => l.start.localeCompare(r.start));

   const rows = prez.map(row => ({
     name: row.name.first + " " + row.name.last,
     birthday: row.bio.birthday
   }));


   const worksheet = XLSX.utils.json_to_sheet(rows);

   const workbook = XLSX.utils.book_new();
   XLSX.utils.book_append_sheet(workbook, worksheet, "Dates");

   XLSX.utils.sheet_add_aoa(worksheet, [["Name", "Birthday"]], { origin: "A1" });


   const max_width = rows.reduce((w, r) => Math.max(w, r.name.length), 10);
   worksheet["!cols"] = [{ wch: max_width }];


   const worksheet = XLSX.utils.table_to_sheet(ref.current)

   const workbook = XLSX.utils.book_new();
   XLSX.utils.book_append_sheet(workbook, worksheet, "Dates");

   XLSX.writeFile(workbook, "Presidents.xlsx", { compression: true });
 } */

  const onSubmit = (data: Report) => {
    setReport(data)
  }

  const data = useMemo(() => {
    if (!report.report) return []

    const rangeDate = report.range

    return dummyRatings.filter((rating) => {
      const { start, end } = rangeDate
      const ratingDate = rating.date;

      if (!end) {
        return ratingDate >= start
      }

      return ratingDate >= start && ratingDate <= end;
    });
  }, [report])

  useEffect(() => {
    if (report.report && data.length > 0 && reportRef.current) {
      reportRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [report, data])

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
                                group.reports.map(report => (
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
  )
}

export default ReportsPage