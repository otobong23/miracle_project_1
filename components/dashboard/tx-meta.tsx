import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Boxes,
  Pickaxe,
  Users,
  Coins,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { TransactionType, TxStatus } from '@/lib/mock-data'

export const txMeta: Record<
  TransactionType,
  { label: string; icon: LucideIcon; positive: boolean }
> = {
  deposit: { label: 'Deposit', icon: ArrowDownToLine, positive: true },
  withdrawal: { label: 'Withdrawal', icon: ArrowUpFromLine, positive: false },
  purchase: { label: 'Package Purchase', icon: Boxes, positive: false },
  mining: { label: 'Mining Reward', icon: Pickaxe, positive: true },
  referral: { label: 'Referral Bonus', icon: Users, positive: true },
  yield: { label: 'Daily Yield', icon: Coins, positive: true },
}

export function TxIcon({ type }: { type: TransactionType }) {
  const meta = txMeta[type]
  return (
    <span
      className={cn(
        'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
        meta.positive ? 'bg-primary/12 text-primary' : 'bg-white/5 text-muted-foreground',
      )}
    >
      <meta.icon className="h-4 w-4" />
    </span>
  )
}

export function StatusBadge({ status }: { status: TxStatus }) {
  const styles: Record<TxStatus, string> = {
    completed: 'border-primary/30 bg-primary/10 text-primary',
    pending: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
    rejected: 'border-destructive/30 bg-destructive/10 text-destructive',
  }
  const label = status.charAt(0).toUpperCase() + status.slice(1)
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize',
        styles[status],
      )}
    >
      {label}
    </span>
  )
}

export function TxAmount({
  type,
  amount,
}: {
  type: TransactionType
  amount: number
}) {
  const positive = txMeta[type].positive
  return (
    <span
      className={cn(
        'font-mono text-sm font-medium',
        positive ? 'text-primary' : 'text-foreground',
      )}
    >
      {positive ? '+' : '-'}
      {amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
    </span>
  )
}


export function getTxLabel(type: TransactionType): string {
  return txMeta[type].label
}

export function TxLabel({
  type,
  showIcon = false,
  className,
}: {
  type: TransactionType
  showIcon?: boolean
  className?: string
}) {
  const meta = txMeta[type]
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-sm font-medium', className)}>
      {showIcon && <meta.icon className="h-3.5 w-3.5" />}
      {meta.label}
    </span>
  )
}