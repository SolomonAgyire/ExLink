"use client"

import { ApplicationCard } from "@/components/application-card"
import { OpportunityCard } from "@/components/opportunity-card"
import { useApplications } from "@/hooks/use-applications"
import { useOpportunities } from "@/hooks/use-opportunities"

export default function StudentPortal() {
  const { data: applications, loading: applicationsLoading } = useApplications()
  const { data: opportunities, loading: opportunitiesLoading } = useOpportunities()
  const featuredOpportunities = opportunities.slice(0, 4)

  return (
    <div className="flex-1 p-4 sm:p-5 lg:p-6">
      <section className="mb-3 sm:mb-4">
        <h2 className="mb-1.5 text-sm font-semibold text-foreground sm:mb-2 sm:text-base lg:text-lg">
          My Applications
        </h2>
        {applicationsLoading ? (
          <p className="text-sm text-muted-foreground">Loading applications…</p>
        ) : (
          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {applications.map((app) => (
              <ApplicationCard
                key={`${app.company}-${app.role ?? ""}`}
                company={app.company}
                role={app.role}
                status={app.status}
                timeline={app.timeline}
                statusText={app.statusText}
                timeAgo={app.timeAgo}
              />
            ))}
          </div>
        )}
      </section>

      <section className="mb-3 sm:mb-4">
        <h2 className="mb-1.5 text-sm font-semibold text-foreground sm:mb-2 sm:text-base lg:text-lg">
          Available Opportunities
        </h2>
        {opportunitiesLoading ? (
          <p className="text-sm text-muted-foreground">Loading opportunities…</p>
        ) : (
          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featuredOpportunities.map((o) => (
              <OpportunityCard key={`${o.company}-${o.department}`} company={o.company} department={o.department} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
