import { Card, CardContent } from "@/components/ui/card"
import { ShieldCheck, Lock } from "lucide-react"

export function IdentityCard() {
  return (
    <Card className="overflow-hidden border border-border bg-card shadow-sm rounded-lg gap-0 py-0">
      <CardContent className="p-3 sm:p-3.5">
        <div className="flex items-start gap-2.5 sm:gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground sm:h-12 sm:w-12 lg:h-14 lg:w-14"
            aria-hidden
          >
            <span className="text-sm font-bold sm:text-base lg:text-lg">SA</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Lock className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground sm:text-xs">
                University Data
              </span>
            </div>
            <div className="space-y-1 sm:space-y-1.5">
              <InfoField label="Full Name" value="Solomon Agyire" />
              <InfoField label="Index Number" value="557878" />
              <InfoField label="Department" value="Computer Science" />
              <InfoField label="Current GPA" value="3.52" />
            </div>
          </div>
        </div>
        <div className="mt-2.5 pt-2.5 border-t border-border">
          <span className="inline-flex items-center gap-1.5 rounded border border-border bg-muted/50 px-2 py-1 text-xs font-medium text-muted-foreground sm:gap-2 sm:px-2.5 sm:py-1 sm:text-sm">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            Verified by UMaT Registry
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

function InfoField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-2">
      <span className="text-xs text-muted-foreground sm:min-w-[100px] lg:text-sm">
        {label}
      </span>
      <span className="text-sm font-semibold text-foreground lg:text-base">
        {value}
      </span>
    </div>
  )
}
