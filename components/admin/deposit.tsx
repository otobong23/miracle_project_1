'use client'

import * as React from 'react'
import { Check, Copy, ExternalLink, Pencil, X } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { cn } from '@/lib/utils'
import Link from 'next/link'

// ---------- Types + mock data (replace with GET /api/admin/deposits) ----------

type DepositStatus = 'pending' | 'approved' | 'rejected'

type Deposit = {
  id: string
  user: { name: string; email: string }
  amount: number
  txHash: string
  status: DepositStatus
  createdAt: string
}

const initialDeposits: Deposit[] = [
  {
    id: 'dep_1',
    user: { name: 'Amaka Obi', email: 'amaka@example.com' },
    amount: 250,
    txHash: '0x8f3a...c92e',
    status: 'pending',
    createdAt: '2026-07-25 09:12',
  },
  {
    id: 'dep_2',
    user: { name: 'John Fadare', email: 'john@example.com' },
    amount: 60,
    txHash: '0x1d4b...77aa',
    status: 'pending',
    createdAt: '2026-07-25 08:47',
  },
  {
    id: 'dep_3',
    user: { name: 'Grace Idowu', email: 'grace@example.com' },
    amount: 500,
    txHash: '0xa931...44f1',
    status: 'approved',
    createdAt: '2026-07-24 22:03',
  },
  {
    id: 'dep_4',
    user: { name: 'Kunle Ade', email: 'kunle@example.com' },
    amount: 30,
    txHash: '0x552e...9b10',
    status: 'rejected',
    createdAt: '2026-07-24 14:29',
  },
]

// ---------- Page ----------

export default function AdminDepositsPage() {
  const [deposits, setDeposits] = React.useState(initialDeposits)
  const [editTarget, setEditTarget] = React.useState<Deposit | null>(null)
  const [editAmount, setEditAmount] = React.useState('')

  function updateStatus(id: string, status: DepositStatus) {
    // TODO: PATCH /api/admin/deposits/:id { status }
    setDeposits((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)))
  }

  function saveAmount() {
    if (!editTarget) return
    const amount = parseFloat(editAmount)
    if (Number.isNaN(amount) || amount <= 0) return
    // TODO: PATCH /api/admin/deposits/:id { amount }
    setDeposits((prev) =>
      prev.map((d) => (d.id === editTarget.id ? { ...d, amount } : d)),
    )
    setEditTarget(null)
  }

  const byStatus = (status: DepositStatus) => deposits.filter((d) => d.status === status)

  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div>
        <h1 className="text-xl font-semibold">Deposits</h1>
        <p className="text-sm text-muted-foreground">
          Review and approve incoming BEP20 deposit requests.
        </p>
      </div>

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">
            Pending
            <Badge variant="secondary" className="ml-1.5 h-5 px-1.5 text-[10px]">
              {byStatus('pending').length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
        </TabsList>

        {(['pending', 'approved', 'rejected'] as const).map((status) => (
          <TabsContent key={status} value={status}>
            <DepositsTable
              rows={byStatus(status)}
              onApprove={(d) => updateStatus(d.id, 'approved')}
              onReject={(d) => updateStatus(d.id, 'rejected')}
              onEdit={(d) => {
                setEditTarget(d)
                setEditAmount(String(d.amount))
              }}
            />
          </TabsContent>
        ))}
      </Tabs>

      <Dialog open={!!editTarget} onOpenChange={(open) => !open && setEditTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit deposit amount</DialogTitle>
          </DialogHeader>
          <div className="space-y-1.5 py-2">
            <Label htmlFor="editAmount">Amount (USDT)</Label>
            <Input
              id="editAmount"
              type="number"
              value={editAmount}
              onChange={(e) => setEditAmount(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Use this only to correct a mismatch between the submitted amount and the on-chain
              transaction.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditTarget(null)}>
              Cancel
            </Button>
            <Button onClick={saveAmount}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// ---------- Table ----------

function DepositsTable({
  rows,
  onApprove,
  onReject,
  onEdit,
}: {
  rows: Deposit[]
  onApprove: (d: Deposit) => void
  onReject: (d: Deposit) => void
  onEdit: (d: Deposit) => void
}) {
  if (rows.length === 0) {
    return (
      <div className="p-8 text-center text-sm text-muted-foreground">
        No deposits in this category.
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className='py-6'>User</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Tx Hash</TableHead>
          <TableHead>Submitted</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((d) => (
          <TableRow key={d.id} className="text-sm">
            <TableCell className='py-6'>
              <p className="font-medium">{d.user.name}</p>
              <p className="text-xs text-muted-foreground">{d.user.email}</p>
            </TableCell>
            <TableCell className="font-mono">${d.amount.toLocaleString()}</TableCell>
            <TableCell>
              <TxHashCell hash={d.txHash} />
            </TableCell>
            <TableCell className="text-muted-foreground">{d.createdAt}</TableCell>
            <TableCell>
              <StatusBadge status={d.status} />
            </TableCell>
            <TableCell className="text-right">
              <div className="flex items-center justify-end gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => onEdit(d)}
                  aria-label="Edit amount"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                {d.status === 'pending' && (
                  <>
                    <ApproveButton onConfirm={() => onApprove(d)} />
                    <RejectButton onConfirm={() => onReject(d)} />
                  </>
                )}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function TxHashCell({ hash }: { hash: string }) {
  const [copied, setCopied] = React.useState(false)
  return (
    <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
      {hash}
      <button
        onClick={() => {
          navigator.clipboard.writeText(hash)
          setCopied(true)
          setTimeout(() => setCopied(false), 1200)
        }}
        aria-label="Copy transaction hash"
        className="rounded p-0.5 hover:bg-white/10 hover:text-foreground"
      >
        {copied ? <Check className="h-3 w-3 text-primary" /> : <Copy className="h-3 w-3" />}
      </button>
      <Link
        href={`https://bscscan.com/tx/${hash}`}
        target="_blank"
        rel="noreferrer"
        aria-label="View on BscScan"
        className="rounded p-0.5 hover:bg-white/10 hover:text-foreground"
      >
        <ExternalLink className="h-3 w-3" />
      </Link>
    </div>
  )
}

function StatusBadge({ status }: { status: DepositStatus }) {
  const styles: Record<DepositStatus, string> = {
    approved: 'border-primary/30 bg-primary/10 text-primary',
    pending: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
    rejected: 'border-destructive/30 bg-destructive/10 text-destructive',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize',
        styles[status],
      )}
    >
      {status}
    </span>
  )
}

function ApproveButton({ onConfirm }: { onConfirm: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Button variant="ghost" size="icon" className="h-7 w-7 text-primary hover:text-primary">
          <Check className="h-3.5 w-3.5" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Approve this deposit?</AlertDialogTitle>
          <AlertDialogDescription>
            The user's balance will be credited immediately and a transaction record will be
            created. This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Approve</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

function RejectButton({ onConfirm }: { onConfirm: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-destructive hover:text-destructive"
        >
          <X className="h-3.5 w-3.5" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Reject this deposit?</AlertDialogTitle>
          <AlertDialogDescription>
            The user will be notified that their deposit was rejected. No balance change will
            occur.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            Reject
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}