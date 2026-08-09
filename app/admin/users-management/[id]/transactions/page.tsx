import AdminUserTransactionsPage from "@/components/admin/users/transaction"

const page = ({ params }: { params: { id: string } }) => {
   return (
      <AdminUserTransactionsPage params={params} />
   )
}

export default page