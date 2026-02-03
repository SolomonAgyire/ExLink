"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Search, MoreHorizontal, Eye, FileText, CheckCircle, MessageCircle } from "lucide-react"
import { useStudents } from "@/hooks/use-students"
import type { Student } from "@/lib/types"

const LEVELS = ["All", "100", "200", "300", "400"] as const

function clearanceBadge(status: Student["clearanceStatus"]) {
  switch (status) {
    case "cleared":
      return <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 text-xs">Cleared</Badge>
    case "pending":
      return <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 text-xs">Pending</Badge>
    default:
      return <Badge variant="secondary" className="text-muted-foreground border-0 text-xs">Not requested</Badge>
  }
}

function placementBadge(status: Student["placementStatus"]) {
  switch (status) {
    case "placed":
      return <Badge variant="outline" className="bg-primary/10 text-primary border-0 text-xs">Placed</Badge>
    case "applied":
      return <Badge variant="secondary" className="text-xs">Applied</Badge>
    default:
      return <span className="text-xs text-muted-foreground">—</span>
  }
}

export function StudentsTable() {
  const { data: students, loading, error } = useStudents()
  const [search, setSearch] = useState("")
  const [levelFilter, setLevelFilter] = useState<string>("All")

  const filtered = students.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.indexNumber.includes(search) ||
      s.email.toLowerCase().includes(search.toLowerCase())
    const matchesLevel = levelFilter === "All" || s.level === levelFilter
    return matchesSearch && matchesLevel
  })

  if (loading) return <p className="text-sm text-muted-foreground py-6">Loading students…</p>
  if (error) return <p className="text-sm text-destructive py-6">Failed to load students.</p>

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative max-w-xs flex-1 min-w-[200px]">
          <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name, index, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 h-8 text-sm"
          />
        </div>
        <Select value={levelFilter} onValueChange={setLevelFilter}>
          <SelectTrigger className="w-[120px] h-8 text-sm">
            <SelectValue placeholder="Level" />
          </SelectTrigger>
          <SelectContent>
            {LEVELS.map((l) => (
              <SelectItem key={l} value={l}>
                {l === "All" ? "All levels" : `Level ${l}`}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="rounded-lg border border-border bg-card overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">Index</TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">Name</TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">Email</TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">Level</TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">GPA</TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">Clearance</TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">Updates</TableHead>
              <TableHead className="w-10 text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((student) => (
              <TableRow key={student.id} className="text-sm">
                <TableCell className="font-mono text-muted-foreground py-2">{student.indexNumber}</TableCell>
                <TableCell className="font-medium py-2">{student.name}</TableCell>
                <TableCell className="py-2">
                  <a
                    href={`mailto:${student.email}`}
                    className="text-primary hover:underline truncate max-w-[180px] inline-block"
                  >
                    {student.email}
                  </a>
                </TableCell>
                <TableCell className="py-2">{student.level}</TableCell>
                <TableCell className="py-2">{student.gpa}</TableCell>
                <TableCell className="py-2">{clearanceBadge(student.clearanceStatus)}</TableCell>
                <TableCell className="py-2">{placementBadge(student.placementStatus)}</TableCell>
                <TableCell className="py-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="size-8 text-muted-foreground">
                        <MoreHorizontal className="size-4" />
                        <span className="sr-only">Open menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem>
                        <Eye className="size-4" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <FileText className="size-4" />
                        View Documents
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <CheckCircle className="size-4" />
                        Approve Clearance
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <MessageCircle className="size-4" />
                        Request Information
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {filtered.length === 0 && (
        <p className="text-sm text-muted-foreground text-center py-6">No students match the filters.</p>
      )}
    </div>
  )
}
