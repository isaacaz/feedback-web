import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
const ItemSkeleton = () => (
  <Card className="w-full flex-[1_1_450px] min-h-[12rem] relative ">
    <CardContent className="flex justify-between items-center pt-6">
      <div className="grid w-full items-center gap-4">
        <div className="flex-1 h-full ">
          <Skeleton className="w-[20%] h-6" />
        </div>

        <div className="flex gap-2">
          <Skeleton className="size-10" />

          <Skeleton className="size-10" />
        </div>
      </div>

      <Skeleton className="size-40 rounded-xl " />
    </CardContent>
  </Card>
);

const ListSkeleton = () => {
  return (
    <ul className="flex flex-wrap gap-2 w-full">
      <ItemSkeleton />
      <ItemSkeleton />
    </ul>
  );
};
export default ListSkeleton;
