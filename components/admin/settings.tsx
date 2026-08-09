// app/admin/settings/page.tsx
'use client'

import * as React from 'react'
import { useForm, type Resolver } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { AlertTriangle, Loader2, Megaphone } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'

// ---------- Schema (replace with real values from GET /api/admin/settings) ----------

const settingsSchema = z.object({
  walletAddress: z.string().min(10, 'Enter a valid BEP20 address'),
  minDeposit: z.coerce.number().positive('Must be greater than 0'),
  minWithdrawal: z.coerce.number().positive('Must be greater than 0'),
  maxWithdrawal: z.coerce.number().positive('Must be greater than 0'),
  refLevel1: z.coerce.number().min(0).max(100),
  refLevel2: z.coerce.number().min(0).max(100),
  refLevel3: z.coerce.number().min(0).max(100),
  supportEmail: z.string().email('Enter a valid email'),
  supportTelegram: z.string().min(1, 'Required'),
})
type SettingsValues = z.infer<typeof settingsSchema>

export default function SystemSettingsPage() {
  const [saving, setSaving] = React.useState(false)
  const [maintenance, setMaintenance] = React.useState(false)
  const [maintenanceMsg, setMaintenanceMsg] = React.useState(
    'Novox is undergoing scheduled maintenance. We will be back shortly.',
  )
  const [savingMaintenance, setSavingMaintenance] = React.useState(false)

  const [announcement, setAnnouncement] = React.useState('')
  const [publishing, setPublishing] = React.useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema) as Resolver<SettingsValues>,
    defaultValues: {
      walletAddress: '0x4f2A...8dC1',
      minDeposit: 10,
      minWithdrawal: 5,
      maxWithdrawal: 5000,
      refLevel1: 10,
      refLevel2: 5,
      refLevel3: 2,
      supportEmail: 'support@novox.com',
      supportTelegram: '@novox_support',
    },
  })

  async function onSubmit(values: SettingsValues) {
    setSaving(true)
    // TODO: PATCH /api/admin/settings
    await new Promise((r) => setTimeout(r, 700))
    setSaving(false)
    console.log('Settings saved', values)
  }

  async function onToggleMaintenance(checked: boolean) {
    setSavingMaintenance(true)
    // TODO: PATCH /api/admin/settings/maintenance { enabled: checked, message: maintenanceMsg }
    await new Promise((r) => setTimeout(r, 500))
    setMaintenance(checked)
    setSavingMaintenance(false)
  }

  async function onPublishAnnouncement() {
    if (!announcement.trim()) return
    setPublishing(true)
    // TODO: POST /api/admin/announcements { message: announcement }
    await new Promise((r) => setTimeout(r, 700))
    setPublishing(false)
    setAnnouncement('')
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 lg:p-6">
      <div>
        <h1 className="text-xl font-semibold">System Settings</h1>
        <p className="text-sm text-muted-foreground">
          Platform-wide configuration for deposits, withdrawals, referrals, and support.
        </p>
      </div>

      {/* Maintenance mode — separate from the form so it can take effect independently */}
      <Card
        className={
          maintenance
            ? 'border-amber-500/40 bg-amber-500/4'
            : 'border-border/60 bg-white/2'
        }
      >
        <CardHeader className="flex flex-row items-start justify-between space-y-0">
          <div className="flex gap-3">
            <span
              className={
                maintenance
                  ? 'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400'
                  : 'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-muted-foreground'
              }
            >
              <AlertTriangle className="h-4 w-4" />
            </span>
            <div>
              <CardTitle className="text-base">Maintenance mode</CardTitle>
              <CardDescription>
                Temporarily block user-facing access while you make changes.
              </CardDescription>
            </div>
          </div>
          <Switch
            checked={maintenance}
            onCheckedChange={onToggleMaintenance}
            disabled={savingMaintenance}
          />
        </CardHeader>
        {maintenance && (
          <CardContent>
            <Label htmlFor="maintenanceMsg" className="text-xs">
              Message shown to users
            </Label>
            <Textarea
              id="maintenanceMsg"
              className="mt-1.5"
              rows={2}
              value={maintenanceMsg}
              onChange={(e) => setMaintenanceMsg(e.target.value)}
              onBlur={() => onToggleMaintenance(true)}
            />
          </CardContent>
        )}
      </Card>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card className="border-border/60 bg-white/2">
          <CardHeader>
            <CardTitle className="text-base">Deposits &amp; withdrawals</CardTitle>
            <CardDescription>
              Wallet address users deposit to, and limits on transaction amounts.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="walletAddress">Deposit wallet address (BEP20)</Label>
              <Input id="walletAddress" className="font-mono" {...register('walletAddress')} />
              {errors.walletAddress && (
                <p className="text-xs text-destructive">{errors.walletAddress.message}</p>
              )}
            </div>

            <Separator className="bg-border/60" />

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label htmlFor="minDeposit">Minimum deposit</Label>
                <Input id="minDeposit" type="number" step="0.01" {...register('minDeposit')} />
                {errors.minDeposit && (
                  <p className="text-xs text-destructive">{errors.minDeposit.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="minWithdrawal">Minimum withdrawal</Label>
                <Input
                  id="minWithdrawal"
                  type="number"
                  step="0.01"
                  {...register('minWithdrawal')}
                />
                {errors.minWithdrawal && (
                  <p className="text-xs text-destructive">{errors.minWithdrawal.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="maxWithdrawal">Maximum withdrawal</Label>
                <Input
                  id="maxWithdrawal"
                  type="number"
                  step="0.01"
                  {...register('maxWithdrawal')}
                />
                {errors.maxWithdrawal && (
                  <p className="text-xs text-destructive">{errors.maxWithdrawal.message}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-white/2">
          <CardHeader>
            <CardTitle className="text-base">Referral percentages</CardTitle>
            <CardDescription>
              Commission paid to referrers per level, as a percentage of investment.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label htmlFor="refLevel1">Level 1</Label>
                <div className="relative">
                  <Input id="refLevel1" type="number" step="0.1" {...register('refLevel1')} />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                    %
                  </span>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="refLevel2">Level 2</Label>
                <div className="relative">
                  <Input id="refLevel2" type="number" step="0.1" {...register('refLevel2')} />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                    %
                  </span>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="refLevel3">Level 3</Label>
                <div className="relative">
                  <Input id="refLevel3" type="number" step="0.1" {...register('refLevel3')} />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                    %
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-white/2">
          <CardHeader>
            <CardTitle className="text-base">Support</CardTitle>
            <CardDescription>Contact details shown to users across the platform.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="supportEmail">Support email</Label>
                <Input id="supportEmail" type="email" {...register('supportEmail')} />
                {errors.supportEmail && (
                  <p className="text-xs text-destructive">{errors.supportEmail.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="supportTelegram">Support Telegram</Label>
                <Input id="supportTelegram" placeholder="@handle" {...register('supportTelegram')} />
                {errors.supportTelegram && (
                  <p className="text-xs text-destructive">{errors.supportTelegram.message}</p>
                )}
              </div>
            </div>
          </CardContent>
          <CardFooter className="justify-end">
            <Button type="submit" disabled={!isDirty || saving} className="gap-1.5">
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Save settings
            </Button>
          </CardFooter>
        </Card>
      </form>

      {/* Announcements — its own action, independent of the settings form */}
      <Card className="border-border/60 bg-white/2">
        <CardHeader>
          <CardTitle className="text-base">Announcements</CardTitle>
          <CardDescription>
            Publish a message that appears in every user's notification feed.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="e.g. New Copper Seed V2 package is now live!"
            rows={3}
            value={announcement}
            onChange={(e) => setAnnouncement(e.target.value)}
          />
        </CardContent>
        <CardFooter className="justify-end">
          <Button
            onClick={onPublishAnnouncement}
            disabled={!announcement.trim() || publishing}
            className="gap-1.5"
          >
            {publishing ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Megaphone className="h-3.5 w-3.5" />
            )}
            Publish to all users
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}