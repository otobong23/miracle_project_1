// Mock data layer for the Novox platform UI.
// All values here are placeholders for the eventual backend.

export type TransactionType =
  | 'deposit'
  | 'withdrawal'
  | 'purchase'
  | 'mining'
  | 'referral'
  | 'yield'

export type TxStatus = 'pending' | 'completed' | 'rejected'

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  status: TxStatus
  description: string
  reference: string
  createdAt: string
}

export interface Package {
  id: string
  name: string
  price: number
  dailyRate: number
  duration: number
  revenue: number
  category: 'entry' | 'premium'
  image: string
  description: string
  purchased?: boolean
}

export interface UserPackage {
  id: string
  name: string
  image: string
  purchasePrice: number
  dailyYield: number
  totalRevenue: number
  earnedSoFar: number
  status: 'active' | 'expired'
  startedAt: string
  expiresAt: string
  completedAt?: string
  totalDays: number
  daysElapsed: number
}

export interface CrewMember {
  id: string
  name: string
  joinDate: string
  status: 'active' | 'inactive'
  investment: number
  teamSize: number
}

export interface NovoxNotification {
  id: string
  title: string
  message: string
  read: boolean
  createdAt: string
  type: TransactionType | 'system'
}

export const user = {
  fullName: 'Marcus Chen',
  email: 'marcus.chen@example.com',
  phone: '+1 415 555 0132',
  telegram: '@marcuschen',
  balance: 4820.5,
  availableBalance: 3120.5,
  activeInvestment: 1700,
  totalDeposits: 6200,
  totalWithdrawals: 1450,
  totalDailyYield: 19.6,
  todaysYield: 19.6,
  totalEarnings: 2310.75,
  referralBonus: 486.2,
  referralCount: 18,
  activePackages: 3,
  expiredPackages: 2,
  referralCode: 'NVX82HS8',
  referralLink: 'https://novox.com/signup?ref=NVX82HS8',
  walletAddress: '0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063',
  hasWithdrawalPassword: false,
  hasWithdrawalAddress: false,
}

//for user stats chart
export const stats = {
  balanceHistory: [
    { label: 'Mar', value: 1200 },
    { label: 'Apr', value: 1850 },
    { label: 'May', value: 2400 },
    { label: 'Jun', value: 3100 },
    { label: 'Jul', value: 3980 },
    { label: 'Aug', value: 4820 },
  ],
  dailyEarnings: [
    { label: 'Mon', value: 14 },
    { label: 'Tue', value: 16.4 },
    { label: 'Wed', value: 15.2 },
    { label: 'Thu', value: 18 },
    { label: 'Fri', value: 17.6 },
    { label: 'Sat', value: 19.6 },
    { label: 'Sun', value: 19.6 },
  ],
  investmentGrowth: [
    { label: 'Mar', value: 300 },
    { label: 'Apr', value: 600 },
    { label: 'May', value: 900 },
    { label: 'Jun', value: 1200 },
    { label: 'Jul', value: 1500 },
    { label: 'Aug', value: 1700 },
  ],
}

export const packages: Package[] = [
  {
    id: 'iron-seed',
    name: 'Iron Seed',
    price: 30,
    dailyRate: 1.2,
    duration: 50,
    revenue: 60,
    category: 'entry',
    image: '/packages/iron-seed.png',
    description:
      'The perfect entry point into Novox mining. Iron Seed gives new miners a low-risk contract with steady daily returns for 50 days.',
  },
  {
    id: 'bronze-seed',
    name: 'Bronze Seed',
    price: 60,
    dailyRate: 2.4,
    duration: 60,
    revenue: 144,
    category: 'entry',
    image: '/packages/bronze-seed.png',
    description:
      'Step up your yield with Bronze Seed. A balanced 60-day contract designed for miners ready to scale their daily rewards.',
  },
  {
    id: 'copper-seed',
    name: 'Copper Seed',
    price: 120,
    dailyRate: 4,
    duration: 60,
    revenue: 240,
    category: 'premium',
    image: '/packages/copper-seed.png',
    description:
      'A premium 60-day contract with accelerated daily yields. Copper Seed is built for serious miners compounding their portfolio.',
    purchased: true,
  },
  {
    id: 'copper-seed-v2',
    name: 'Copper Seed V2',
    price: 350,
    dailyRate: 12,
    duration: 70,
    revenue: 840,
    category: 'premium',
    image: '/packages/copper-seed-v2.png',
    description:
      'Our flagship contract. Copper Seed V2 delivers the highest daily yield across a 70-day term for maximum expected revenue.',
  },
]

export const userPackages: UserPackage[] = [
  {
    id: 'up-1',
    name: 'Copper Seed',
    image: '/packages/copper-seed.png',
    purchasePrice: 120,
    dailyYield: 4,
    totalRevenue: 240,
    earnedSoFar: 96,
    status: 'active',
    startedAt: '2026-06-30',
    expiresAt: '2026-08-29',
    totalDays: 60,
    daysElapsed: 24,
  },
  {
    id: 'up-2',
    name: 'Bronze Seed',
    image: '/packages/bronze-seed.png',
    purchasePrice: 60,
    dailyYield: 2.4,
    totalRevenue: 144,
    earnedSoFar: 108,
    status: 'active',
    startedAt: '2026-06-08',
    expiresAt: '2026-08-07',
    totalDays: 60,
    daysElapsed: 45,
  },
  {
    id: 'up-3',
    name: 'Iron Seed',
    image: '/packages/iron-seed.png',
    purchasePrice: 30,
    dailyYield: 1.2,
    totalRevenue: 60,
    earnedSoFar: 40.8,
    status: 'active',
    startedAt: '2026-07-06',
    expiresAt: '2026-08-25',
    totalDays: 50,
    daysElapsed: 34,
  },
  {
    id: 'up-4',
    name: 'Iron Seed',
    image: '/packages/iron-seed.png',
    purchasePrice: 30,
    dailyYield: 1.2,
    totalRevenue: 60,
    earnedSoFar: 60,
    status: 'expired',
    startedAt: '2026-03-01',
    expiresAt: '2026-04-20',
    completedAt: '2026-04-20',
    totalDays: 50,
    daysElapsed: 50,
  },
  {
    id: 'up-5',
    name: 'Bronze Seed',
    image: '/packages/bronze-seed.png',
    purchasePrice: 60,
    dailyYield: 2.4,
    totalRevenue: 144,
    earnedSoFar: 144,
    status: 'expired',
    startedAt: '2026-02-01',
    expiresAt: '2026-04-02',
    completedAt: '2026-04-02',
    totalDays: 60,
    daysElapsed: 60,
  },
]

export const transactions: Transaction[] = [
  {
    id: 't-1',
    type: 'yield',
    amount: 19.6,
    status: 'completed',
    description: 'Daily mining yield credited',
    reference: 'YLD-9F2A11',
    createdAt: '2026-07-23T08:02:00Z',
  },
  {
    id: 't-2',
    type: 'referral',
    amount: 12.0,
    status: 'completed',
    description: 'Level 1 referral bonus from Aisha K.',
    reference: 'REF-77B3C0',
    createdAt: '2026-07-22T19:41:00Z',
  },
  {
    id: 't-3',
    type: 'mining',
    amount: 4.0,
    status: 'completed',
    description: 'Mining reward — Copper Seed',
    reference: 'MIN-2C8D45',
    createdAt: '2026-07-22T08:00:00Z',
  },
  {
    id: 't-4',
    type: 'deposit',
    amount: 500,
    status: 'completed',
    description: 'BEP20 deposit approved',
    reference: 'DEP-A1F902',
    createdAt: '2026-07-20T14:22:00Z',
  },
  {
    id: 't-5',
    type: 'withdrawal',
    amount: 250,
    status: 'pending',
    description: 'Withdrawal to whitelisted address',
    reference: 'WD-5510EF',
    createdAt: '2026-07-19T10:15:00Z',
  },
  {
    id: 't-6',
    type: 'purchase',
    amount: 120,
    status: 'completed',
    description: 'Purchased Copper Seed package',
    reference: 'PUR-0099AA',
    createdAt: '2026-06-30T09:30:00Z',
  },
  {
    id: 't-7',
    type: 'referral',
    amount: 6.0,
    status: 'completed',
    description: 'Level 2 referral bonus from Diego M.',
    reference: 'REF-31DD70',
    createdAt: '2026-06-28T16:05:00Z',
  },
  {
    id: 't-8',
    type: 'withdrawal',
    amount: 300,
    status: 'rejected',
    description: 'Withdrawal rejected — address mismatch',
    reference: 'WD-88C1B2',
    createdAt: '2026-06-25T11:48:00Z',
  },
  {
    id: 't-9',
    type: 'deposit',
    amount: 1000,
    status: 'completed',
    description: 'BEP20 deposit approved',
    reference: 'DEP-B7E301',
    createdAt: '2026-06-22T13:12:00Z',
  },
  {
    id: 't-10',
    type: 'yield',
    amount: 17.6,
    status: 'completed',
    description: 'Daily mining yield credited',
    reference: 'YLD-4A1189',
    createdAt: '2026-06-21T08:01:00Z',
  },
]

export const crew: Record<'level1' | 'level2' | 'level3', CrewMember[]> = {
  level1: [
    { id: 'c1', name: 'Aisha Kamara', joinDate: '2026-05-12', status: 'active', investment: 350, teamSize: 6 },
    { id: 'c2', name: 'Diego Morales', joinDate: '2026-05-20', status: 'active', investment: 120, teamSize: 3 },
    { id: 'c3', name: 'Lena Fischer', joinDate: '2026-06-01', status: 'inactive', investment: 0, teamSize: 0 },
    { id: 'c4', name: 'Tomas Novak', joinDate: '2026-06-15', status: 'active', investment: 60, teamSize: 1 },
  ],
  level2: [
    { id: 'c5', name: 'Priya Nair', joinDate: '2026-06-05', status: 'active', investment: 120, teamSize: 2 },
    { id: 'c6', name: 'Kwame Mensah', joinDate: '2026-06-18', status: 'active', investment: 30, teamSize: 0 },
    { id: 'c7', name: 'Sofia Rossi', joinDate: '2026-07-02', status: 'inactive', investment: 0, teamSize: 0 },
  ],
  level3: [
    { id: 'c8', name: 'Hiro Tanaka', joinDate: '2026-07-08', status: 'active', investment: 60, teamSize: 0 },
    { id: 'c9', name: 'Amara Obi', joinDate: '2026-07-14', status: 'active', investment: 30, teamSize: 0 },
  ],
}

export const referralStats = {
  totalReferrals: 18,
  level1: 4,
  level2: 3,
  level3: 2,
  earnings: 486.2,
  percentages: { level1: 10, level2: 5, level3: 2 },
}

export const notifications: NovoxNotification[] = [
  {
    id: 'n-1',
    title: 'Mining available',
    message: 'Your 24-hour cooldown has ended. You can mine again now.',
    read: false,
    createdAt: '2026-07-23T08:00:00Z',
    type: 'mining',
  },
  {
    id: 'n-2',
    title: 'Daily yield received',
    message: 'You received 19.60 USDT in daily mining yield.',
    read: false,
    createdAt: '2026-07-23T08:02:00Z',
    type: 'yield',
  },
  {
    id: 'n-3',
    title: 'Referral bonus',
    message: 'Aisha Kamara generated a 12.00 USDT Level 1 referral bonus.',
    read: false,
    createdAt: '2026-07-22T19:41:00Z',
    type: 'referral',
  },
  {
    id: 'n-4',
    title: 'Deposit approved',
    message: 'Your deposit of 500 USDT has been approved and credited.',
    read: true,
    createdAt: '2026-07-20T14:25:00Z',
    type: 'deposit',
  },
  {
    id: 'n-5',
    title: 'Package purchased',
    message: 'Copper Seed is now active in your portfolio.',
    read: true,
    createdAt: '2026-06-30T09:31:00Z',
    type: 'purchase',
  },
]

export const depositWallet = {
  address: '0x2c1B7a4f9E4d8b3A6c5D9e0F1a2B3c4D5e6F7a8B',
  network: 'BEP20 (BSC)',
  minDeposit: 20,
}

export interface DepositMethod {
  id: string
  name: string
  symbol: string
  network: string
  address: string
  confirmations: number
}

export const depositMethods: DepositMethod[] = [
  {
    id: 'usdt-bep20',
    name: 'Tether USD',
    symbol: 'USDT',
    network: 'BEP20 (BSC)',
    address: '0x2c1B7a4f9E4d8b3A6c5D9e0F1a2B3c4D5e6F7a8B',
    confirmations: 15,
  },
  {
    id: 'usdt-trc20',
    name: 'Tether USD',
    symbol: 'USDT',
    network: 'TRC20 (Tron)',
    address: 'TQ5vN8kLm2pX9wY3cB7dF4gH6jK1sR0aZ8',
    confirmations: 20,
  },
  {
    id: 'btc',
    name: 'Bitcoin',
    symbol: 'BTC',
    network: 'Bitcoin',
    address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
    confirmations: 3,
  },
  {
    id: 'eth',
    name: 'Ethereum',
    symbol: 'ETH',
    network: 'ERC20',
    address: '0x9fD3a7B4c5E6d8F1a2B3c4D5e6F7a8B9c0D1e2F3',
    confirmations: 12,
  },
]

export function formatUSDT(value: number) {
  return `${value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} USDT`
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
