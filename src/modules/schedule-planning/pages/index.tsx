import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { ContentLayout } from "@/components/admin-panel/content-layout";
import { DateRangePicker } from "@/components/ui/date-range-picker";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
//import { Calendar } from "@/components/ui/calendar";
import { DateRange } from "react-day-picker";
import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

import { AlertCircle } from "lucide-react";
import { DateRangePicker2 } from "@/components/ui/date-range-picker-2";
import { useSchedulePlannings } from "../hooks/use-schedule-planning";
import { Heading } from "@/components/ui/heading";
import { Separator } from "@/components/ui/separator";
import { DataTable } from "../components/table/data-table";
import { columns } from "../components/table/columns";
import { usePageStore } from "@/store/use-page-store";
import { Calendar, dateFnsLocalizer } from 'react-big-calendar'
import format from 'date-fns/format'
import parse from 'date-fns/parse'
import startOfWeek from 'date-fns/startOfWeek'
import getDay from 'date-fns/getDay'
import es from 'date-fns/locale/es'
import { BigCalendar } from "@/components/ui/big-calendar";
//import "react-big-calendar/lib/css/react-big-calendar.css"

const Xd = () => {
  return <div>Xd</div>;
};

/* export default function SchedulingPlanningPage() {
  const { selectedDepartment } = usePageStore()
  const schedulePlanningsQuery = useSchedulePlannings({
    where: [
      {
        field: "idDepartment",
        operator: "==",
        value: selectedDepartment.id
      },
    ],
  });

  const schedulePlannings = schedulePlanningsQuery.data ?? [];

  return (
    <ContentLayout title="Planificacion HOrarios" breadcrumbItems={[]}>
      <div className="flex flex-col gap-5 ">
        <div className="flex items-start justify-between">
          <Heading
            title={`Planificacion de Horarios ${schedulePlannings.length}`}
            description="Listado de planificaciones de horarios"
          />
        </div>

        <Separator />

        <DataTable data={schedulePlannings} columns={columns} />
      </div>
    </ContentLayout>
  );
}
 */


export default function SchedulingPlanningPage() {
  return (
    <ContentLayout classNameContainer="h-[calc(100vh-var(--header-height))]">
      <BigCalendar
        events={[
          {
            title: 'My event',
            start: new Date(),
            end: new Date(new Date().setHours(new Date().getHours() + 1)),
          },
          {
            title: 'All Day',
            start: new Date(),
            end: new Date(new Date().setHours(new Date().getHours() + 2)),
          },
          /* {
            title: 'All Day Event very long title',
            start: new Date(),
            end: new Date(new Date().setHours(new Date().getHours() + 3)),
          }, {
            title: 'All Day Event very long title',
            start: new Date(),
            end: new Date(new Date().setHours(new Date().getHours() + 4)),
          }, {
            title: 'All Day Event very long title',
            start: new Date(),
            end: new Date(new Date().setHours(new Date().getHours() + 5)),
          }, {
            title: 'All Day Event very long title',
            start: new Date(),
            end: new Date(new Date().setHours(new Date().getHours() + 6)),
          }, {
            title: 'All Day Event very long title',
            start: new Date(),
            end: new Date(new Date().setHours(new Date().getHours() + 7)),
          }, {
            title: 'All Day Event very long title',
            start: new Date(),
            end: new Date(new Date().setHours(new Date().getHours() + 8)),
          }, {
            title: 'All Day Event very long title',
            start: new Date(),
            end: new Date(new Date().setHours(new Date().getHours() + 9)),
          }, {
            title: 'All Day Event very long title',
            start: new Date(),
            end: new Date(new Date().setHours(new Date().getHours() + 10)),
          }, {
            title: 'All Day Event very long title',
            start: new Date(),
            end: new Date(new Date().setHours(new Date().getHours() + 11)),
          } */
        ]}
        popup
      />
    </ContentLayout>
  )
}