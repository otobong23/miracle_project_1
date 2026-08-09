import Image from 'next/image'
import Link from 'next/link'
import { CalendarClock, CheckCircle2, Boxes } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/dashboard/page-header'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'
import {
  userPackages,
  formatUSDT,
  formatDate,
  type UserPackage,
} from '@/lib/mock-data'

function ActiveCard({ p }: { p: UserPackage }) {
  const progress = Math.round((p.daysElapsed / p.totalDays) * 100)
  const daysRemaining = p.totalDays - p.daysElapsed
  return (
    <Card className="glass p-0">
      <CardContent className="flex flex-col gap-4 p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-border bg-white/2">
            <Image
              src={p.image || '/placeholder.svg'}
              alt={p.name}
              width={44}
              height={44}
              className="h-11 w-11 object-contain"
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{p.name}</h3>
              <Badge className="border-primary/30 bg-primary/10 text-primary">
                Active
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              {formatUSDT(p.dailyYield)} / day
            </p>
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="text-muted-foreground">
              {p.daysElapsed} of {p.totalDays} days
            </span>
            <span className="font-medium text-primary">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <Info label="Purchase date" value={formatDate(p.startedAt)} />
          <Info label="Expiry date" value={formatDate(p.expiresAt)} />
          <Info label="Days remaining" value={`${daysRemaining} days`} />
          <Info label="Expected revenue" value={formatUSDT(p.totalRevenue)} />
        </div>

        <div className="rounded-lg border border-primary/20 bg-primary/5 p-3">
          <p className="text-xs text-muted-foreground">Current earnings</p>
          <p className="font-mono text-lg font-semibold text-primary">
            {formatUSDT(p.earnedSoFar)}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

function ExpiredCard({ p }: { p: UserPackage }) {
  return (
    <Card className="glass p-0 opacity-90">
      <CardContent className="flex flex-col gap-4 p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-border bg-white/2 grayscale">
            <Image
              src={p.image || '/placeholder.svg'}
              alt={p.name}
              width={44}
              height={44}
              className="h-11 w-11 object-contain"
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{p.name}</h3>
              <Badge variant="secondary">
                <CheckCircle2 className="mr-1 h-3 w-3" /> Completed
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              Completed {p.completedAt ? formatDate(p.completedAt) : ''}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <Info label="Invested" value={formatUSDT(p.purchasePrice)} />
          <Info label="Total earned" value={formatUSDT(p.earnedSoFar)} accent />
        </div>
      </CardContent>
    </Card>
  )
}

function Info({
  label,
  value,
  accent,
}: {
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={`font-mono font-medium ${accent ? 'text-primary' : ''}`}>
        {value}
      </p>
    </div>
  )
}

export default function PortfolioPage() {
  const active = userPackages.filter((p) => p.status === 'active')
  const expired = userPackages.filter((p) => p.status === 'expired')

  return (
    <div>
      <PageHeader
        title="Portfolio"
        description="Track your active mining contracts and completed investments."
      />

      <Tabs defaultValue="active">
        <TabsList>
          <TabsTrigger value="active">
            <CalendarClock className="mr-1.5 h-4 w-4" />
            Active ({active.length})
          </TabsTrigger>
          <TabsTrigger value="expired">
            <CheckCircle2 className="mr-1.5 h-4 w-4" />
            Expired ({expired.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="mt-6">
          {active.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {active.map((p) => (
                <ActiveCard key={p.id} p={p} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="expired" className="mt-6">
          {expired.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {expired.map((p) => (
                <ExpiredCard key={p.id} p={p} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

function EmptyState() {
  return (
    <Card className="glass">
      <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-muted-foreground">
          <Boxes className="h-6 w-6" />
        </span>
        <p className="text-sm text-muted-foreground">
          No packages here yet.
        </p>
        <Button>
          <Link href="/packages">Browse packages</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
