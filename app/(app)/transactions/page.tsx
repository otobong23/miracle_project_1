import { PageHeader } from '@/components/dashboard/page-header'
import { TransactionsTable } from '@/components/transactions/transactions-table'

const page = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Transactions"
        description="Every financial action on your account."
      />
      <TransactionsTable />
    </div>
  )
}

export default page