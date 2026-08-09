"use client"

import { useMemo, useState } from "react"
import { QRCodeSVG } from "qrcode.react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { depositMethods } from "@/lib/mock-data"
import { toast } from "sonner"
import { Check, Copy, Wallet } from "lucide-react"

const quickAmounts = [50, 100, 250, 500, 1000]

export function DepositFlow() {
  const [amount, setAmount] = useState<string>("100")
  const [methodId, setMethodId] = useState(depositMethods[0].id)
  const [copied, setCopied] = useState(false)

  const method = useMemo(
    () => depositMethods.find((m) => m.id === methodId) ?? depositMethods[0],
    [methodId],
  )

  const numericAmount = Number(amount) || 0

  function copyAddress() {
    navigator.clipboard.writeText(method.address)
    setCopied(true)
    toast.success("Address copied to clipboard")
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-3 space-y-6">
        <Card className="glass border-0">
          <CardHeader>
            <CardTitle className="text-base">Amount</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-muted-foreground">
                $
              </span>
              <Input
                value={amount}
                onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
                inputMode="decimal"
                className="h-14 pl-9 text-2xl font-semibold"
                placeholder="0.00"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {quickAmounts.map((q) => (
                <button
                  key={q}
                  onClick={() => setAmount(String(q))}
                  className={cn(
                    "rounded-lg border px-4 py-2 text-sm font-medium transition-colors",
                    numericAmount === q
                      ? "border-primary bg-accent text-primary"
                      : "border-border text-muted-foreground hover:text-foreground",
                  )}
                >
                  ${q}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardHeader>
            <CardTitle className="text-base">Payment method</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {depositMethods.map((m) => (
              <button
                key={m.id}
                onClick={() => setMethodId(m.id)}
                className={cn(
                  "flex items-center justify-between rounded-xl border p-4 text-left transition-colors",
                  m.id === methodId
                    ? "border-primary bg-accent"
                    : "border-border hover:border-white/20",
                )}
              >
                <div>
                  <p className="font-medium">{m.name}</p>
                  <p className="text-xs text-muted-foreground">{m.network}</p>
                </div>
                <span className="font-mono text-sm text-muted-foreground">{m.symbol}</span>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card className="glass sticky top-24 border-0">
          <CardHeader>
            <CardTitle className="text-base">Complete deposit</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex justify-center rounded-xl bg-white p-4">
              <QRCodeSVG value={method.address} size={168} bgColor="#ffffff" fgColor="#020617" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">
                {method.symbol} deposit address ({method.network})
              </Label>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/60 p-2">
                <code className="flex-1 truncate px-2 text-xs">{method.address}</code>
                <Button size="icon" variant="ghost" className="size-8 shrink-0" onClick={copyAddress}>
                  {copied ? <Check className="size-4 text-primary" /> : <Copy className="size-4" />}
                </Button>
              </div>
            </div>
            <Separator />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">You send</span>
                <span className="font-medium">{numericAmount.toLocaleString()} {method.symbol}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Est. credited</span>
                <span className="font-medium">${numericAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Confirmations</span>
                <Badge variant="secondary" className="font-normal">{method.confirmations} blocks</Badge>
              </div>
            </div>
            <Button
              className="h-11 w-full font-medium"
              onClick={() => toast.success("Deposit submitted", { description: "We'll credit your balance after confirmation." })}
            >
              <Wallet className="size-4" />
              {"I've sent the payment"}
            </Button>
            <p className="text-center text-xs text-muted-foreground text-pretty">
              Only send {method.symbol} on the {method.network} network. Sending any other asset may result in permanent loss.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
