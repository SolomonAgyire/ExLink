"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Building2, MapPin } from "lucide-react"
import { useCompanies } from "@/hooks/use-companies"

export default function CompaniesPage() {
  const { data: companies, loading, error } = useCompanies()

  return (
    <div className="flex-1 p-4 sm:p-5 lg:p-6">
      <section className="mb-3 sm:mb-4">
        <h2 className="mb-1.5 text-sm font-semibold text-foreground sm:mb-2 sm:text-base lg:text-lg">
          Partner Companies
        </h2>
        <p className="mb-4 text-sm text-muted-foreground">
          Companies offering internships through ExLink.
        </p>
        {loading && <p className="text-sm text-muted-foreground">Loading…</p>}
        {error && <p className="text-sm text-destructive">Failed to load companies.</p>}
        {!loading && !error && (
          <div className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
            {companies.map((c) => (
              <Card key={c.name} className="border border-border bg-card shadow-sm rounded-lg overflow-hidden">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-foreground sm:text-base">{c.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        {c.location}
                      </p>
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
