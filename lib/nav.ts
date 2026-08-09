import {
  LayoutDashboard,
  Boxes,
  Briefcase,
  Pickaxe,
  ArrowDownToLine,
  ArrowUpFromLine,
  Wallet,
  Receipt,
  Users,
  Settings,
  type LucideIcon,
  Users2Icon,
} from 'lucide-react'

export interface NavItem {
  label: string
  href: string
  icon: LucideIcon
}

export const navGroups: { title: string; items: NavItem[] }[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Packages', href: '/packages', icon: Boxes },
      { label: 'Portfolio', href: '/portfolio', icon: Briefcase },
      { label: 'Mining', href: '/mining', icon: Pickaxe },
    ],
  },
  {
    title: 'Wallet',
    items: [
      { label: 'Deposit', href: '/deposit', icon: ArrowDownToLine },
      { label: 'Withdraw', href: '/withdraw', icon: ArrowUpFromLine },
      { label: 'Payment Settings', href: '/payment-settings', icon: Wallet },
      { label: 'Transactions', href: '/transactions', icon: Receipt },
    ],
  },
  {
    title: 'Network',
    items: [
      { label: 'Referral & Crew', href: '/referral', icon: Users },
      { label: 'Settings', href: '/settings', icon: Settings },
    ],
  },
]

export const adminNavGroups: { title: string; items: NavItem[] }[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
      { label: 'Users', href: '/admin/users-management', icon: Users2Icon },
      { label: 'Settings', href: '/admin/system-settings', icon: Settings },
    ],
  },
  {
    title: 'Requests',
    items: [
      { label: 'Deposit', href: '/admin/requests/deposit', icon: ArrowDownToLine },
      { label: 'Withdrawal', href: '/admin/requests/withdraw', icon: ArrowUpFromLine },
    ],
  },
]
