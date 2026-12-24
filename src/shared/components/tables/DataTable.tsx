import type { ReactNode } from "react";

import { EmptyState } from "@/shared/components/common/EmptyState";
import { cn } from "@/shared/utils/utils";

type ColumnAlign = "left" | "center" | "right";
type ColumnBreakpoint = "sm" | "md" | "lg";

interface BaseColumn {
  id: string;
  header: ReactNode;
  align?: ColumnAlign;
  hideBelow?: ColumnBreakpoint;
  className?: string;
}

interface AccessorColumn<T> extends BaseColumn {
  accessor: keyof T;
  cell?: (row: T) => ReactNode;
}

interface CellColumn<T> extends BaseColumn {
  accessor?: undefined;
  cell: (row: T) => ReactNode;
}

export type DataTableColumn<T> = AccessorColumn<T> | CellColumn<T>;

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  getRowKey: (row: T, index: number) => string | number;
  caption: string;
  emptyState?: ReactNode;
  className?: string;
}

const alignClasses: Record<ColumnAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

const hideBelowClasses: Record<ColumnBreakpoint, string> = {
  sm: "hidden sm:table-cell",
  md: "hidden md:table-cell",
  lg: "hidden lg:table-cell",
};

function columnClasses<T>(column: DataTableColumn<T>): string {
  return cn(
    alignClasses[column.align ?? "left"],
    column.hideBelow && hideBelowClasses[column.hideBelow],
  );
}

function renderCell<T>(column: DataTableColumn<T>, row: T): ReactNode {
  if (column.cell) {
    return column.cell(row);
  }

  if (column.accessor === undefined) {
    return null;
  }

  const value = row[column.accessor];

  return value === null || value === undefined || value === ""
    ? "—"
    : String(value);
}

export function DataTable<T>({
  columns,
  data,
  getRowKey,
  caption,
  emptyState,
  className,
}: DataTableProps<T>) {
  return (
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className={cn(
        "w-full overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
        className,
      )}
    >
      <table className="w-full border-collapse text-sm">
        <caption className="sr-only">{caption}</caption>

        <thead className="bg-primary/15">
          <tr>
            {columns.map((column) => (
              <th
                key={column.id}
                scope="col"
                className={cn(
                  "px-4 py-3 text-xs font-bold tracking-wide whitespace-nowrap text-secondary uppercase",
                  columnClasses(column),
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>{emptyState ?? <EmptyState />}</td>
            </tr>
          ) : (
            data.map((row, index) => (
              <tr
                key={getRowKey(row, index)}
                className="border-t transition-colors hover:bg-muted/50"
              >
                {columns.map((column) => (
                  <td
                    key={column.id}
                    className={cn(
                      "px-4 py-3 align-middle text-foreground",
                      columnClasses(column),
                      column.className,
                    )}
                  >
                    {renderCell(column, row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
