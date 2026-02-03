import { Button } from "@/components/ui/button"
import { MetricsCards } from "@/components/dashboard/metrics-cards"
import { ClearanceTable } from "@/components/dashboard/clearance-table"
import { Upload, CheckSquare } from "lucide-react"

export default function ClearancePage() {
  return (
    <>
      <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-4">
        <div>
          <h1 className="text-base font-semibold text-foreground">
            Clearance Requests
          </h1>
          <p className="text-xs text-muted-foreground">
            Approve students for internship eligibility
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-1.5 bg-transparent">
            <Upload className="size-3.5" />
            Import Grades (CSV)
          </Button>
          <Button size="sm" className="gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90">
            <CheckSquare className="size-3.5" />
            Bulk Approve
          </Button>
        </div>
      </header>

      <div className="flex-1 p-4 space-y-4">
        <MetricsCards />
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">
              Pending requests
            </h2>
            <span className="text-xs text-muted-foreground">
              Showing 8 of 15 requests
            </span>
          </div>
          <ClearanceTable />
        </div>
      </div>
    </>
  )
}
