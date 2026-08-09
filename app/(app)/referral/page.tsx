import { PageHeader } from "@/components/dashboard/page-header"
import { ReferralsPage } from "@/components/referral/referral-panel"

const page = () => {
   return (
      <div className="space-y-6">
         <PageHeader
            title="Referral crew"
            description="Earn bonuses across three levels of your network."
         />
         <ReferralsPage />
      </div>
   )
}

export default page