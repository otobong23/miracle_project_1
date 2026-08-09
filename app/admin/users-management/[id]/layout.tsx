// app/admin/users/[id]/layout.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowLeft, Briefcase, Receipt, Users as UsersIcon } from 'lucide-react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import { use } from 'react'

// TODO: replace with GET /api/admin/users/:id — stands in for the user info shown
// in the header across all three tabs.
const mockUsersById: Record<
   string,
   {
      fullName: string
      email: string
      phone: string
      balance: number
      status: 'active' | 'suspended'
      joinedAt: string
   }
> = {
   u1: {
      fullName: 'Amaka Obi',
      email: 'amaka@example.com',
      phone: '+234 803 000 1111',
      balance: 1240.5,
      status: 'active',
      joinedAt: '2026-02-14',
   },
}

const tabs = [
   { key: 'portfolio', label: 'Portfolio', icon: Briefcase },
   { key: 'transactions', label: 'Transactions', icon: Receipt },
   { key: 'referrals', label: 'Referrals', icon: UsersIcon },
]

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ id: string }>; // 2. Update type to reflect it is a Promise
};

export default function AdminUserDetailLayout({
   children,
   params,
}: LayoutProps) {
   const pathname = usePathname()
   const unpackedParams = use(params)
   const target = mockUsersById[unpackedParams.id] ?? {
      fullName: 'Unknown user',
      email: '—',
      phone: '—',
      balance: 0,
      status: 'active' as const,
      joinedAt: '—',
   }

   const initials = target.fullName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)

   return (
      <div className="space-y-6 p-4 lg:p-6">
         <Link
            href="/admin/users-management"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
         >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to users
         </Link>

         <div className="flex flex-col gap-4 rounded-lg border border-border/60 bg-white/2 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
               <Avatar className="h-12 w-12 border border-border">
                  <AvatarFallback className="bg-primary/15 text-sm font-semibold text-primary">
                     {initials}
                  </AvatarFallback>
               </Avatar>
               <div>
                  <p className="font-medium">{target.fullName}</p>
                  <p className="text-xs text-muted-foreground">{target.email}</p>
                  <p className="text-xs text-muted-foreground">{target.phone}</p>
               </div>
            </div>
            <div className="flex items-center gap-6 text-sm">
               <div>
                  <p className="text-xs text-muted-foreground">Balance</p>
                  <p className="font-mono font-medium">${target.balance.toLocaleString()}</p>
               </div>
               <div>
                  <p className="text-xs text-muted-foreground">Status</p>
                  <span
                     className={cn(
                        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize',
                        target.status === 'active'
                           ? 'border-primary/30 bg-primary/10 text-primary'
                           : 'border-destructive/30 bg-destructive/10 text-destructive',
                     )}
                  >
                     {target.status}
                  </span>
               </div>
               <div>
                  <p className="text-xs text-muted-foreground">Joined</p>
                  <p className="font-medium">{target.joinedAt}</p>
               </div>
            </div>
         </div>

         <div className="flex gap-1 border-b border-border/60">
            {tabs.map((tab) => {
               const href = `/admin/users-management/${unpackedParams.id}/${tab.key}`
               const active = pathname?.startsWith(href)
               const Icon = tab.icon
               return (
                  <Link
                     key={tab.key}
                     href={href}
                     className={cn(
                        'flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm font-medium transition-colors',
                        active
                           ? 'border-primary text-primary'
                           : 'border-transparent text-muted-foreground hover:text-foreground',
                     )}
                  >
                     <Icon className="h-3.5 w-3.5" />
                     {tab.label}
                  </Link>
               )
            })}
         </div>

         {children}
      </div>
   )
}