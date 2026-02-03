"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MetricsCards } from "@/components/dashboard/metrics-cards"
import {
  ClipboardCheck,
  Users,
  Building2,
  ArrowRight,
  Calendar,
  FileText,
} from "lucide-react"
import { useRecentClearanceRequests } from "@/hooks/use-clearance"

export default function DashboardPage() {
  const { data: recentRequests, loading } = useRecentClearanceRequests()

  return (
    <>
      <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-4">
        <div>
          <h1 className="text-base font-semibold text-foreground">
            Department of Mining Engineering
          </h1>
          <p className="text-xs text-muted-foreground">
            Internship Clearance Portal
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground shrink-0">
          <Calendar className="size-4 shrink-0" />
          <span>Academic year 2025/2026 · Semester 2</span>
        </div>
      </header>

      <div className="flex-1 p-4 space-y-5">
        <p className="text-sm text-muted-foreground max-w-2xl">
          Overview of your department&apos;s internship clearance, student eligibility, and partner companies. Use the quick actions below or the sidebar to manage requests and data.
        </p>

        <MetricsCards />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/clearance"
            className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted/30"
          >
            <div className="flex size-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
              <ClipboardCheck className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-foreground">Clearance Requests</h3>
              <p className="text-xs text-muted-foreground">Approve students for internship</p>
            </div>
            <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
          </Link>
          <Link
            href="/students"
            className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted/30"
          >
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Users className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-foreground">Student Database</h3>
              <p className="text-xs text-muted-foreground">View and manage students</p>
            </div>
            <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
          </Link>
          <Link
            href="/companies"
            className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted/30"
          >
            <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <Building2 className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-foreground">Company List</h3>
              <p className="text-xs text-muted-foreground">Partner companies</p>
            </div>
            <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
          </Link>
        </div>

        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <h2 className="text-sm font-semibold text-foreground">Recent clearance requests</h2>
            <Button asChild variant="ghost" size="sm" className="gap-1 text-xs">
              <Link href="/clearance">
                View all
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
          <div className="divide-y divide-border">
            {loading ? (
              <div className="px-4 py-6 text-sm text-muted-foreground">Loading…</div>
            ) : (
              recentRequests.map((req) => (
                <div
                  key={req.indexNumber}
                  className="flex items-center justify-between gap-3 px-4 py-2.5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                      <FileText className="size-4 text-muted-foreground" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{req.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {req.indexNumber} · {req.submitted}
                      </p>
                    </div>
                  </div>
                  <span
                    className={
                      req.status === "approved"
                        ? "rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700"
                        : "rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700"
                    }
                  >
                    {req.status === "approved" ? "Approved" : "Pending"}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  )
}
