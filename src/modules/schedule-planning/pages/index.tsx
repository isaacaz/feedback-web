import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { MainNav } from "../components/main-nav";
import { Overview } from "../components/analitycs/overview";
import { RecentSales } from "../components/analitycs/recent-sales";
import { Search } from "../components/search";
import TeamSwitcher from "../components/team-switcher";
import { UserNav } from "../components/user-nav";
import { ContentLayout } from "@/components/admin-panel/content-layout";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import RatingDepartmentSummary from "../components/analitycs/rating-department-summary";

export default function DashboardPage() {
  return (
    <ContentLayout title="Calificaciones">
      <DateRangePicker
        onUpdate={(values) => console.log(values)}
        initialDateFrom="2023-01-01"
        initialDateTo="2023-12-31"
        align="end"
        locale="es-ES"
        showCompare={false}
        popover={false}
      />
    </ContentLayout>
  );
}
