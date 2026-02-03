"use client"

import { Check, CalendarCheck, Eye, XCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ApplicationStatus = "interview" | "reviewing" | "rejected"

interface ApplicationCardProps {
  company: string
  role?: string
  status: ApplicationStatus
  timeline?: {
    applied: boolean
    hodSigned: boolean
    interview?: boolean
  }
  statusText?: string
  timeAgo?: string
}

export function ApplicationCard({
  company,
  role,
  status,
  timeline,
  statusText,
  timeAgo,
}: ApplicationCardProps) {
  return (
    <Card className="flex w-full flex-col overflow-hidden border border-border bg-card shadow-sm rounded-lg gap-0 py-0">
      <CardHeader className="flex flex-row items-start justify-between gap-2 px-3 py-2.5 sm:px-3.5 sm:py-3">
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-card-foreground tracking-tight sm:text-lg truncate">
            {company}
          </h3>
          {role && (
            <p className="mt-0.5 text-sm text-muted-foreground line-clamp-2">{role}</p>
          )}
        </div>
        {status === "interview" && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-muted/50 px-2 py-0.5 text-xs font-medium text-muted-foreground">
            <CalendarCheck className="size-3" />
            Interview
          </span>
        )}
        {status === "reviewing" && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-muted/50 px-2 py-0.5 text-xs font-medium text-muted-foreground">
            <Eye className="size-3" />
            Under review
          </span>
        )}
        {status === "rejected" && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-muted/50 px-2 py-0.5 text-xs font-medium text-muted-foreground">
            <XCircle className="size-3" />
            Not moving forward
          </span>
        )}
      </CardHeader>

      <CardContent className="flex-1 space-y-2 px-3 pb-2 sm:px-3.5 sm:space-y-2.5">
        {status === "interview" && timeline && (
          <div className="flex flex-wrap items-center gap-1">
            <TimelineChip label="Applied" done={timeline.applied} />
            <span className="text-muted-foreground/40 text-xs">·</span>
            <TimelineChip label="HOD Signed" done={timeline.hodSigned} />
            <span className="text-muted-foreground/40 text-xs">·</span>
            <TimelineChip label="Interview" done={timeline.interview} active />
          </div>
        )}
        {status === "reviewing" && timeline && (
          <div className="flex flex-wrap items-center gap-1">
            <TimelineChip label="Applied" done={timeline.applied} />
            <span className="text-muted-foreground/40 text-xs">·</span>
            <TimelineChip label="HOD Signed" done={timeline.hodSigned} />
          </div>
        )}
        {statusText && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {statusText}
            {timeAgo && (
              <span className="ml-1 text-muted-foreground/80">({timeAgo})</span>
            )}
          </p>
        )}
      </CardContent>

      {status === "rejected" && (
        <CardFooter className="flex flex-wrap gap-2 px-3 py-2 sm:gap-2 sm:px-3.5 sm:py-2.5">
          <Button size="sm" className="flex-1 sm:flex-initial text-sm font-medium bg-primary text-primary-foreground">
            See Feedback
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}

function TimelineChip({
  label,
  done,
  active,
}: {
  label: string
  done?: boolean
  active?: boolean
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-xs font-medium",
        done && "border-border bg-muted/50 text-foreground",
        active && !done && "border-border bg-muted text-foreground",
        !done && !active && "border-border bg-muted/30 text-muted-foreground"
      )}
    >
      {done && <Check className="size-2.5 shrink-0" strokeWidth={2.5} />}
      {label}
    </span>
  )
}
