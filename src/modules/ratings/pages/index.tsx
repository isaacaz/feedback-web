import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ContentLayout } from "@/components/admin-panel/content-layout";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import RatingDepartmentSummary from "../components/analitycs/rating-department-summary";
import { useState } from "react";
import { endOfDay, endOfMonth, startOfDay, startOfMonth } from "date-fns";
import type { RangeDate } from "../types";
import TotalRatings from "../components/analitycs/total-ratings";
import { dummyRatings } from "../data/dummy";
import { RatingsGroupByDeparments } from "../components/analitycs/ratings-group-by-department";
import RatingRadarDepartmentSummary from "../components/analitycs/rating-radar-department-summary";
import { LevelsSummary } from "../components/analitycs/levels-summary";
import ReportsPage from "@/modules/reports/pages";
import { Link } from "react-router-dom";
import LevelPerformance from "../components/analitycs/level-performance";
import { UsersActivity } from "../components/analitycs/users/users-performance";
import { usePageStore } from "@/store/use-page-store";



export default function DashboardPage() {
  const { setRangeDates, selectedRangeDates: rangeDate } = usePageStore()

  const today = new Date();

  const data = dummyRatings.filter((rating) => {
    const { start, end } = rangeDate
    const ratingDate = rating.date;

    if (!end) {
      return ratingDate >= start
    }

    return ratingDate >= start && ratingDate <= end;
  });

  return (
    <ContentLayout title="Calificaciones" filled>
      {/*   <div className="md:hidden">
          <img
            src="/examples/dashboard-light.png"
            width={1280}
            height={866}
            alt="Dashboard"
            className="block dark:hidden"
          />
          <img
            src="/examples/dashboard-dark.png"
            width={1280}
            height={866}
            alt="Dashboard"
            className="hidden dark:block"
          />
        </div> */}
      <div className="mt-6">
        {/* <div className="border-b">
          <div className="flex h-16 items-center px-4">
            <TeamSwitcher />
            <MainNav className="mx-6" />
            <div className="ml-auto flex items-center space-x-4">
              <Search />
              <UserNav />
            </div>
          </div>
        </div> */}

        <div className="flex-1 space-y-4 ">
          <div className="flex items-center justify-between space-y-2  top-[var(--header-height)] pb-4  z-50 supports-backdrop-blur:bg-background/60 sticky w-full  y bg-background/95 backdrop-blur">
            <h2 className="text-3xl font-bold tracking-tight">Dashboard2</h2>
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
              <TabsTrigger value="reports" asChild >
                <Link to="/reports">Reportes</Link>
              </TabsTrigger>
              <TabsTrigger value="users" >
                Usuarios
              </TabsTrigger>
            </TabsList>
            <TabsContent value="general" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <TotalRatings ratings={data} />
                <LevelsSummary ratings={data} />
              </div>

              <RatingsGroupByDeparments ratings={data} />

              <div className="grid grid-cols-2 gap-4 ">
                {/* md:grid-cols-2 lg:grid-cols-4  <Card className="col-span-2">
                  <CardHeader>
                    <CardTitle>Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="pl-2">
                    <Overview />
                  </CardContent>
                </Card> */}

                <Card>
                  <CardHeader >

                    <CardTitle>Índice de Satisfacción</CardTitle>
                    <CardDescription>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vero optio nobis, vitae minus labore omnis voluptate! Autem ea facere ipsa</CardDescription>
                  </CardHeader>
                  <CardContent className="">
                    <RatingDepartmentSummary range={rangeDate} />
                  </CardContent>
                </Card>

                <RatingRadarDepartmentSummary range={rangeDate} />
              </div>
            </TabsContent>

            <TabsContent value="analytics">
              <LevelPerformance ratings={data} />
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
