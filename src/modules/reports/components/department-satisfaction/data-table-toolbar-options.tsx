import type { Table } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { File, ListFilter, PlusCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Can } from "@/modules/ability/can";
import { useLevels } from "@/modules/levels/hooks/use-levels";
import { sortLevelsByScale } from "@/modules/ratings/lib/sort-levels-by-scale";

interface DataTableViewOptionsProps<TData> {
  table: Table<TData>;
}

export function DataTableToolbarOptions<TData>({
  table,
}: DataTableViewOptionsProps<TData>) {
  const levelsQuery = useLevels()
  const levels = levelsQuery.data || []
  const sortedLevels = sortLevelsByScale(levels)
  const levelsNames = sortedLevels.map((level) => level.name);

  const data = table.options.data as any[];

  const parsedData = data.map((row) => ({ ...row, satisfaction: row.satisfaction.toFixed(0) }))

  const handleExportData = async () => {
    const XLSX = await import("xlsx");
    const worksheet = XLSX.utils.aoa_to_sheet([[]])

    //  const headers = Object.keys(data[0]);

    const headersKey = Object.keys(data[0]);
    const headers = headersKey;
    headers[0] = "Departamento";
    headers[headers.length - 1] = "Índ. de Satisfacción";

    XLSX.utils.sheet_add_aoa(worksheet, [["Índice de Satisfacción por Departamento"]], { origin: "A1" });
    XLSX.utils.sheet_add_json(worksheet, parsedData, { origin: "A3" });
    XLSX.utils.sheet_add_aoa(worksheet, [headers], { origin: "A3" });

    const columnWidths = headersKey.map((header) => {
      const maxWidth = Math.max(
        header.length,
        ...data.map(row => (row[header]?.toString().length || 0))
      );
      return { wch: maxWidth };
    });

    worksheet["!cols"] = columnWidths;

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Datos");

    const timestamp = new Date().toISOString().replace(/[-:.]/g, "");
    const filename = `Reporte_${timestamp}.xlsx`;


    XLSX.writeFile(workbook, filename, { compression: true });
  }

  return (
    <>
      {/*       <Button variant="outline" size="sm" className="h-8 gap-1">
        <ListFilter className="h-3.5 w-3.5" />
        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
          Filtrar
        </span>
      </Button> */}

      <Button size="sm" variant="outline" className="h-8 gap-1" onClick={handleExportData}>
        <File className="h-3.5 w-3.5" />
        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
          Exportar
        </span>
      </Button>

      {/* <Can I="CREAR" a="USUARIO">
        <Link to={links.create}>
          <Button size="sm" className="h-8 gap-1">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Nuevo
            </span>
          </Button>
        </Link>
      </Can> */}
    </>
  );
}
