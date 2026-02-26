import React from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import type { DynamicListTableProps, Column } from "@/types/type";


function DynamicListTable<T>({ columns, data, showFooter = false }: DynamicListTableProps<T>) {
  return (
    <div className="rounded-md border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-[#00a8ad] hover:bg-[#00a8ad]">
            {columns.map((col, idx) => (
              <TableHead
                key={`${String(col.accessor)}-${idx}`}
                className="border border-white text-white text-center font-semibold whitespace-nowrap"
              >
                {col.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {columns.map((col, colIdx) => (
                <TableCell key={`${String(col.accessor)}-${colIdx}`} className="border text-center">
                  {/* If a custom cell renderer is provided, use it. Otherwise, access row[accessor] */}
                  {col.cell 
                    ? col.cell(col.accessor !== "custom" ? row[col.accessor] : undefined, row) 
                    : (col.accessor !== "custom" ? String(row[col.accessor]) : "")
                  }
                </TableCell>
              ))}
            </TableRow>
          ))}

          {/* DYNAMIC TOTAL ROW */}
          {showFooter && (
            <TableRow className="bg-muted font-semibold">
              {columns.map((col, index) => (
                <TableCell 
                  key={`footer-${index}`} 
                  className={`border text-center ${index === 0 ? "text-red-500" : ""}`}
                >
                  {col.footer ? col.footer(data) : (index === 0 ? "Total" : "")}
                </TableCell>
              ))}
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export default DynamicListTable;