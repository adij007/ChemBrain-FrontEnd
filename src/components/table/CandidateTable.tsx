import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  type SortingState,
  useReactTable,
} from '@tanstack/react-table'
import { Fragment, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { DrugCandidate } from '../../types/payload'
import { DrugCard } from '../card/DrugCard'
import { columns } from './columns'

export function CandidateTable({ candidates }: { candidates: DrugCandidate[] }) {
  const [sorting, setSorting] = useState<SortingState>([{ id: 'composite_score', desc: true }])
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const table = useReactTable({
    data: candidates,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
    <div className="w-full overflow-x-auto border border-border">
      <table className="w-full min-w-[920px] border-collapse">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id} className="border-b border-border">
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  onClick={header.column.getToggleSortingHandler()}
                  className="cursor-pointer select-none px-4 py-3 text-left font-mono text-xs uppercase tracking-widest text-secondary transition-colors duration-200 ease-out hover:text-primary"
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}
                  {header.column.getIsSorted() === 'asc' && <span className="text-accent"> ^</span>}
                  {header.column.getIsSorted() === 'desc' && <span className="text-accent"> v</span>}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <Fragment key={row.id}>
              <tr
                onClick={() =>
                  setExpandedId(expandedId === row.original.drug_id ? null : row.original.drug_id)
                }
                className="cursor-pointer border-b border-border transition-colors duration-200 ease-out hover:bg-surface"
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-3 align-top">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
              <AnimatePresence initial={false}>
                {expandedId === row.original.drug_id && (
                  <tr>
                    <td colSpan={columns.length} className="p-0">
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <DrugCard drug={row.original} />
                      </motion.div>
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  )
}
