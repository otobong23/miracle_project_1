'use client'

import { userPackages, type UserPackage } from '@/lib/mock-data'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

// TODO: replace `userPackages` import with GET /api/admin/users/:id/portfolio —
// this array stands in for this specific user's active + expired packages.

export default function AdminUserPortfolioPage({ params }: { params: { id: string } }) {
  const active = userPackages.filter((p) => p.status === 'active')
  const expired = userPackages.filter((p) => p.status === 'expired')

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          Active products ({active.length})
        </h2>
        {active.length === 0 ? (
          <EmptyState label="No active packages." />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {active.map((p) => (
              <ActivePackageCard key={p.id} pkg={p} />
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          Expired products ({expired.length})
        </h2>
        {expired.length === 0 ? (
          <EmptyState label="No expired packages yet." />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {expired.map((p) => (
              <ExpiredPackageCard key={p.id} pkg={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

function ActivePackageCard({ pkg }: { pkg: UserPackage }) {
  const progress = Math.min(100, Math.round((pkg.daysElapsed / pkg.totalDays) * 100))
  const daysRemaining = Math.max(0, pkg.totalDays - pkg.daysElapsed)

  return (
    <Card className="border-border/60 bg-white/2">
      <CardContent className="space-y-3 p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-medium">{pkg.name}</p>
            <p className="text-xs text-muted-foreground">
              Purchased {pkg.startedAt} · Expires {pkg.expiresAt}
            </p>
          </div>
          <Badge variant="secondary" className="shrink-0">
            {daysRemaining}d left
          </Badge>
        </div>

        <div className="grid grid-cols-3 gap-2 text-sm">
          <div>
            <p className="text-xs text-muted-foreground">Daily yield</p>
            <p className="font-mono font-medium">${pkg.dailyYield.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Expected</p>
            <p className="font-mono font-medium">${pkg.totalRevenue.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Earned so far</p>
            <p className="font-mono font-medium text-primary">${pkg.earnedSoFar.toFixed(2)}</p>
          </div>
        </div>

        <div className="space-y-1">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
            <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-[10px] text-muted-foreground">
            Day {pkg.daysElapsed} of {pkg.totalDays} ({progress}%)
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

function ExpiredPackageCard({ pkg }: { pkg: UserPackage }) {
  return (
    <Card className="border-border/60 bg-white/2">
      <CardContent className="space-y-3 p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-medium">{pkg.name}</p>
            <p className="text-xs text-muted-foreground">Completed {pkg.completedAt}</p>
          </div>
          <Badge variant="outline">Expired</Badge>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <p className="text-xs text-muted-foreground">Investment</p>
            <p className="font-mono font-medium">${pkg.purchasePrice.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total earned</p>
            <p className="font-mono font-medium text-primary">
              ${pkg.earnedSoFar.toLocaleString()}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="rounded-lg border border-dashed border-border/60 p-6 text-center text-sm text-muted-foreground">
      {label}
    </div>
  )
}