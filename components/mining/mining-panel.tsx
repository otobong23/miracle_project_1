'use client'

import { useEffect, useState } from 'react'
import { Pickaxe, Loader2, Clock, Coins, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatusBadge } from '@/components/dashboard/tx-meta'
import { toast } from 'sonner'
import { user, userPackages, formatUSDT, formatDateTime } from '@/lib/mock-data'

const COOLDOWN = 24 * 60 * 60 * 1000 // 24h in ms

interface Order {
  id: string
  createdAt: number
  expiredAt: number
  expectedYield: number
  status: 'pending' | 'completed'
}

function useCountdown(target: number | null) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!target) return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [target])
  if (!target) return null
  const diff = Math.max(0, target - now)
  const h = Math.floor(diff / 3_600_000)
  const m = Math.floor((diff % 3_600_000) / 60_000)
  const s = Math.floor((diff % 60_000) / 1000)
  return { diff, h, m, s }
}

export function MiningPanel() {
  const dailyYield = user.totalDailyYield
  // Start mineable in this UI demo.
  const [nextAvailable, setNextAvailable] = useState<number | null>(null)
  const [mining, setMining] = useState(false)
  const [orders, setOrders] = useState<Order[]>([])

  const countdown = useCountdown(nextAvailable)
  const canMine = !nextAvailable || (countdown ? countdown.diff <= 0 : true)

  function handleMine() {
    if (!canMine || mining) return
    setMining(true)
    setTimeout(() => {
      const created = Date.now()
      const order: Order = {
        id: `MIN-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
        createdAt: created,
        expiredAt: created + COOLDOWN,
        expectedYield: dailyYield,
        status: 'pending',
      }
      setOrders((o) => [order, ...o])
      setNextAvailable(created + COOLDOWN)
      setMining(false)
      toast.success('Mining started. Rewards credit in 24 hours.')
    }, 1200)
  }

  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Mine button card */}
      <Card className="glass lg:col-span-2">
        <CardContent className="flex flex-col items-center gap-6 py-10">
          <button
            onClick={handleMine}
            disabled={!canMine || mining}
            className="group relative flex h-52 w-52 items-center justify-center rounded-full transition-transform active:scale-95 disabled:cursor-not-allowed"
          >
            <span
              className={`absolute inset-0 rounded-full border border-primary/30 ${
                canMine && !mining ? 'animate-ping' : ''
              }`}
              style={{ animationDuration: '2.5s' }}
            />
            <span className="absolute inset-2 rounded-full border border-primary/20" />
            <span
              className={`flex h-40 w-40 flex-col items-center justify-center gap-2 rounded-full text-primary-foreground shadow-[0_0_40px_rgba(0,200,150,0.35)] transition-all ${
                canMine
                  ? 'bg-primary group-hover:shadow-[0_0_60px_rgba(0,200,150,0.5)]'
                  : 'bg-muted text-muted-foreground shadow-none'
              }`}
            >
              {mining ? (
                <Loader2 className="h-10 w-10 animate-spin" />
              ) : (
                <Pickaxe className="h-10 w-10" />
              )}
              <span className="text-sm font-semibold">
                {mining ? 'Mining...' : canMine ? 'Tap to mine' : 'On cooldown'}
              </span>
            </span>
          </button>

          {!canMine && countdown ? (
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Next mining in</p>
              <p className="mt-1 font-mono text-3xl font-semibold tabular-nums">
                {pad(countdown.h)}h {pad(countdown.m)}m {pad(countdown.s)}s
              </p>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Expected reward</p>
              <p className="mt-1 font-mono text-3xl font-semibold text-primary">
                {formatUSDT(dailyYield)}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Info column */}
      <div className="flex flex-col gap-4">
        <Card className="glass">
          <CardContent className="flex flex-col gap-4 p-5">
            <InfoRow icon={Coins} label="Daily yield" value={formatUSDT(dailyYield)} accent />
            <InfoRow
              icon={TrendingUp}
              label="Active contracts"
              value={String(userPackages.filter((p) => p.status === 'active').length)}
            />
            <InfoRow icon={Clock} label="Cooldown" value="24 hours" />
          </CardContent>
        </Card>
        <Card className="glass">
          <CardContent className="p-5 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">How mining works</p>
            <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-4">
              <li>Mine once every 24 hours.</li>
              <li>Rewards are credited after the timer expires.</li>
              <li>Yield equals the sum of your active contracts.</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Mining orders */}
      <Card className="glass lg:col-span-3">
        <CardHeader>
          <CardTitle>Yield Orders</CardTitle>
        </CardHeader>
        <CardContent>
          {orders.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No mining orders yet. Tap the button above to start.
            </p>
          ) : (
            <div className="flex flex-col divide-y divide-border">
              {orders.map((o) => (
                <div key={o.id} className="flex items-center gap-3 py-3 first:pt-0">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/12 text-primary">
                    <Pickaxe className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-sm">{o.id}</p>
                    <p className="text-xs text-muted-foreground">
                      Started {formatDateTime(new Date(o.createdAt).toISOString())}
                    </p>
                  </div>
                  <span className="font-mono text-sm text-primary">
                    +{o.expectedYield.toFixed(2)}
                  </span>
                  <StatusBadge status={o.status} />
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function InfoRow({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: typeof Coins
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-2 text-sm text-muted-foreground">
        <Icon className="h-4 w-4" /> {label}
      </span>
      <span className={`font-mono text-sm font-medium ${accent ? 'text-primary' : ''}`}>
        {value}
      </span>
    </div>
  )
}
