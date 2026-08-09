import { PageHeader } from "@/components/dashboard/page-header"
import { DepositFlow } from "@/components/wallet/deposit-flow"

export default function DepositPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Deposit funds"
        description="Add funds to your Novox balance using crypto. Deposits are credited after network confirmation."
      />
      <DepositFlow />
    </div>
  )
}
