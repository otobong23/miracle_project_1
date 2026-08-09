import { PageHeader } from "@/components/dashboard/page-header"
import { PaymentSettings } from "@/components/wallet/payment-settings"

export default function PaymentSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Payment settings"
        description="Manage your default withdrawal address and security credentials."
      />
      <PaymentSettings />
    </div>
  )
}
