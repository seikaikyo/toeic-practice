import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ListeningGraphic } from "@/lib/types";

/* 看圖題的表格。正式考試把圖印在題本上，作答前就看得到，所以作答與檢討都顯示。 */
export function GraphicTable({ graphic }: { graphic: ListeningGraphic }) {
  return (
    <figure className="rounded-lg border p-3" data-testid="listening-graphic">
      <figcaption className="mb-2 text-sm font-semibold">{graphic.title}</figcaption>
      <Table>
        <TableHeader>
          <TableRow>
            {graphic.columns.map((column) => (
              <TableHead key={column} scope="col">
                {column}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {graphic.rows.map((row, r) => (
            <TableRow key={r}>
              {row.map((cell, c) => (
                <TableCell key={c} className="whitespace-normal break-words">
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </figure>
  );
}
