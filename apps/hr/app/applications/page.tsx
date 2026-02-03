"use client"

import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { HRHeader } from "@/components/dashboard/hr-header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent } from "@/components/ui/card"
import { Eye } from "lucide-react"

const applications = [
  { id: 1, name: "Kwame Asante", role: "Mining Eng. Intern", applied: "2 hours ago", status: "new" },
  { id: 2, name: "Abena Mensah", role: "Mining Eng. Intern", applied: "5 hours ago", status: "new" },
  { id: 3, name: "Kofi Boateng", role: "Engineering Intern", applied: "1 day ago", status: "reviewed" },
  { id: 4, name: "Ama Owusu", role: "Mining Eng. Intern", applied: "1 day ago", status: "new" },
  { id: 5, name: "Yaw Adjei", role: "Operations Intern", applied: "2 days ago", status: "new" },
]

export default function IncomingApplicationsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      <main className="min-w-0 flex-1 pl-0 md:pl-64">
        <HRHeader
          title="Incoming Applications"
          subtitle="5 new · Review and respond"
        />
        <div className="p-4 sm:p-6 lg:p-8">
          <Card className="border border-border bg-card shadow-sm">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent border-b border-border">
                    <TableHead className="text-xs font-semibold text-muted-foreground py-3 pl-4">Applicant</TableHead>
                    <TableHead className="text-xs font-semibold text-muted-foreground py-3">Role</TableHead>
                    <TableHead className="text-xs font-semibold text-muted-foreground py-3">Applied</TableHead>
                    <TableHead className="text-xs font-semibold text-muted-foreground py-3">Status</TableHead>
                    <TableHead className="text-xs font-semibold text-muted-foreground py-3 pr-4 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {applications.map((row) => (
                    <TableRow key={row.id} className="border-b border-border last:border-0">
                      <TableCell className="py-2.5 pl-4 font-medium text-foreground text-sm">
                        {row.name}
                      </TableCell>
                      <TableCell className="py-2.5 text-sm text-muted-foreground">{row.role}</TableCell>
                      <TableCell className="py-2.5 text-sm text-muted-foreground">{row.applied}</TableCell>
                      <TableCell className="py-2.5">
                        <Badge
                          variant={row.status === "new" ? "default" : "secondary"}
                          className={row.status === "new" ? "bg-primary text-primary-foreground text-xs" : "text-xs"}
                        >
                          {row.status === "new" ? "New" : "Reviewed"}
                        </Badge>
                      </TableCell>
                      <TableCell className="py-2.5 pr-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button variant="ghost" size="sm" className="h-7 gap-1 px-2 text-xs">
                            <Eye className="size-3" />
                            View
                          </Button>
                          <Button size="sm" className="h-7 gap-1 px-2 text-xs bg-primary text-primary-foreground">
                            Invite
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <p className="mt-3 text-xs text-muted-foreground sm:text-sm">
            Showing {applications.length} applications. New items need review.
          </p>
        </div>
      </main>
    </div>
  )
}
