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
import { SatisfactionGral } from "../components/analitycs/satisfaction-gral";
import CardsGral from "../components/analitycs/cards-gral";
import { useRatings } from "../hooks/use-ratings";
import { RatingsGroupByUsers } from "../components/analitycs/ratings-group-by-user";
import BaseCard from "@/modules/shared/components/base-card";
import EmptyData from "@/modules/shared/components/empty-data";
import SatisfactionAvg from "../components/analitycs/cards/satisfaction-avg";
import MaxLevelVoted from "../components/analitycs/cards/max-level-voted";
import VotingAvg from "../components/analitycs/cards/voting-avg";
import DevicesOnline from "../components/analitycs/cards/devices-online";

export default function DashboardPage() {
  const { setRangeDates, selectedRangeDates: rangeDate } = usePageStore();
  const { selectedDepartment } = useAppConfigStore();

  const ability = useAbility();

  const ratingsQuery = useRatings(
    {
      where: selectedDepartment?.id
        ? [
            {
              field: "date",
              operator: ">=",
              value: rangeDate.start,
            },
            {
              field: "date",
              operator: "<=",
              value: rangeDate.end,
            },
            {
              field: "idDepartment",
              operator: "==",
              value: selectedDepartment.id,
            },
          ]
        : [
            {
              field: "date",
              operator: ">=",
              value: rangeDate.start,
            },
            {
              field: "date",
              operator: "<=",
              value: rangeDate.end,
            },
          ],
    },
    {
      enabled:
        Boolean(rangeDate.start) &&
        (Boolean(selectedDepartment.id) ||
          ability.can("CAMBIAR", "DEPARTAMENTO")),
    }
  );

  const isLoading = ratingsQuery.isLoading;
  const data = ratingsQuery.data || [];

  const emptyContent = !isLoading && data.length === 0;

  const isDepartmentSelected = Boolean(selectedDepartment?.id);

  const departmentsWithoutRepeat = data
    .map((x) => x.departmentName)
    .filter((value, index, self) => self.indexOf(value) === index);

  if (ratingsQuery.isError)
    return (
      <ContentLayout title="Calificaciones" filled fullWidth>
        Error...
      </ContentLayout>
    );

  return (
    <ContentLayout title="Calificaciones" filled fullWidth>
      <div className="mt-6">
        <div className="flex-1 space-y-4 ">
          <div className="flex items-center justify-between space-y-2  top-[var(--header-height)] pb-4  z-50 supports-backdrop-blur:bg-background/60 sticky w-full  y bg-background/95 backdrop-blur">
            <h2 className="text-3xl font-bold tracking-tight">
              {isDepartmentSelected ? (
                <>Dashboard - {selectedDepartment.name ?? ""}</>
              ) : (
                <>Dashboard General</>
              )}
            </h2>
            <div className="flex items-center space-x-2">
              <DateRangePicker
                onUpdate={(values) => {
                  setRangeDates({
                    start: values.range.from,
                    end: values.range.to,
                  });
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

              <TabsTrigger value="analytics">Analiticas</TabsTrigger>

              <TabsTrigger value="users">Usuarios</TabsTrigger>

              <TabsTrigger value="reports" asChild>
                <Link to="/reports">Reportes</Link>
              </TabsTrigger>
            </TabsList>

            {!emptyContent ? (
              <>
                <TabsContent value="general" className="space-y-4">
                  <div className="grid  gap-6 sm:grid-cols-1  xl:grid-cols-4">
                    <SatisfactionAvg ratings={data} isLoading={isLoading} />
                    <MaxLevelVoted ratings={data} isLoading={isLoading} />
                    <VotingAvg ratings={data} isLoading={isLoading} />
                    <DevicesOnline />
                  </div>
                  {/* <CardsGral /> */}
                  {/*   <div className="grid md:grid-cols-2 gap-4">
                <SatisfactionGral ratings={data} />
                <SatisfactionGral ratings={data} />

              </div> */}

                  <div className="grid md:grid-cols-2 gap-4">
                    <TotalRatings ratings={data} isLoading={isLoading} />
                    <LevelsSummary ratings={data} isLoading={isLoading} />
                  </div>

                  <RatingsGroupByDeparments
                    ratings={data}
                    isLoading={isLoading}
                  />

                  {/* <RatingsGroupByUsers ratings={data} /> */}

                  {/* <Can I="VER_ANALITICAS_GENERAL" a="DASHBOARD">
                {!selectedDepartment?.id && <div className="grid md:grid-cols-2 gap-4 ">
                  <RatingDepartmentSummary ratings={data} />

                  <RatingRadarDepartmentSummary ratings={data} />
                </div>}
              </Can> */}

                  <div className="grid md:grid-cols-2 gap-4 ">
                    <RatingDepartmentSummary
                      ratings={data}
                      isLoading={isLoading}
                    />

                    <RatingRadarDepartmentSummary
                      ratings={data}
                      isLoading={isLoading}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="analytics" className="space-y-4">
                  <Can I="VER_ANALITICAS_GENERAL" a="DASHBOARD">
                    <LevelPerformance ratings={data} isLoading={isLoading} />
                  </Can>

                  <UserPerformanceCompare
                    ratings={data}
                    isLoading={isLoading}
                  />
                </TabsContent>

                <TabsContent value="users">
                  <UsersActivity ratings={data} />
                </TabsContent>
              </>
            ) : (
              <EmptyData className="h-[50vh]" />
            )}
          </Tabs>
        </div>
      </div>
    </ContentLayout>
  );
}
