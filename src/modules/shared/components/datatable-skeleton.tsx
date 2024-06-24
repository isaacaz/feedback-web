import type { ColumnDef } from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

type DatatableSkeletonProps<TData, TValue> = {
  rows?: number
  columns: ColumnDef<TData, TValue>[];
}

const DatatableSkeleton: React.FC<DatatableSkeletonProps<any, any>> = ({ rows = 10, columns }) => {

  console.log("🚀 ~ columns:", columns)
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow >
            {columns.map((column) => {
              return (
                <TableHead key={column.id}>
                  <Skeleton className="w-full h-5" />
                </TableHead>
              )
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: rows }, (_, i) => i).map((i) => (
            <TableRow key={i}>
              {columns.map((column) => {
                return (
                  <TableCell key={column.id}>
                    <Skeleton className="w-full h-5" />
                  </TableCell>
                )
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
export default DatatableSkeleton