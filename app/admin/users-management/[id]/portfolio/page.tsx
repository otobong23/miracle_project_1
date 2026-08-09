import AdminUserPortfolioPage from '@/components/admin/users/portfolio'

const page = ({ params }: { params: { id: string } }) => {
  return (
    <AdminUserPortfolioPage params={params} />
  )
}

export default page