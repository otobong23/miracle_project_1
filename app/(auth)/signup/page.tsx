'use client'

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Eye, EyeOff, Loader2, Check, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'

function SignupForm() {
  const router = useRouter()
  const params = useSearchParams()
  const refFromUrl = params.get('ref') ?? ''

  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [pw, setPw] = useState('')
  const [confirm, setConfirm] = useState('')

  const pwMatch = pw.length > 0 && pw === confirm
  const pwMismatch = confirm.length > 0 && pw !== confirm

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!pwMatch) {
      toast.error('Passwords do not match')
      return
    }
    setLoading(true)
    setTimeout(() => {
      toast.success('Account created. Your referral code is ready.')
      router.push('/dashboard')
    }, 800)
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">Create account</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Join Novox and start mining in minutes.
      </p>

      <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" required placeholder="Marcus Chen" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required placeholder="you@example.com" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" type="tel" required placeholder="+1 415 555 0132" />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPw ? 'text' : 'password'}
              required
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="At least 8 characters"
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPw((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label={showPw ? 'Hide password' : 'Show password'}
            >
              {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="confirm">Confirm password</Label>
          <Input
            id="confirm"
            type={showPw ? 'text' : 'password'}
            required
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Re-enter password"
          />
          {pwMismatch && (
            <p className="flex items-center gap-1 text-xs text-destructive">
              <X className="h-3.5 w-3.5" /> Passwords do not match
            </p>
          )}
          {pwMatch && (
            <p className="flex items-center gap-1 text-xs text-primary">
              <Check className="h-3.5 w-3.5" /> Passwords match
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="ref">
            Referral code{' '}
            <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Input
            id="ref"
            placeholder="NVX82HS8"
            defaultValue={refFromUrl}
            className="font-mono uppercase"
          />
        </div>

        <Button type="submit" disabled={loading} className="mt-2 w-full">
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link href="/login" className="font-medium text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  )
}

export default function SignupPage() {
  return (
    <Suspense fallback={null}>
      <SignupForm />
    </Suspense>
  )
}
