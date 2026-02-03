"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const companies = [
  { id: "1", name: "Gold Fields Ghana", sector: "Mining", status: "active", placements: 12 },
  { id: "2", name: "AngloGold Ashanti", sector: "Mining", status: "active", placements: 8 },
  { id: "3", name: "Newmont Ghana", sector: "Mining", status: "active", placements: 5 },
  { id: "4", name: "Ghana Gas Company", sector: "Oil & Gas", status: "paused", placements: 3 },
]

export function CompaniesTable() {
  return (
    <div className="rounded-lg border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">Company</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">Sector</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">Status</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">Placements (this term)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {companies.map((company) => (
            <TableRow key={company.id} className="text-sm">
              <TableCell className="font-medium py-2">{company.name}</TableCell>
              <TableCell className="text-muted-foreground py-2">{company.sector}</TableCell>
              <TableCell className="py-2">
                <Badge
                  variant="outline"
                  className={
                    company.status === "active"
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200 text-xs"
                      : "bg-muted text-muted-foreground border-0 text-xs"
                  }
                >
                  {company.status === "active" ? "Active" : "Paused"}
                </Badge>
              </TableCell>
              <TableCell className="py-2 text-muted-foreground">{company.placements}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
