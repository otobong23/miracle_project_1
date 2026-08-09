import { PageHeader } from '@/components/dashboard/page-header'
import { MiningPanel } from '@/components/mining/mining-panel'

export default function MiningPage() {
  return (
    <div>
      <PageHeader
        title="Mining"
        description="Mine once every 24 hours to claim your daily yield from active contracts."
      />
      <MiningPanel />
    </div>
  )
}
