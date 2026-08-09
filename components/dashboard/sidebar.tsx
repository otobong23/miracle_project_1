'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { X } from 'lucide-react'
import { NovoxLogo } from '@/components/brand'
import { adminNavGroups, navGroups } from '@/lib/nav'
import { cn } from '@/lib/utils'
import { formatUSDT, user } from '@/lib/mock-data'

function NavLinks({ onNavigate, role = "user" }: { onNavigate?: () => void, role: "user" | "admin" }) {
  const pathname = usePathname()
  const navtype = {
    "user": navGroups,
    "admin": adminNavGroups
  }
  return (
    <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-4 no-scrollbar">
      {navtype[role].map((group) => (
        <div key={group.title} className="flex flex-col gap-1">
          <p className="px-3 pb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {group.title}
          </p>
          {group.items.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + '/')
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                    : 'text-muted-foreground hover:bg-white/5 hover:text-foreground',
                )}
              >
                <item.icon
                  className={cn('h-4.5 w-4.5', active && 'text-primary')}
                  aria-hidden
                />
                {item.label}
              </Link>
            )
          })}
        </div>
      ))}
    </nav>
  )
}

function BalanceCard() {
  return (
    <div className="mx-3 mb-4 rounded-xl border border-primary/20 bg-primary/5 p-4">
      <p className="text-xs text-muted-foreground">Available balance</p>
      <p className="mt-1 font-mono text-lg font-semibold text-primary">
        {formatUSDT(user.availableBalance)}
      </p>
      <Link
        href="/deposit"
        className="mt-3 flex w-full items-center justify-center rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        Deposit funds
      </Link>
    </div>
  )
}

export function DesktopSidebar({ role = "user" }: { role: "user" | "admin" }) {
  return (
    <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
      <div className="flex h-16 items-center px-5">
        <Link href="/dashboard">
          <NovoxLogo />
        </Link>
      </div>
      <NavLinks role={role} />
      { role === "user" && <BalanceCard /> }
    </aside>
  )
}

export function MobileSidebar({
  open,
  onClose,
  role = "user"
}: {
  open: boolean
  onClose: () => void,
  role: "user" | "admin" 
}) {
  return (
    <div
      className={cn(
        'fixed inset-0 z-50 lg:hidden',
        open ? 'pointer-events-auto' : 'pointer-events-none',
      )}
      aria-hidden={!open}
    >
      <div
        className={cn(
          'absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity',
          open ? 'opacity-100' : 'opacity-0',
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          'absolute left-0 top-0 flex h-full w-72 flex-col border-r border-sidebar-border bg-sidebar transition-transform',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <NovoxLogo />
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-white/5 hover:text-foreground"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <NavLinks onNavigate={onClose} role={role} />
        { role === "user" && <BalanceCard /> }
      </aside>
    </div>
  )
}
