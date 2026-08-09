'use client';

import * as React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Camera, Laptop, Loader2, LogOut, Moon, Sun, Trash2 } from 'lucide-react'
import { useTheme } from 'next-themes'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
   Card,
   CardContent,
   CardDescription,
   CardHeader,
   CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
   AlertDialog,
   AlertDialogAction,
   AlertDialogCancel,
   AlertDialogContent,
   AlertDialogDescription,
   AlertDialogFooter,
   AlertDialogHeader,
   AlertDialogTitle,
   AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { cn } from '@/lib/utils'
import { user } from '@/lib/mock-data'

// ---------- Schemas ----------

const profileSchema = z.object({
   phone: z.string().min(7, 'Enter a valid phone number'),
   telegram: z
      .string()
      .optional()
      .refine((v) => !v || v.startsWith('@'), 'Telegram username should start with @'),
})
type ProfileValues = z.infer<typeof profileSchema>

const passwordSchema = z
   .object({
      currentPassword: z.string().min(1, 'Current password is required'),
      newPassword: z.string().min(8, 'At least 8 characters'),
      confirmPassword: z.string().min(1, 'Confirm your new password'),
   })
   .refine((data) => data.newPassword === data.confirmPassword, {
      message: 'Passwords do not match',
      path: ['confirmPassword'],
   })
type PasswordValues = z.infer<typeof passwordSchema>

// ---------- Page ----------

export default function SettingsPage() {
   return (
      <div className="mx-auto max-w-3xl space-y-6 p-4 lg:p-6">
         <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:w-auto sm:inline-grid">
               <TabsTrigger value="profile">Profile</TabsTrigger>
               <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="space-y-6">
               <ProfileCard />
               <ThemeCard />
            </TabsContent>

            <TabsContent value="security" className="space-y-6">
               <PasswordCard />
               <SessionsCard />
               <DangerZoneCard />
            </TabsContent>
         </Tabs>
      </div>
   )
}

// ---------- Profile ----------

function ProfileCard() {
   const [avatarPreview, setAvatarPreview] = React.useState<string | null>(null)
   const [saving, setSaving] = React.useState(false)
   const fileInputRef = React.useRef<HTMLInputElement>(null)

   const initials = user.fullName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)

   const {
      register,
      handleSubmit,
      formState: { errors, isDirty },
   } = useForm<ProfileValues>({
      resolver: zodResolver(profileSchema),
      defaultValues: {
         phone: user.phone ?? '',
         telegram: user.telegram ?? '',
      },
   })

   function onPickPhoto(e: React.ChangeEvent<HTMLInputElement>) {
      const file = e.target.files?.[0]
      if (!file) return
      setAvatarPreview(URL.createObjectURL(file))
   }

   async function onSubmit(values: ProfileValues) {
      setSaving(true)
      // TODO: PATCH /api/user/profile
      await new Promise((r) => setTimeout(r, 700))
      setSaving(false)
      console.log('Profile updated', values)
   }

   return (
      <Card className="border-border/60 bg-white/2">
         <CardHeader>
            <CardTitle className="text-base">Profile</CardTitle>
            <CardDescription>
               Your personal information and how it appears on your account.
            </CardDescription>
         </CardHeader>
         <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
               <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16 border border-border">
                     {avatarPreview && <AvatarImage src={avatarPreview} alt={user.fullName} />}
                     <AvatarFallback className="bg-primary/15 text-lg font-semibold text-primary">
                        {initials}
                     </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col gap-1.5">
                     <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={onPickPhoto}
                     />
                     <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="gap-1.5"
                        onClick={() => fileInputRef.current?.click()}
                     >
                        <Camera className="h-3.5 w-3.5" />
                        Change photo
                     </Button>
                     <p className="text-xs text-muted-foreground">JPG, PNG or GIF. Max 4MB.</p>
                  </div>
               </div>

               <Separator className="bg-border/60" />

               <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                     <Label>Full name</Label>
                     <Input value={user.fullName} disabled className="disabled:opacity-70" />
                     <p className="text-xs text-muted-foreground">Contact support to change your name.</p>
                  </div>
                  <div className="space-y-1.5">
                     <Label>Email</Label>
                     <Input value={user.email} disabled className="disabled:opacity-70" />
                  </div>
                  <div className="space-y-1.5">
                     <Label htmlFor="phone">Phone number</Label>
                     <Input id="phone" placeholder="+1 555 000 0000" {...register('phone')} />
                     {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
                  </div>
                  <div className="space-y-1.5">
                     <Label htmlFor="telegram">Telegram username</Label>
                     <Input id="telegram" placeholder="@yourhandle" {...register('telegram')} />
                     {errors.telegram && (
                        <p className="text-xs text-destructive">{errors.telegram.message}</p>
                     )}
                  </div>
               </div>

               <div className="flex justify-end">
                  <Button type="submit" disabled={!isDirty || saving} className="gap-1.5">
                     {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                     Save changes
                  </Button>
               </div>
            </form>
         </CardContent>
      </Card>
   )
}

// ---------- Theme ----------

const themeOptions = [
   { value: 'light', label: 'Light', icon: Sun },
   { value: 'dark', label: 'Dark', icon: Moon },
   { value: 'system', label: 'System', icon: Laptop },
] as const

function ThemeCard() {
   const { theme, setTheme } = useTheme()
   const [mounted, setMounted] = React.useState(false)
   React.useEffect(() => setMounted(true), [])

   return (
      <Card className="border-border/60 bg-white/2">
         <CardHeader>
            <CardTitle className="text-base">Appearance</CardTitle>
            <CardDescription>Choose how Novox looks on this device.</CardDescription>
         </CardHeader>
         <CardContent>
            <div className="grid grid-cols-3 gap-3">
               {themeOptions.map((opt) => {
                  const Icon = opt.icon
                  const active = mounted && theme === opt.value
                  return (
                     <button
                        key={opt.value}
                        type="button"
                        onClick={() => setTheme(opt.value)}
                        className={cn(
                           'flex flex-col items-center gap-2 rounded-lg border p-4 text-sm transition-colors',
                           active
                              ? 'border-primary/50 bg-primary/10 text-primary'
                              : 'border-border/60 text-muted-foreground hover:bg-white/5 hover:text-foreground',
                        )}
                     >
                        <Icon className="h-5 w-5" />
                        {opt.label}
                     </button>
                  )
               })}
            </div>
         </CardContent>
      </Card>
   )
}

// ---------- Security: Password ----------

function PasswordCard() {
   const [saving, setSaving] = React.useState(false)
   const {
      register,
      handleSubmit,
      reset,
      formState: { errors },
   } = useForm<PasswordValues>({ resolver: zodResolver(passwordSchema) })

   async function onSubmit(values: PasswordValues) {
      setSaving(true)
      // TODO: PATCH /api/user/password
      await new Promise((r) => setTimeout(r, 700))
      setSaving(false)
      reset()
   }

   return (
      <Card className="border-border/60 bg-white/2">
         <CardHeader>
            <CardTitle className="text-base">Change password</CardTitle>
            <CardDescription>Use a strong password you don&apos;t use elsewhere.</CardDescription>
         </CardHeader>
         <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
               <div className="space-y-1.5">
                  <Label htmlFor="currentPassword">Current password</Label>
                  <Input id="currentPassword" type="password" {...register('currentPassword')} />
                  {errors.currentPassword && (
                     <p className="text-xs text-destructive">{errors.currentPassword.message}</p>
                  )}
               </div>
               <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                     <Label htmlFor="newPassword">New password</Label>
                     <Input id="newPassword" type="password" {...register('newPassword')} />
                     {errors.newPassword && (
                        <p className="text-xs text-destructive">{errors.newPassword.message}</p>
                     )}
                  </div>
                  <div className="space-y-1.5">
                     <Label htmlFor="confirmPassword">Confirm new password</Label>
                     <Input id="confirmPassword" type="password" {...register('confirmPassword')} />
                     {errors.confirmPassword && (
                        <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>
                     )}
                  </div>
               </div>
               <div className="flex justify-end">
                  <Button type="submit" disabled={saving} className="gap-1.5">
                     {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                     Update password
                  </Button>
               </div>
            </form>
         </CardContent>
      </Card>
   )
}

// ---------- Security: Sessions ----------

function SessionsCard() {
   const [loggingOut, setLoggingOut] = React.useState(false)

   async function onLogoutAll() {
      setLoggingOut(true)
      // TODO: POST /api/auth/logout-all — invalidate all refresh tokens for this user
      await new Promise((r) => setTimeout(r, 700))
      setLoggingOut(false)
   }

   return (
      <Card className="border-border/60 bg-white/2">
         <CardHeader>
            <CardTitle className="text-base">Sessions</CardTitle>
            <CardDescription>Sign out of Novox on all other devices.</CardDescription>
         </CardHeader>
         <CardContent>
            <div className="flex items-center justify-between gap-4 rounded-lg border border-border/60 p-3">
               <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-muted-foreground">
                     <LogOut className="h-4 w-4" />
                  </span>
                  <div>
                     <p className="text-sm font-medium">Log out of all devices</p>
                     <p className="text-xs text-muted-foreground">
                        This will end every active session except this one.
                     </p>
                  </div>
               </div>
               <Button variant="outline" size="sm" disabled={loggingOut} onClick={onLogoutAll}>
                  {loggingOut ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : 'Log out all'}
               </Button>
            </div>
         </CardContent>
      </Card>
   )
}

// ---------- Security: Danger zone ----------

function DangerZoneCard() {
   const [deleting, setDeleting] = React.useState(false)

   async function onDelete() {
      setDeleting(true)
      // TODO: DELETE /api/user — then sign out and redirect to /login
      await new Promise((r) => setTimeout(r, 700))
      setDeleting(false)
   }

   return (
      <Card className="border-destructive/30 bg-destructive/3">
         <CardHeader>
            <CardTitle className="text-base text-destructive">Delete account</CardTitle>
            <CardDescription>
               Permanently delete your account, balance, and transaction history. This cannot be undone.
            </CardDescription>
         </CardHeader>
         <CardContent>
            <AlertDialog>
               <AlertDialogTrigger>
                  <Button variant="destructive" size="sm" className="gap-1.5">
                     <Trash2 className="h-3.5 w-3.5" />
                     Delete my account
                  </Button>
               </AlertDialogTrigger>
               <AlertDialogContent>
                  <AlertDialogHeader>
                     <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                     <AlertDialogDescription>
                        This will permanently delete your Novox account and remove your data from our
                        servers. Any active packages or pending balance will be forfeited.
                     </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                     <AlertDialogCancel>Cancel</AlertDialogCancel>
                     <AlertDialogAction
                        onClick={onDelete}
                        disabled={deleting}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                     >
                        {deleting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : 'Delete account'}
                     </AlertDialogAction>
                  </AlertDialogFooter>
               </AlertDialogContent>
            </AlertDialog>
         </CardContent>
      </Card>
   )
}