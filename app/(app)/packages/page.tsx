import { Wallet } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/page-header'
import { PackageGrid } from '@/components/packages/package-grid'
import { user, formatUSDT } from '@/lib/mock-data'

export default function PackagesPage() {
  return (
    <div>
      <PageHeader
        title="Mining Packages"
        description="Choose a contract to start earning daily yields. Each package can only be purchased once."
      >
        <div className="flex items-center gap-2 rounded-lg border border-primary/25 bg-primary/10 px-3 py-2">
          <Wallet className="h-4 w-4 text-primary" />
          <span className="text-sm">
            <span className="text-muted-foreground">Available: </span>
            <span className="font-mono font-medium text-primary">
              {formatUSDT(user.availableBalance)}
            </span>
          </span>
        </div>
      </PageHeader>
      <PackageGrid />
    </div>
  )
}
