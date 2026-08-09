"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { user, formatUSDT } from "@/lib/mock-data"
import { toast } from "sonner"
import { ArrowUpRight, ShieldCheck } from "lucide-react"

const FEE_RATE = 0.02
const MIN_WITHDRAW = 20

export function WithdrawFlow() {
  const available = user.availableBalance
  const [amount, setAmount] = useState("")
  const [network, setNetwork] = useState("usdt-bep20")
  const [address, setAddress] = useState("")

  const numeric = Number(amount) || 0
  const fee = numeric * FEE_RATE
  const receive = Math.max(numeric - fee, 0)

  const invalid =
    numeric < MIN_WITHDRAW || numeric > available || address.trim().length < 12

  function submit() {
    if (invalid) return
    toast.success("Withdrawal requested", {
      description: `${formatUSDT(receive)} will be sent after admin approval.`,
    })
    setAmount("")
    setAddress("")
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <Card className="glass border-0">
          <CardHeader>
            <CardTitle className="text-base">Withdrawal details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Amount</Label>
                <button
                  className="text-xs font-medium text-primary"
                  onClick={() => setAmount(String(available))}
                >
                  Max: {formatUSDT(available)}
                </button>
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-muted-foreground">
                  $
                </span>
                <Input
                  value={amount}
                  onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
                  inputMode="decimal"
                  placeholder="0.00"
                  className="h-14 pl-9 text-2xl font-semibold"
                />
              </div>
              {numeric > 0 && numeric < MIN_WITHDRAW && (
                <p className="text-xs text-destructive">Minimum withdrawal is ${MIN_WITHDRAW}.</p>
              )}
              {numeric > available && (
                <p className="text-xs text-destructive">Amount exceeds withdrawable balance.</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Network</Label>
              <Select value={network} onValueChange={setNetwork}>
                <SelectTrigger className="h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="usdt-bep20">USDT · BEP20 (BSC)</SelectItem>
                  <SelectItem value="usdt-trc20">USDT · TRC20 (Tron)</SelectItem>
                  <SelectItem value="btc">Bitcoin</SelectItem>
                  <SelectItem value="eth">Ethereum · ERC20</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Destination address</Label>
              <Input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Paste your wallet address"
                className="h-11 font-mono text-sm"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card className="glass sticky top-24 border-0">
          <CardHeader>
            <CardTitle className="text-base">Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Withdrawal amount</span>
                <span className="font-medium">{formatUSDT(numeric)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Network fee (2%)</span>
                <span className="font-medium text-destructive">-{formatUSDT(fee)}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-base">
                <span className="font-medium">You receive</span>
                <span className="font-semibold text-primary">{formatUSDT(receive)}</span>
              </div>
            </div>
            <Button className="h-11 w-full font-medium" disabled={invalid} onClick={submit}>
              <ArrowUpRight className="size-4" />
              Request withdrawal
            </Button>
            <div className="flex items-start gap-2 rounded-lg border border-border bg-secondary/40 p-3 text-xs text-muted-foreground">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
              <p className="text-pretty">
                Withdrawals are reviewed by our team and typically processed within 24 hours for
                security.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
