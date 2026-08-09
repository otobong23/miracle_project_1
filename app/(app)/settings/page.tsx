import { PageHeader } from "@/components/dashboard/page-header"
import SettingsPage from "@/components/settings/settings"


const page = () => {
   return (
      <div>
         <PageHeader
            title="Settings"
            description="Manage your profile, appearance, and account security."
         />
         <SettingsPage />
      </div>
   )
}

export default page