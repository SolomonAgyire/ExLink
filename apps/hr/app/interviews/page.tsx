"use client"

import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { HRHeader } from "@/components/dashboard/hr-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Video } from "lucide-react"

const interviews = [
  { id: 1, name: "Kwame Asante", role: "Mining Eng. Intern", date: "Mar 15, 2026", time: "10:00 AM", slot: "Slot 1" },
  { id: 2, name: "Abena Mensah", role: "Mining Eng. Intern", date: "Mar 16, 2026", time: "2:00 PM", slot: "Slot 2" },
  { id: 3, name: "Kofi Boateng", role: "Engineering Intern", date: "Mar 17, 2026", time: "11:00 AM", slot: "Slot 3" },
]

export default function InterviewsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      <main className="min-w-0 flex-1 pl-0 md:pl-64">
        <HRHeader
          title="Interviews"
          subtitle="Scheduled · 3 upcoming"
        />
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
            {interviews.map((item) => (
              <Card key={item.id} className="border border-border bg-card shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-semibold text-foreground text-sm sm:text-base">{item.name}</h3>
                      <p className="text-xs text-muted-foreground sm:text-sm">{item.role}</p>
                    </div>
                    <Badge variant="secondary" className="text-xs shrink-0">{item.slot}</Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground sm:text-sm">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="size-3.5 shrink-0" />
                      {item.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5 shrink-0" />
                      {item.time}
                    </span>
                  </div>
                  <Button variant="outline" size="sm" className="mt-3 w-full gap-1.5 text-xs">
                    <Video className="size-3.5" />
                    Join interview
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground sm:text-sm">
            {interviews.length} interviews scheduled. Reschedule from candidate view if needed.
          </p>
        </div>
      </main>
    </div>
  )
}
