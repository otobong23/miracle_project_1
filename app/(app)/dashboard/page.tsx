import Link from 'next/link'
import {
  Wallet,
  PiggyBank,
  TrendingUp,
  ArrowDownToLine,
  ArrowUpFromLine,
  Coins,
  Users,
  Boxes,
  Pickaxe,
  Sparkles,
  ChevronRight,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PageHeader } from '@/components/dashboard/page-header'
import { StatCard } from '@/components/dashboard/stat-card'
import { AreaChart, BarChart } from '@/components/charts'
import { TxIcon, StatusBadge, TxAmount, txMeta } from '@/components/dashboard/tx-meta'
import {
  user,
  stats,
  transactions,
  formatUSDT,
  formatDateTime,
} from '@/lib/mock-data'

const quickActions = [
  { label: 'Deposit', href: '/deposits', icon: ArrowDownToLine },
  { label: 'Withdraw', href: '/withdrawals', icon: ArrowUpFromLine },
  { label: 'Buy Package', href: '/packages', icon: Boxes },
  { label: 'Mine', href: '/mining', icon: Pickaxe },
  { label: 'Referral', href: '/referral', icon: Users },
]

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user.fullName.split(' ')[0]}`}
        description="Here's an overview of your mining portfolio and earnings."
      >
        <Link
          href="/mining"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Pickaxe className="h-4 w-4" /> Mine now
        </Link>
      </PageHeader>

      {/* Primary stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Current Balance"
          value={formatUSDT(user.balance)}
          icon={Wallet}
          accent
          trend={{ value: '+8.2%', up: true }}
          hint="vs last month"
        />
        <StatCard
          label="Available Balance"
          value={formatUSDT(user.availableBalance)}
          icon={PiggyBank}
          hint="Ready to withdraw"
        />
        <StatCard
          label="Active Investment"
          value={formatUSDT(user.activeInvestment)}
          icon={TrendingUp}
          hint={`${user.activePackages} active packages`}
        />
        <StatCard
          label="Total Earnings"
          value={formatUSDT(user.totalEarnings)}
          icon={Coins}
          trend={{ value: '+12.4%', up: true }}
          hint="all time"
        />
      </div>

      {/* Quick actions */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {quickActions.map((action) => (
          <Link
            key={action.label}
            href={action.href}
            className="glass glass-hover flex items-center gap-3 rounded-xl p-4 hover:border-primary/30 hover:bg-primary/5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/12 text-primary">
              <action.icon className="h-5 w-5" />
            </span>
            <span className="text-sm font-medium">{action.label}</span>
          </Link>
        ))}
      </div>

      {/* Charts */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="glass lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Balance History</CardTitle>
              <p className="text-sm text-muted-foreground">Last 6 months</p>
            </div>
            <span className="font-mono text-sm text-primary">
              {formatUSDT(user.balance)}
            </span>
          </CardHeader>
          <CardContent>
            <AreaChart data={stats.balanceHistory} />
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle>Daily Earnings</CardTitle>
            <p className="text-sm text-muted-foreground">Last 7 days</p>
          </CardHeader>
          <CardContent>
            <BarChart data={stats.dailyEarnings} />
          </CardContent>
        </Card>
      </div>

      {/* Secondary stats */}
      <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Total Deposits"
          value={formatUSDT(user.totalDeposits)}
          icon={ArrowDownToLine}
        />
        <StatCard
          label="Total Withdrawals"
          value={formatUSDT(user.totalWithdrawals)}
          icon={ArrowUpFromLine}
        />
        <StatCard
          label="Today's Yield"
          value={formatUSDT(user.todaysYield)}
          icon={Sparkles}
          accent
        />
        <StatCard
          label="Referral Bonus"
          value={formatUSDT(user.referralBonus)}
          icon={Users}
          hint={`${user.referralCount} referrals`}
        />
      </div>

      {/* Recent transactions */}
      <Card className="glass mt-6">
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Recent Transactions</CardTitle>
          <Link
            href="/transactions"
            className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
          >
            View all <ChevronRight className="h-4 w-4" />
          </Link>
        </CardHeader>
        <CardContent className="flex flex-col divide-y divide-border">
          {transactions.slice(0, 8).map((tx) => (
            <div key={tx.id} className="flex items-center gap-3 py-3 first:pt-0">
              <TxIcon type={tx.type} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {txMeta[tx.type].label}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {tx.description}
                </p>
              </div>
              <div className="hidden text-right sm:block">
                <p className="text-xs text-muted-foreground">
                  {formatDateTime(tx.createdAt)}
                </p>
              </div>
              <div className="flex w-28 flex-col items-end gap-1">
                <TxAmount type={tx.type} amount={tx.amount} />
                <StatusBadge status={tx.status} />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
