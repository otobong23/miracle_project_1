import Link from 'next/link'
import { NovoxLogo } from '@/components/brand'
import { ShieldCheck, TrendingUp, Users } from 'lucide-react'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-svh">
      {/* Brand panel */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden border-r border-border bg-sidebar p-10 lg:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'radial-gradient(40rem 40rem at 20% 10%, rgba(0,200,150,0.14), transparent 60%), radial-gradient(30rem 30rem at 90% 90%, rgba(34,211,238,0.10), transparent 55%)',
          }}
        />
        <Link href="/" className="relative">
          <NovoxLogo />
        </Link>
        <div className="relative max-w-md">
          <h2 className="text-3xl font-semibold leading-tight text-balance">
            Mine, invest, and grow your crypto portfolio with Novox.
          </h2>
          <p className="mt-3 text-sm text-muted-foreground text-pretty">
            Deposit BEP20, activate mining packages, and earn predictable daily
            yields while building your referral crew.
          </p>
          <ul className="mt-8 flex flex-col gap-4">
            {[
              { icon: TrendingUp, text: 'Up to 12 USDT daily yield per contract' },
              { icon: ShieldCheck, text: 'Whitelisted withdrawals & password protection' },
              { icon: Users, text: '3-level referral rewards up to 10%' },
            ].map((f) => (
              <li key={f.text} className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/12 text-primary">
                  <f.icon className="h-4.5 w-4.5" />
                </span>
                <span className="text-sm text-foreground/90">{f.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-muted-foreground">
          © {new Date().getFullYear()} Novox. All rights reserved.
        </p>
      </div>

      {/* Form panel */}
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <NovoxLogo />
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}
