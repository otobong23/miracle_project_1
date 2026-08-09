"use client"

import { useMemo, useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { transactions, formatUSDT, formatDateTime, type TransactionType } from "@/lib/mock-data"
import { TxIcon, StatusBadge, TxLabel } from "@/components/dashboard/tx-meta"
import { Search } from "lucide-react"

const filters: { label: string; value: TransactionType | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Deposits", value: "deposit" },
  { label: "Withdrawals", value: "withdrawal" },
  { label: "Purchases", value: "purchase" },
  { label: "Earnings", value: "mining" },
  { label: "Referrals", value: "referral" },
]

const inflow: TransactionType[] = ["deposit", "mining", "referral"]

export function TransactionsTable() {
  const [active, setActive] = useState<TransactionType | "all">("all")
  const [query, setQuery] = useState("")

  const rows = useMemo(() => {
    return transactions.filter((t) => {
      const matchType = active === "all" || t.type === active
      const matchQuery =
        query.trim() === "" ||
        t.description.toLowerCase().includes(query.toLowerCase()) ||
        t.id.toLowerCase().includes(query.toLowerCase())
      return matchType && matchQuery
    })
  }, [active, query])

  return (
    <Card className="glass border-0 p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActive(f.value)}
              className={cn(
                "whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                active === f.value
                  ? "border-primary bg-accent text-primary"
                  : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative sm:w-64">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search transactions"
            className="h-10 pl-9"
          />
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Transaction</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((t) => {
              const isIn = inflow.includes(t.type)
              return (
                <TableRow key={t.id} className="border-border/60">
                  <TableCell className="py-4">
                    <div className="flex items-center gap-3">
                      <TxIcon type={t.type} />
                      <div>
                        <p className="font-medium leading-tight">{t.description}</p>
                        <p className="text-xs text-muted-foreground">
                          <TxLabel type={t.type} showIcon={true} /> · {t.id}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-sm text-muted-foreground py-4">
                    {formatDateTime(t.createdAt)}
                  </TableCell>
                  <TableCell className="py-4">
                    <StatusBadge status={t.status} />
                  </TableCell>
                  <TableCell
                    className={cn(
                      "text-right font-medium tabular-nums py-4",
                      isIn ? "text-primary" : "text-foreground",
                    )}
                  >
                    {isIn ? "+" : "-"}
                    {formatUSDT(Math.abs(t.amount))}
                  </TableCell>
                </TableRow>
              )
            })}
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="py-12 text-center text-sm text-muted-foreground">
                  No transactions match your filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </Card>
  )
}
