import { PortalSidebar } from "@/components/portal-sidebar"
import { PortalHeader } from "@/components/portal-header"

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-background">
      <PortalSidebar />
      <main className="flex-1 overflow-auto flex flex-col min-w-0">
        <PortalHeader />
        {children}
      </main>
    </div>
  )
}
