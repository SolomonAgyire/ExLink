import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CalendarCheck, MapPin, Video, Clock } from "lucide-react"

const interviews = [
  {
    company: "Gold Fields Ghana",
    role: "Mining Engineering Intern",
    date: "Mar 15, 2026",
    time: "10:00 AM",
    status: "Scheduled",
    location: "Tarkwa Office / Video call",
    duration: "45 min",
  },
  {
    company: "AngloGold Ashanti",
    role: "Engineering Intern",
    date: "—",
    time: "—",
    status: "Pending",
    location: "—",
    duration: "—",
  },
]

export default function InterviewsPage() {
  return (
    <div className="flex-1 p-4 sm:p-5 lg:p-6">
      <section className="mb-3 sm:mb-4">
        <h2 className="mb-1.5 text-sm font-semibold text-foreground sm:mb-2 sm:text-base lg:text-lg">
          Interviews
        </h2>
        <p className="mb-4 text-sm text-muted-foreground">
          Upcoming and past interview schedule.
        </p>
        <div className="space-y-4">
          {interviews.map((i) => (
            <Card key={`${i.company}-${i.role}`} className="border border-border bg-card shadow-sm rounded-lg overflow-hidden">
              <CardContent className="p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex gap-3 min-w-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <CalendarCheck className="h-6 w-6" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-foreground sm:text-base">{i.company}</h3>
                      <p className="text-sm text-muted-foreground mt-0.5">{i.role}</p>
                      {i.date !== "—" && (
                        <>
                          <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 shrink-0" />
                            {i.date} · {i.time}
                            {i.duration !== "—" && ` (${i.duration})`}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 shrink-0" />
                            {i.location}
                          </p>
                        </>
                      )}
                      {i.date === "—" && (
                        <p className="text-xs text-muted-foreground mt-2">Date and time to be confirmed.</p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <span
                      className={
                        i.status === "Scheduled"
                          ? "rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                          : "rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground"
                      }
                    >
                      {i.status}
                    </span>
                    {i.status === "Scheduled" && (
                      <>
                        <Button size="sm" variant="outline" className="gap-1.5 text-xs">
                          <Video className="h-3.5 w-3.5" />
                          Join
                        </Button>
                        <Button size="sm" variant="outline" className="gap-1.5 text-xs">
                          <CalendarCheck className="h-3.5 w-3.5" />
                          Add to calendar
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
