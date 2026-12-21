import { useMemo, useState } from 'react';
import { flexRender, type SortingState } from '@tanstack/react-table';
import {
  getCoreRowModel,
  getSortedRowModel,
  legacyCreateColumnHelper,
  useLegacyTable,
  type LegacyColumnDef,
} from '@tanstack/react-table/legacy';
import { ArrowUpDown } from 'lucide-react';
import type { SawResultItem } from '../types';

const columnHelper = legacyCreateColumnHelper<SawResultItem>();

export function SawMatrixTable({ results }: { results: SawResultItem[] }) {
  const [sorting, setSorting] = useState<SortingState>([{ id: 'rank', desc: false }]);

  const columns = useMemo(
    () => [
      columnHelper.accessor('rank', {
        header: 'Rank',
        cell: (info) => <span className="font-bold">#{info.getValue()}</span>,
      }),
      columnHelper.accessor((row) => row.destination.name, {
        id: 'name',
        header: 'Destinasi',
        cell: (info) => <span className="font-medium text-[#1A1A1A]">{info.getValue()}</span>,
      }),
      columnHelper.accessor((row) => row.normalized.c1_cost, {
        id: 'r1',
        header: 'r₁ Biaya',
        cell: (info) => <span className="font-mono">{info.getValue().toFixed(3)}</span>,
      }),
      columnHelper.accessor((row) => row.normalized.c2_culture, {
        id: 'r2',
        header: 'r₂ Budaya',
        cell: (info) => <span className="font-mono">{info.getValue().toFixed(3)}</span>,
      }),
      columnHelper.accessor((row) => row.normalized.c3_facility, {
        id: 'r3',
        header: 'r₃ Fasilitas',
        cell: (info) => <span className="font-mono">{info.getValue().toFixed(3)}</span>,
      }),
      columnHelper.accessor((row) => row.normalized.c4_access, {
        id: 'r4',
        header: 'r₄ Akses',
        cell: (info) => <span className="font-mono">{info.getValue().toFixed(3)}</span>,
      }),
      columnHelper.accessor((row) => row.normalized.c5_umkm, {
        id: 'r5',
        header: 'r₅ UMKM',
        cell: (info) => <span className="font-mono">{info.getValue().toFixed(3)}</span>,
      }),
      columnHelper.accessor('finalScore', {
        header: 'Skor Vᵢ',
        cell: (info) => (
          <span className="font-mono font-bold text-[#0D5C4B]">
            {info.getValue().toFixed(4)}
          </span>
        ),
      }),
    ],
    []
  ) as LegacyColumnDef<SawResultItem>[];

  const table = useLegacyTable({
    data: results,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-[#E6E4DE] bg-white">
      <table className="w-full min-w-[660px] border-collapse text-left text-xs">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id} className="border-b border-[#EBEAE6] bg-[#F8F7F4] text-[#555555]">
              {headerGroup.headers.map((header) => (
                <th key={header.id} className="p-3">
                  <button
                    type="button"
                    onClick={header.column.getToggleSortingHandler()}
                    className="inline-flex items-center gap-1 font-semibold hover:text-[#1A1A1A]"
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    <ArrowUpDown className="h-3 w-3 opacity-50" />
                  </button>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="border-b border-[#F2F1ED] last:border-0 hover:bg-[#FAF9F6]">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="p-3">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
