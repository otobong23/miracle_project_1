'use client'

import * as React from 'react'
import { Check, Download, X } from 'lucide-react'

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
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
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

// ---------- Types + mock data (replace with GET /api/admin/withdrawals) ----------

type WithdrawalStatus = 'pending' | 'approved' | 'rejected'

type Withdrawal = {
  id: string
  user: { name: string; email: string }
  amount: number
  walletAddress: string
  status: WithdrawalStatus
  reason?: string
  createdAt: string
}

const initialWithdrawals: Withdrawal[] = [
  {
    id: 'wd_1',
    user: { name: 'Chidi Nwosu', email: 'chidi@example.com' },
    amount: 320,
    walletAddress: '0x9aE1...b02F',
    status: 'pending',
    createdAt: '2026-07-25 10:02',
  },
  {
    id: 'wd_2',
    user: { name: 'Tolu Bankole', email: 'tolu@example.com' },
    amount: 90,
    walletAddress: '0x2c47...11dE',
    status: 'pending',
    createdAt: '2026-07-24 19:41',
  },
  {
    id: 'wd_3',
    user: { name: 'Ifeoma Eze', email: 'ifeoma@example.com' },
    amount: 150,
    walletAddress: '0x77f0...9a4C',
    status: 'approved',
    createdAt: '2026-07-24 17:15',
  },
  {
    id: 'wd_4',
    user: { name: 'Emeka Umeh', email: 'emeka@example.com' },
    amount: 40,
    walletAddress: '0x40b8...c2d1',
    status: 'rejected',
    reason: 'Withdrawal address not whitelisted',
    createdAt: '2026-07-23 12:08',
  },
]

// ---------- Page ----------

export default function AdminWithdrawalsPage() {
  const [withdrawals, setWithdrawals] = React.useState(initialWithdrawals)
  const [rejectTarget, setRejectTarget] = React.useState<Withdrawal | null>(null)
  const [reason, setReason] = React.useState('')

  function approve(id: string) {
    // TODO: PATCH /api/admin/withdrawals/:id { status: 'approved' }
    setWithdrawals((prev) =>
      prev.map((w) => (w.id === id ? { ...w, status: 'approved' as const } : w)),
    )
  }

  function confirmReject() {
    if (!rejectTarget) return
    // TODO: PATCH /api/admin/withdrawals/:id { status: 'rejected', reason }
    setWithdrawals((prev) =>
      prev.map((w) =>
        w.id === rejectTarget.id ? { ...w, status: 'rejected' as const, reason } : w,
      ),
    )
    setRejectTarget(null)
    setReason('')
  }

  function exportCsv() {
    const header = 'Name,Email,Amount,Wallet Address,Status,Date\n'
    const rows = withdrawals
      .map((w) =>
        [w.user.name, w.user.email, w.amount, w.walletAddress, w.status, w.createdAt].join(','),
      )
      .join('\n')
    const blob = new Blob([header + rows], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'withdrawals.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const byStatus = (status: WithdrawalStatus) =>
    withdrawals.filter((w) => w.status === status)

  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Withdrawals</h1>
          <p className="text-sm text-muted-foreground">
            Review and approve pending withdrawal requests.
          </p>
        </div>
        <Button variant="outline" size="sm" className="gap-1.5" onClick={exportCsv}>
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </Button>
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
            <WithdrawalsTable
              rows={byStatus(status)}
              onApprove={approve}
              onReject={(w) => setRejectTarget(w)}
            />
          </TabsContent>
        ))}
      </Tabs>

      <Dialog open={!!rejectTarget} onOpenChange={(open) => !open && setRejectTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject withdrawal</DialogTitle>
          </DialogHeader>
          <div className="space-y-1.5 py-2">
            <Label htmlFor="reason">Reason</Label>
            <Textarea
              id="reason"
              placeholder="e.g. Withdrawal address not whitelisted"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
            />
            <p className="text-xs text-muted-foreground">
              This reason is shown to the user, so keep it clear and factual.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectTarget(null)}>
              Cancel
            </Button>
            <Button
              onClick={confirmReject}
              disabled={!reason.trim()}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Reject withdrawal
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// ---------- Table ----------

function WithdrawalsTable({
  rows,
  onApprove,
  onReject,
}: {
  rows: Withdrawal[]
  onApprove: (id: string) => void
  onReject: (w: Withdrawal) => void
}) {
  if (rows.length === 0) {
    return (
      <div className="p-8 text-center text-sm text-muted-foreground">
        No withdrawals in this category.
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className='py-6'>User</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Wallet Address</TableHead>
          <TableHead>Requested</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((w) => (
          <TableRow key={w.id} className="text-sm">
            <TableCell className='py-6'>
              <p className="font-medium">{w.user.name}</p>
              <p className="text-xs text-muted-foreground">{w.user.email}</p>
            </TableCell>
            <TableCell className="font-mono">${w.amount.toLocaleString()}</TableCell>
            <TableCell className="font-mono text-xs text-muted-foreground">
              {w.walletAddress}
            </TableCell>
            <TableCell className="text-muted-foreground">{w.createdAt}</TableCell>
            <TableCell>
              <StatusBadge status={w.status} reason={w.reason} />
            </TableCell>
            <TableCell className="text-right">
              {w.status === 'pending' && (
                <div className="flex items-center justify-end gap-1">
                  <ApproveButton onConfirm={() => onApprove(w.id)} />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-destructive hover:text-destructive"
                    onClick={() => onReject(w)}
                  >
                    <X className="h-3.5 w-3.5" />
                  </Button>
                </div>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function StatusBadge({ status, reason }: { status: WithdrawalStatus; reason?: string }) {
  const styles: Record<WithdrawalStatus, string> = {
    approved: 'border-primary/30 bg-primary/10 text-primary',
    pending: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
    rejected: 'border-destructive/30 bg-destructive/10 text-destructive',
  }
  return (
    <div className="flex flex-col gap-0.5">
      <span
        className={cn(
          'inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize',
          styles[status],
        )}
      >
        {status}
      </span>
      {status === 'rejected' && reason && (
        <span className="text-[10px] text-muted-foreground">{reason}</span>
      )}
    </div>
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
          <AlertDialogTitle>Approve this withdrawal?</AlertDialogTitle>
          <AlertDialogDescription>
            Funds will be marked as sent to the user's whitelisted address. Make sure the
            on-chain transfer has actually been completed before approving.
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