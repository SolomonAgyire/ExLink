"use client"

import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { HRHeader } from "@/components/dashboard/hr-header"
import { FilterBar } from "@/components/dashboard/filter-bar"
import { CandidateCard } from "@/components/dashboard/candidate-card"
import { useCandidates } from "@/hooks/use-candidates"

export default function RecruitmentDashboard() {
  const { data: candidates, loading, error } = useCandidates()

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />

      <main className="min-w-0 flex-1 pl-0 md:pl-64">
        <HRHeader
          title="Recruitment Portal"
          subtitle="Applications & interviews"
          action={
            <Button className="w-full gap-1.5 bg-primary text-primary-foreground sm:w-auto sm:shrink-0" size="sm">
              <Plus className="size-4 shrink-0" />
              New Posting
            </Button>
          }
        />

        <div className="p-4 sm:p-6 lg:p-8">
          <div className="mb-4 sm:mb-6">
            <h2 className="mb-2 text-base font-semibold text-foreground sm:mb-3 sm:text-lg">
              Inbox
            </h2>
            <FilterBar />
          </div>

          {loading && <p className="text-sm text-muted-foreground">Loading candidates…</p>}
          {error && <p className="text-sm text-destructive">Failed to load candidates.</p>}
          {!loading && !error && (
            <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:gap-6 xl:grid-cols-3">
              {candidates.map((candidate) => (
                <CandidateCard
                  key={candidate.id}
                  name={candidate.name}
                  major={candidate.major}
                  level={candidate.level}
                  gpa={candidate.gpa}
                  isVerified={candidate.isVerified}
                  appliedDate={candidate.appliedDate}
                  resumeUrl={candidate.resumeUrl}
                  onReject={() => {}}
                  onInvite={() => {}}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
