"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Briefcase } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useOpportunities } from "@/hooks/use-opportunities"

export default function OpportunitiesPage() {
  const { data: opportunities, loading, error } = useOpportunities()

  return (
    <div className="flex-1 p-4 sm:p-5 lg:p-6">
      <section className="mb-3 sm:mb-4">
        <h2 className="mb-1.5 text-sm font-semibold text-foreground sm:mb-2 sm:text-base lg:text-lg">
          Available Opportunities
        </h2>
        <p className="mb-4 text-sm text-muted-foreground">
          Internship roles in the mining and related sectors.
        </p>
        {loading && <p className="text-sm text-muted-foreground">Loading…</p>}
        {error && <p className="text-sm text-destructive">Failed to load opportunities.</p>}
        {!loading && !error && (
          <div className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
            {opportunities.map((o) => (
              <Card key={`${o.role}-${o.company}`} className="border border-border bg-card shadow-sm rounded-lg overflow-hidden">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-foreground sm:text-base">{o.role}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{o.company}</p>
                      <p className="text-xs text-muted-foreground mt-1">{o.department}</p>
                      <Button size="sm" className="mt-2 w-full sm:w-auto" asChild>
                        <Link href="#">View</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
