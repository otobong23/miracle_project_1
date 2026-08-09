// app/admin/users/[id]/transactions/page.tsx
'use client'

import * as React from 'react'
import { Search } from 'lucide-react'

import { Input } from '@/components/ui/input'
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select'
import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
} from '@/components/ui/table'
import { transactions, type TransactionType } from '@/lib/mock-data'
import { TxIcon, StatusBadge, TxAmount, getTxLabel } from '@/components/dashboard/tx-meta'

// TODO: replace `transactions` import with GET /api/admin/users/:id/transactions

const filterOptions: { value: TransactionType | 'all'; label: string }[] = [
   { value: 'all', label: 'All' },
   { value: 'deposit', label: 'Deposits' },
   { value: 'withdrawal', label: 'Withdrawals' },
   { value: 'purchase', label: 'Purchases' },
   { value: 'mining', label: 'Mining' },
   { value: 'referral', label: 'Referral Bonuses' },
   { value: 'yield', label: 'Daily Yield' },
]

const PAGE_SIZE = 6

export default function AdminUserTransactionsPage({ params }: { params: { id: string } }) {
   const [type, setType] = React.useState<TransactionType | 'all'>('all')
   const [query, setQuery] = React.useState('')
   const [page, setPage] = React.useState(1)

   const filtered = transactions.filter((t) => {
      const matchesType = type === 'all' || t.type === type
      const matchesQuery =
         t.description.toLowerCase().includes(query.toLowerCase()) ||
         t.reference.toLowerCase().includes(query.toLowerCase())
      return matchesType && matchesQuery
   })

   const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
   const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

   return (
      <div className="space-y-4">
         <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:max-w-sm">
               <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
               <Input
                  placeholder="Search description or reference…"
                  className="pl-9"
                  value={query}
                  onChange={(e) => {
                     setQuery(e.target.value)
                     setPage(1)
                  }}
               />
            </div>
            <Select
               value={type}
               onValueChange={(v) => {
                  setType(v as TransactionType | 'all')
                  setPage(1)
               }}
            >
               <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter type" />
               </SelectTrigger>
               <SelectContent>
                  {filterOptions.map((opt) => (
                     <SelectItem key={opt.value} value={opt.value}>
                        {opt.value === 'all' ? opt.label : getTxLabel(opt.value)}
                     </SelectItem>
                  ))}
               </SelectContent>
            </Select>
         </div>

         <div className="rounded-lg border border-border/60">
            <Table>
               <TableHeader>
                  <TableRow className="hover:bg-transparent">
                     <TableHead className='py-5'>Type</TableHead>
                     <TableHead>Description</TableHead>
                     <TableHead>Reference</TableHead>
                     <TableHead>Date</TableHead>
                     <TableHead>Status</TableHead>
                     <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
               </TableHeader>
               <TableBody>
                  {paged.map((t) => (
                     <TableRow key={t.id} className="text-sm">
                        <TableCell className='py-5'>
                           <div className="flex items-center gap-2">
                              <TxIcon type={t.type} />
                              {getTxLabel(t.type)}
                           </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{t.description}</TableCell>
                        <TableCell className="font-mono text-xs text-muted-foreground">
                           {t.reference}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                           {new Date(t.createdAt).toLocaleString()}
                        </TableCell>
                        <TableCell>
                           <StatusBadge status={t.status} />
                        </TableCell>
                        <TableCell className="text-right">
                           <TxAmount type={t.type} amount={t.amount} />
                        </TableCell>
                     </TableRow>
                  ))}
                  {paged.length === 0 && (
                     <TableRow>
                        <TableCell colSpan={6} className="p-8 text-center text-sm text-muted-foreground">
                           No transactions match your filters.
                        </TableCell>
                     </TableRow>
                  )}
               </TableBody>
            </Table>
         </div>

         {totalPages > 1 && (
            <div className="flex items-center justify-between text-sm text-muted-foreground">
               <span>
                  Page {page} of {totalPages}
               </span>
               <div className="flex gap-2">
                  <button
                     className="disabled:opacity-40"
                     disabled={page === 1}
                     onClick={() => setPage((p) => p - 1)}
                  >
                     Previous
                  </button>
                  <button
                     className="disabled:opacity-40"
                     disabled={page === totalPages}
                     onClick={() => setPage((p) => p + 1)}
                  >
                     Next
                  </button>
               </div>
            </div>
         )}
      </div>
   )
}