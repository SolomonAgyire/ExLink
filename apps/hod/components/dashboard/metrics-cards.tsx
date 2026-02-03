import { Clock, Users, Building2 } from "lucide-react"

const metrics = [
  {
    label: "Pending Requests",
    value: "15",
    icon: Clock,
    color: "text-amber-600",
    bgColor: "bg-amber-50",
  },
  {
    label: "Active Interns",
    value: "45",
    icon: Users,
    color: "text-primary",
    bgColor: "bg-primary/5",
  },
  {
    label: "Partner Companies",
    value: "3",
    icon: Building2,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
  },
]

export function MetricsCards() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="flex items-center gap-3 rounded-lg border border-border bg-card p-3"
        >
          <div className={`flex size-9 items-center justify-center rounded-lg ${metric.bgColor}`}>
            <metric.icon className={`size-4 ${metric.color}`} />
          </div>
          <div>
            <p className="text-xl font-semibold text-foreground">{metric.value}</p>
            <p className="text-xs text-muted-foreground">{metric.label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
