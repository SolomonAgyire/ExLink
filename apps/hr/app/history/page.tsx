"use client"

import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { HRHeader } from "@/components/dashboard/hr-header"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from "lucide-react"

const hires = [
  { id: 1, name: "Efua Osei", role: "Mining Eng. Intern", hired: "Jan 2026", dept: "Mining" },
  { id: 2, name: "Nana Agyeman", role: "Engineering Intern", hired: "Dec 2025", dept: "Mining" },
  { id: 3, name: "Akosua Darko", role: "Operations Intern", hired: "Nov 2025", dept: "Mining" },
  { id: 4, name: "Yaw Adjei", role: "Mining Eng. Intern", hired: "Oct 2025", dept: "Mining" },
]

export default function HiredHistoryPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      <main className="min-w-0 flex-1 pl-0 md:pl-64">
        <HRHeader
          title="Hired History"
          subtitle="Past placements · 4 this year"
        />
        <div className="p-4 sm:p-6 lg:p-8">
          <Card className="border border-border bg-card shadow-sm">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent border-b border-border">
                    <TableHead className="text-xs font-semibold text-muted-foreground py-3 pl-4">Name</TableHead>
                    <TableHead className="text-xs font-semibold text-muted-foreground py-3">Role</TableHead>
                    <TableHead className="text-xs font-semibold text-muted-foreground py-3">Dept</TableHead>
                    <TableHead className="text-xs font-semibold text-muted-foreground py-3">Hired</TableHead>
                    <TableHead className="text-xs font-semibold text-muted-foreground py-3 pr-4">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {hires.map((row) => (
                    <TableRow key={row.id} className="border-b border-border last:border-0">
                      <TableCell className="py-2.5 pl-4 font-medium text-foreground text-sm">
                        {row.name}
                      </TableCell>
                      <TableCell className="py-2.5 text-sm text-muted-foreground">{row.role}</TableCell>
                      <TableCell className="py-2.5 text-sm text-muted-foreground">{row.dept}</TableCell>
                      <TableCell className="py-2.5 text-sm text-muted-foreground">{row.hired}</TableCell>
                      <TableCell className="py-2.5 pr-4">
                        <Badge className="bg-success/15 text-success-foreground border-0 gap-1 text-xs">
                          <CheckCircle className="size-3" />
                          Placed
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <p className="mt-3 text-xs text-muted-foreground sm:text-sm">
            Hired candidates from UMaT pipeline. Export for records if needed.
          </p>
        </div>
      </main>
    </div>
  )
}
