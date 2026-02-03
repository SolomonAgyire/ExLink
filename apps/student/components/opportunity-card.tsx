"use client"

import { Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface OpportunityCardProps {
  company: string
  department: string
  logo?: string
}

export function OpportunityCard({
  company,
  department,
}: OpportunityCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden border border-border bg-card shadow-sm rounded-lg gap-0 py-0">
      <CardContent className="flex flex-row items-center justify-between gap-2 px-3 py-2.5 sm:px-3.5 sm:py-3">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary sm:h-10 sm:w-10">
            <Building2 className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-card-foreground sm:text-lg lg:text-xl">
              {company}
            </h3>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {department}
            </p>
          </div>
        </div>
        <Button size="sm" className="shrink-0 bg-primary text-primary-foreground text-sm font-medium">
          View
        </Button>
      </CardContent>
    </Card>
  )
}