import AdminUserReferralsPage from "@/components/admin/users/referral"

const page = ({ params }: { params: { id: string } }) => {
   return (
      <AdminUserReferralsPage params={params} />
   )
}

export default page