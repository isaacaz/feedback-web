import { DataTable } from './data-table';
import { buildColumns } from "./columns";
import type { Rating } from '@/modules/ratings/data/schema';
import { groupRatingsByField, groupRatingsByFieldOld } from '@/modules/ratings/lib/group-ratings-by-deparment';
import { useLevels } from '@/modules/levels/hooks/use-levels';
import DatatableSkeleton from '@/modules/shared/components/datatable-skeleton';

type ReportDepartmentPerformanceProps = {
  ratings: Rating[]
}

const ReportDepartmentPerformance: React.FC<ReportDepartmentPerformanceProps> = ({ ratings }) => {
  const levelsQuery = useLevels()
  const levels = levelsQuery.data ?? []

  const categories = levels.map((level) => ({ name: level.name, scale: level.scale })).toSorted((a, b) => a.scale - b.scale).map((level) => level.name);
  const data = groupRatingsByField(ratings, (x) => x.departmentName, {
    fillEmptyValues: true
  })
  console.log("🚀 ~ data ~ data:", data)

  const columns = buildColumns(categories)

  if (levelsQuery.isLoading) return <DatatableSkeleton columns={columns} rows={8} />
  if (levelsQuery.isError) return <div>Error...</div>

  return (
    <>
      <DataTable data={data} columns={columns} />
    </>
  )
}
export default ReportDepartmentPerformance