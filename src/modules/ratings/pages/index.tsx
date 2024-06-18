import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ContentLayout } from "@/components/admin-panel/content-layout";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import RatingDepartmentSummary from "../components/analitycs/rating-department-summary";
import TotalRatings from "../components/analitycs/total-ratings";
import { dummyRatings } from "../data/dummy";
import { RatingsGroupByDeparments } from "../components/analitycs/ratings-group-by-department";
import { RatingRadarDepartmentSummary } from "../components/analitycs/rating-radar-department-summary";
import { LevelsSummary } from "../components/analitycs/levels-summary";
import { Link } from "react-router-dom";
import LevelPerformance from "../components/analitycs/level-performance";
import { UsersActivity } from "../components/analitycs/users/users-performance";
import { usePageStore } from "@/store/use-page-store";
import UserPerformanceCompare from "../components/analitycs/users/users-performance-compare";
import { Can } from "@/modules/ability/can";
import { useAbility } from "@/modules/ability/use-ability";
import { useAuth } from "@/modules/auth/hooks/use-auth";
import { useAppConfigStore } from "@/store/use-app-config-store";

export default function DashboardPage() {
  const { setRangeDates, selectedRangeDates: rangeDate } = usePageStore()
  const { selectedDepartment } = useAppConfigStore()

  const { user } = useAuth()

  const ability = useAbility()
  console.log("🚀 ~ data ~ selectedDepartment:", selectedDepartment)

  const data = dummyRatings.filter((rating) => {
    const { start, end } = rangeDate
    const ratingDate = rating.date;

    if (!end) {
      return ratingDate >= start && (!selectedDepartment?.id || rating.idDepartment === selectedDepartment.id)
    }

    return (ratingDate >= start && ratingDate <= end) && (!selectedDepartment?.id || rating.idDepartment === selectedDepartment.id)
  });

  return (
    <ContentLayout title="Calificaciones" filled fullWidth>
      <div className="mt-6">
        <div className="flex-1 space-y-4 ">
          <div className="flex items-center justify-between space-y-2  top-[var(--header-height)] pb-4  z-50 supports-backdrop-blur:bg-background/60 sticky w-full  y bg-background/95 backdrop-blur">
            <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
            <div className="flex items-center space-x-2">
              <DateRangePicker
                onUpdate={(values) => {
                  setRangeDates({
                    start: values.range.from,
                    end: values.range.to,
                  })
                }}
                initialDateFrom={rangeDate.start}
                initialDateTo={rangeDate.end}
                align="end"
                locale="es-ES"
                showCompare={false}
              />
            </div>
          </div>

          <Tabs defaultValue="general" className="space-y-4">
            <TabsList>
              <TabsTrigger value="general">General</TabsTrigger>

              <TabsTrigger value="analytics">
                Analiticas
              </TabsTrigger>

              <TabsTrigger value="users" >
                Usuarios
              </TabsTrigger>

              <TabsTrigger value="reports" asChild >
                <Link to="/reports">Reportes</Link>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <TotalRatings ratings={data} />
                <LevelsSummary ratings={data} />
              </div>

              <RatingsGroupByDeparments ratings={data} />
              <Can I="VER_ANALITICAS_GENERAL" a="DASHBOARD">
                <div className="grid md:grid-cols-2 gap-4 ">
                  <RatingDepartmentSummary ratings={data} />

                  <RatingRadarDepartmentSummary ratings={data} />
                </div>
              </Can>

            </TabsContent>

            <TabsContent value="analytics" className="space-y-4">
              <Can I="VER_ANALITICAS_GENERAL" a="DASHBOARD" >
                <LevelPerformance ratings={data} />
              </Can>

              <UserPerformanceCompare ratings={data} />
            </TabsContent>

            <TabsContent value="users">
              <UsersActivity ratings={data} />
            </TabsContent>


          </Tabs>
        </div>
      </div>
    </ContentLayout>
  );
}
