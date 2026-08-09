'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Clock, TrendingUp, Coins, AlertTriangle, Check, Loader2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { toast } from 'sonner'
import { type Package, packages, user, formatUSDT } from '@/lib/mock-data'

function Metric({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Clock
  label: string
  value: string
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="flex items-center gap-1 text-xs text-muted-foreground">
        <Icon className="h-3.5 w-3.5" /> {label}
      </span>
      <span className="font-mono text-sm font-medium">{value}</span>
    </div>
  )
}

function PackageCard({
  pkg,
  onView,
}: {
  pkg: Package
  onView: (p: Package) => void
}) {
  return (
    <Card className="glass glass-hover overflow-hidden p-0 hover:border-primary/30">
      <div className="relative flex h-40 items-center justify-center bg-linear-to-b from-white/5 to-transparent">
        <Image
          src={pkg.image || '/placeholder.svg'}
          alt={pkg.name}
          width={140}
          height={140}
          className="h-32 w-32 object-contain drop-shadow-[0_8px_24px_rgba(0,200,150,0.15)]"
        />
        <Badge
          variant="secondary"
          className="absolute right-3 top-3 capitalize"
        >
          {pkg.category === 'entry' ? 'Entry-Level' : 'Premium'}
        </Badge>
      </div>
      <CardContent className="flex flex-col gap-4 p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{pkg.name}</h3>
          <span className="font-mono text-lg font-semibold text-primary">
            {pkg.price} USDT
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3 rounded-lg border border-border bg-white/2 p-3">
          <Metric icon={Clock} label="Duration" value={`${pkg.duration}d`} />
          <Metric icon={Coins} label="Daily" value={`${pkg.dailyRate}`} />
          <Metric icon={TrendingUp} label="Revenue" value={`${pkg.revenue}`} />
        </div>
        <Button
          variant="outline"
          className="w-full"
          onClick={() => onView(pkg)}
        >
          View details
        </Button>
      </CardContent>
    </Card>
  )
}

export function PackageGrid() {
  const [selected, setSelected] = useState<Package | null>(null)
  const [loading, setLoading] = useState(false)
  // Track purchased packages locally so purchased ones hide (UI-only).
  const [purchasedIds, setPurchasedIds] = useState<string[]>(
    packages.filter((p) => p.purchased).map((p) => p.id),
  )

  const visible = packages.filter((p) => !purchasedIds.includes(p.id))
  const entry = visible.filter((p) => p.category === 'entry')
  const premium = visible.filter((p) => p.category === 'premium')

  function confirmPurchase() {
    if (!selected) return
    if (user.availableBalance < selected.price) {
      toast.error('Insufficient balance. Please deposit funds first.')
      return
    }
    setLoading(true)
    setTimeout(() => {
      setPurchasedIds((ids) => [...ids, selected.id])
      setLoading(false)
      setSelected(null)
      toast.success(`${selected.name} activated in your portfolio`)
    }, 800)
  }

  const insufficient = selected ? user.availableBalance < selected.price : false

  return (
    <>
      <Section title="Entry-Level Packages" items={entry} onView={setSelected} />
      <Section
        title="Premium Packages"
        items={premium}
        onView={setSelected}
      />

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-md">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>{selected.name}</DialogTitle>
              </DialogHeader>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-center rounded-xl border border-border bg-white/2 py-6">
                  <Image
                    src={selected.image || '/placeholder.svg'}
                    alt={selected.name}
                    width={120}
                    height={120}
                    className="h-28 w-28 object-contain"
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  {selected.description}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <Detail label="Price" value={formatUSDT(selected.price)} />
                  <Detail label="Duration" value={`${selected.duration} days`} />
                  <Detail
                    label="Daily rate"
                    value={formatUSDT(selected.dailyRate)}
                  />
                  <Detail
                    label="Total revenue"
                    value={formatUSDT(selected.revenue)}
                    accent
                  />
                </div>
                <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-300">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  This purchase cannot be reversed. Each package can only be
                  purchased once.
                </div>
                {insufficient && (
                  <p className="text-xs text-destructive">
                    Insufficient available balance ({formatUSDT(user.availableBalance)}).
                  </p>
                )}
              </div>
              <DialogFooter className="gap-2 sm:gap-2">
                <Button
                  variant="outline"
                  onClick={() => setSelected(null)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={confirmPurchase}
                  disabled={loading || insufficient}
                  className="flex-1"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Check className="h-4 w-4" />
                  )}
                  Confirm purchase
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

function Section({
  title,
  items,
  onView,
}: {
  title: string
  items: Package[]
  onView: (p: Package) => void
}) {
  if (items.length === 0) return null
  return (
    <section className="mb-8">
      <h2 className="mb-4 text-lg font-semibold">{title}</h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} onView={onView} />
        ))}
      </div>
    </section>
  )
}

function Detail({
  label,
  value,
  accent,
}: {
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div className="rounded-lg border border-border bg-white/2 p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p
        className={`mt-0.5 font-mono text-sm font-medium ${accent ? 'text-primary' : ''}`}
      >
        {value}
      </p>
    </div>
  )
}
