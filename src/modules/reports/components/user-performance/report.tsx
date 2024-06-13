import { DataTable } from '../user-performance/data-table';
import { buildColumns } from "../user-performance/columns";
import { Rating } from '@/modules/ratings/data/schema';
import { groupRatingsByField } from '@/modules/ratings/lib/group-ratings-by-deparment';
import { useLevels } from '@/modules/levels/hooks/use-levels';

type ReportUserPerformanceProps = {
  ratings: Rating[]
}

const ReportUserPerformance: React.FC<ReportUserPerformanceProps> = ({ ratings }) => {
  const levelsQuery = useLevels()
  const levels = levelsQuery.data ?? []

  const categories = levels.map((level) => ({ name: level.name, scale: level.scale })).toSorted((a, b) => a.scale - b.scale).map((level) => level.name);
  const data = groupRatingsByField(ratings, {
    field: 'userName',
    extraFields: ['departmentName'],
    fillEmptyValues: true
  })

  const columns = buildColumns(categories)

  if (levelsQuery.isLoading) return <div>Loading...</div>
  if (levelsQuery.isError) return <div>Error...</div>

  return (
    <>
      <DataTable data={data} columns={columns} />
    </>
  )
}
export default ReportUserPerformance