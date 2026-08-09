'use client'

import Link from 'next/link'
import {
  Users,
  Wallet,
  ArrowDownToLine,
  ArrowUpFromLine,
  TrendingUp,
  Pickaxe,
  ArrowRight,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

// ---------- Mock data (replace with real API: GET /api/admin/dashboard) ----------

const stats = {
  totalUsers: 4218,
  newUsersToday: 37,
  totalRevenue: 182430,
  pendingDeposits: 12,
  pendingDepositsValue: 4830,
  pendingWithdrawals: 8,
  pendingWithdrawalsValue: 6120,
  activeInvestments: 2914,
  miningOrders: { pending: 156, completed: 8021, failed: 3 },
}

const revenueHistory = [
  { day: 'Mon', revenue: 4200 },
  { day: 'Tue', revenue: 5100 },
  { day: 'Wed', revenue: 4800 },
  { day: 'Thu', revenue: 6300 },
  { day: 'Fri', revenue: 5900 },
  { day: 'Sat', revenue: 7200 },
  { day: 'Sun', revenue: 6800 },
]

const recentDeposits = [
  { id: 'd1', user: 'Amaka Obi', amount: 250, createdAt: '2026-07-25 09:12' },
  { id: 'd2', user: 'John Fadare', amount: 60, createdAt: '2026-07-25 08:47' },
  { id: 'd3', user: 'Grace Idowu', amount: 500, createdAt: '2026-07-24 22:03' },
]

const recentWithdrawals = [
  { id: 'w1', user: 'Chidi Nwosu', amount: 320, createdAt: '2026-07-25 10:02' },
  { id: 'w2', user: 'Tolu Bankole', amount: 90, createdAt: '2026-07-24 19:41' },
  { id: 'w3', user: 'Ifeoma Eze', amount: 150, createdAt: '2026-07-24 17:15' },
]

// ---------- Page ----------

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div>
        <h1 className="text-xl font-semibold">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Platform overview and pending actions.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Users"
          value={stats.totalUsers.toLocaleString()}
          sublabel={`+${stats.newUsersToday} today`}
          icon={Users}
        />
        <StatCard
          label="Total Revenue"
          value={`$${stats.totalRevenue.toLocaleString()}`}
          icon={TrendingUp}
        />
        <StatCard
          label="Pending Deposits"
          value={stats.pendingDeposits}
          sublabel={`$${stats.pendingDepositsValue.toLocaleString()} value`}
          icon={ArrowDownToLine}
          href="/admin/deposits"
        />
        <StatCard
          label="Pending Withdrawals"
          value={stats.pendingWithdrawals}
          sublabel={`$${stats.pendingWithdrawalsValue.toLocaleString()} value`}
          icon={ArrowUpFromLine}
          href="/admin/withdrawals"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="border-border/60 bg-white/2 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Revenue (7 days)</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueHistory}>
                <defs>
                  <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00C896" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#00C896" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="day"
                  stroke="currentColor"
                  className="text-xs text-muted-foreground"
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    background: '#0F172A',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#00C896"
                  strokeWidth={2}
                  fill="url(#revenueFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-white/2">
          <CardHeader>
            <CardTitle className="text-base">Mining Orders</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <MiningRow label="Pending" value={stats.miningOrders.pending} tone="pending" />
            <MiningRow label="Completed" value={stats.miningOrders.completed} tone="completed" />
            <MiningRow label="Failed" value={stats.miningOrders.failed} tone="failed" />
            <div className="pt-2">
              <Link href="/admin/mining-orders">
                <Button variant="outline" size="sm" className="w-full gap-1.5">
                  View all orders <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <QuickList
          title="Recent Deposit Requests"
          href="/admin/deposits"
          rows={recentDeposits}
        />
        <QuickList
          title="Recent Withdrawal Requests"
          href="/admin/withdrawals"
          rows={recentWithdrawals}
        />
      </div>
    </div>
  )
}

// ---------- Bits ----------

function StatCard({
  label,
  value,
  sublabel,
  icon: Icon,
  href,
}: {
  label: string
  value: string | number
  sublabel?: string
  icon: React.ElementType
  href?: string
}) {
  const content = (
    <Card className="border-border/60 bg-white/2 transition-colors hover:bg-white/4">
      <CardContent className="flex items-center justify-between gap-3 p-4">
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="mt-1 text-xl font-semibold">{value}</p>
          {sublabel && <p className="mt-0.5 text-xs text-muted-foreground">{sublabel}</p>}
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
          <Icon className="h-5 w-5" />
        </span>
      </CardContent>
    </Card>
  )
  return href ? <Link href={href}>{content}</Link> : content
}

function MiningRow({
  label,
  value,
  tone,
}: {
  label: string
  value: number
  tone: 'pending' | 'completed' | 'failed'
}) {
  const dot = {
    pending: 'bg-amber-400',
    completed: 'bg-primary',
    failed: 'bg-destructive',
  }[tone]
  return (
    <div className="flex items-center justify-between text-sm">
      <div className="flex items-center gap-2">
        <span className={cn('h-2 w-2 rounded-full', dot)} />
        <span className="text-muted-foreground">{label}</span>
      </div>
      <span className="font-medium">{value.toLocaleString()}</span>
    </div>
  )
}

function QuickList({
  title,
  href,
  rows,
}: {
  title: string
  href: string
  rows: { id: string; user: string; amount: number; createdAt: string }[]
}) {
  return (
    <Card className="border-border/60 bg-white/2">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base">{title}</CardTitle>
        <Link href={href}>
          <Button variant="ghost" size="sm" className="gap-1 text-xs text-muted-foreground">
            View all <ArrowRight className="h-3 w-3" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent className="space-y-1">
        {rows.map((r) => (
          <div
            key={r.id}
            className="flex items-center justify-between rounded-md px-2 py-2 text-sm hover:bg-white/5"
          >
            <div>
              <p className="font-medium">{r.user}</p>
              <p className="text-xs text-muted-foreground">{r.createdAt}</p>
            </div>
            <span className="font-mono text-sm">${r.amount.toLocaleString()}</span>
          </div>
        ))}
        {rows.length === 0 && (
          <p className="py-4 text-center text-sm text-muted-foreground">Nothing pending.</p>
        )}
      </CardContent>
    </Card>
  )
}