import { PageHeader } from "@/components/dashboard/page-header"
import { WithdrawFlow } from "@/components/wallet/withdraw-flow"

export default function WithdrawPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Withdraw funds"
        description="Send your available balance to an external wallet. Requests are reviewed before processing."
      />
      <WithdrawFlow />
    </div>
  )
}
