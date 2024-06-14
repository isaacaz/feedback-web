import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2Icon, CheckCircle, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge"
import type { Rating } from "@/modules/ratings/data/schema";
import { Tracker } from "@/components/ui/tracker";
import { usePageStore } from "@/store/use-page-store";
import { differenceInMonths, differenceInYears, eachDayOfInterval, eachMonthOfInterval, eachYearOfInterval } from "date-fns";
import { groupRatingsByFieldOld, groupRatingsByField } from "@/modules/ratings/lib/group-ratings-by-deparment";
import { useMemo } from "react";

type Props = {
  ratings: Rating[]
}

type DatesConfig = {
  view: "year" | "month" | "day";
  dates: Date[]
}

export const UsersActivity: React.FC<Props> = ({ ratings }) => {
  const data = Object.groupBy(ratings, (rating) => `${rating.userName}--${rating.departmentName}`);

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

  return (
    <>

      <ul className="flex flex-wrap gap-2">
        {Object.entries(data).map(([userName, ratings = []]) => (
          <li key={userName} className="basis-96 flex-1">
            <UserDisplay ratings={ratings} datesConfig={datesConfig} />
          </li>
        ))}
      </ul>
    </>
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
    return ((average / 100) * 100).toFixed(0);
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

    return { color, tooltip }
  });


  return (
    <Card>
      {/* 
      <div class="flex flex-1 space-x-2.5"><div class="flex w-1.5 flex-col bg-red-500 rounded"></div><div class="w-full"><div class="flex items-center justify-between space-x-8"><p class="whitespace-nowrap text-right text-muted-foreground">Muy insatisfecho</p><p class="whitespace-nowrap text-right font-medium">2</p></div></div></div>
      */}
      <CardHeader >
        <div className="flex flex-1 space-x-2.5">
          <div className="flex w-1.5 flex-col bg-green-500 rounded" />
          <div className="flex flex-col">
            <div className="text-green-500 flex gap-2 items-center">
              <CheckCircle2 className=" size-5" />
              Operacional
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
