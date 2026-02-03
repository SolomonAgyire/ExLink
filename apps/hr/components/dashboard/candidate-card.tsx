"use client"

import { useState } from "react"
import { CheckCircle, FileText, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"

interface CandidateCardProps {
  name: string
  major: string
  level: string
  gpa: string
  resumeUrl?: string
  isVerified?: boolean
  appliedDate?: string
  onReject?: () => void
  onInvite?: () => void
}

export function CandidateCard({
  name,
  major,
  level,
  gpa,
  resumeUrl = "#",
  isVerified = true,
  appliedDate = "2 days ago",
  onReject,
  onInvite,
}: CandidateCardProps) {
  const [viewOpen, setViewOpen] = useState(false)

  return (
    <>
      <Card className="flex flex-col overflow-hidden border border-border bg-card shadow-sm">
        <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2 sm:pb-3">
          <div className="space-y-0.5 min-w-0 sm:space-y-1">
            <h3 className="truncate text-base font-semibold text-card-foreground sm:text-lg lg:text-xl">
              {name}
            </h3>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              className="h-7 gap-1 px-2 text-xs"
              onClick={() => setViewOpen(true)}
            >
              <Eye className="size-3" />
              View
            </Button>
            {isVerified && (
              <Badge className="bg-success text-success-foreground gap-1 text-xs sm:text-sm">
                <CheckCircle className="size-3 shrink-0" />
                <span className="sm:hidden">Verified</span>
                <span className="hidden sm:inline">Verified Student</span>
              </Badge>
            )}
          </div>
        </CardHeader>

        <CardContent className="flex-1 space-y-2 pt-0 sm:space-y-3">
          <div className="space-y-1.5 sm:space-y-2">
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="text-muted-foreground shrink-0">Major:</span>
              <span className="truncate font-medium text-card-foreground">{major}</span>
            </div>
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="text-muted-foreground shrink-0">Level:</span>
              <span className="font-medium text-card-foreground">{level}</span>
            </div>
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="text-muted-foreground shrink-0">GPA:</span>
              <span className="font-medium text-card-foreground">{gpa}</span>
            </div>
          </div>

          <a
            href={resumeUrl}
            className="inline-flex items-center gap-2 rounded-md bg-secondary px-2.5 py-1.5 text-xs text-secondary-foreground sm:px-3 sm:py-2 sm:text-sm"
          >
            <FileText className="size-4 shrink-0" />
            Resume.pdf
          </a>
        </CardContent>

        <CardFooter className="flex flex-col gap-2 border-t border-border bg-muted/30 pt-3 sm:flex-row sm:gap-3 sm:pt-4">
          <Button
            variant="outline"
            className="w-full flex-1 bg-transparent sm:flex-1"
            onClick={onReject}
          >
            Reject
          </Button>
          <Button
            className="w-full flex-1 bg-accent text-accent-foreground sm:flex-1"
            onClick={onInvite}
          >
            Invite
          </Button>
        </CardFooter>
      </Card>

      <Dialog open={viewOpen} onOpenChange={setViewOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Application — {name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Major</span>
              <span className="font-medium">{major}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Level</span>
              <span className="font-medium">{level}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">GPA</span>
              <span className="font-medium">{gpa}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Applied</span>
              <span className="font-medium">{appliedDate}</span>
            </div>
            {isVerified && (
              <div className="flex items-center gap-2 pt-1">
                <Badge className="bg-success text-success-foreground gap-1 text-xs w-fit">
                  <CheckCircle className="size-3" />
                  Verified Student
                </Badge>
              </div>
            )}
            <a
              href={resumeUrl}
              className="inline-flex items-center gap-2 rounded-md bg-secondary px-3 py-2 text-sm text-secondary-foreground"
            >
              <FileText className="size-4" />
              View resume (Resume.pdf)
            </a>
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setViewOpen(false)}>
              Close
            </Button>
            <Button className="bg-accent text-accent-foreground" onClick={onInvite}>
              Invite
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
