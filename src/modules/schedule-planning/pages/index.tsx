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
import { Calendar } from "@/components/ui/calendar";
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

const Xd = () => {
  return <div>Xd</div>;
};

export default function SchedulingPlanningPage() {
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
