"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { user } from "@/lib/mock-data"
import { toast } from "sonner"
import { KeyRound, Wallet } from "lucide-react"

export function PaymentSettings() {
  const [address, setAddress] = useState(user.walletAddress)
  const [network, setNetwork] = useState("usdt-bep20")

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="glass border-0">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-accent">
              <Wallet className="size-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-base">Withdrawal address</CardTitle>
              <CardDescription>Where your withdrawals will be sent by default.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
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
            <Label>Wallet address</Label>
            <Input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="h-11 font-mono text-sm"
            />
          </div>
          <Button
            className="h-11 w-full font-medium"
            onClick={() => toast.success("Withdrawal address saved")}
          >
            Save address
          </Button>
        </CardContent>
      </Card>

      <Card className="glass border-0">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-accent">
              <KeyRound className="size-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-base flex items-center gap-2">
                Withdrawal password
                {user.hasWithdrawalPassword ? (
                  <Badge variant="secondary" className="font-normal">Set</Badge>
                ) : (
                  <Badge className="bg-amber-500/15 text-amber-400 font-normal hover:bg-amber-500/15">
                    Not set
                  </Badge>
                )}
              </CardTitle>
              <CardDescription>An extra layer of security for every withdrawal.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>New withdrawal password</Label>
            <Input type="password" placeholder="Enter password" className="h-11" />
          </div>
          <div className="space-y-2">
            <Label>Confirm password</Label>
            <Input type="password" placeholder="Re-enter password" className="h-11" />
          </div>
          <Button
            className="h-11 w-full font-medium"
            onClick={() => toast.success("Withdrawal password updated")}
          >
            Update password
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
