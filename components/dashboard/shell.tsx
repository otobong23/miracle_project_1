'use client'

import { useState } from 'react'
import { DesktopSidebar, MobileSidebar } from './sidebar'
import { Topbar } from './topbar'

export function DashboardShell({ children, role = "user" }: { children: React.ReactNode, role?: "user" | "admin" }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-svh">
      <DesktopSidebar role={role} />
      <MobileSidebar role={role} open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        { role === "user" && <Topbar onMenu={() => setMobileOpen(true)} /> }
        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  )
}
