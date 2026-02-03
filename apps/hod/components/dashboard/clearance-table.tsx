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
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Eye, CheckCircle, XCircle, FileText } from "lucide-react"

type Student = {
  id: string
  name: string
  avatar?: string
  indexNumber: string
  level: string
  gpa: number
  status: "pending" | "approved"
}

const students: Student[] = [
  {
    id: "1",
    name: "Kwame Asante",
    indexNumber: "557878",
    level: "L300",
    gpa: 3.45,
    status: "pending",
  },
  {
    id: "2",
    name: "Ama Mensah",
    indexNumber: "558901",
    level: "L300",
    gpa: 3.82,
    status: "approved",
  },
  {
    id: "3",
    name: "Kofi Owusu",
    indexNumber: "556234",
    level: "L400",
    gpa: 2.34,
    status: "pending",
  },
  {
    id: "4",
    name: "Abena Boateng",
    indexNumber: "557123",
    level: "L300",
    gpa: 3.12,
    status: "pending",
  },
  {
    id: "5",
    name: "Yaw Adjei",
    indexNumber: "555678",
    level: "L400",
    gpa: 2.89,
    status: "approved",
  },
  {
    id: "6",
    name: "Akosua Darko",
    indexNumber: "558456",
    level: "L300",
    gpa: 3.67,
    status: "pending",
  },
  {
    id: "7",
    name: "Nana Agyeman",
    indexNumber: "556789",
    level: "L300",
    gpa: 2.45,
    status: "pending",
  },
  {
    id: "8",
    name: "Efua Osei",
    indexNumber: "557234",
    level: "L400",
    gpa: 3.91,
    status: "approved",
  },
]

function getGpaColor(gpa: number) {
  if (gpa >= 3.0) return "bg-emerald-50 text-emerald-700 border-emerald-200"
  if (gpa >= 2.5) return "bg-amber-50 text-amber-700 border-amber-200"
  return "bg-red-50 text-red-700 border-red-200"
}

function getStatusStyle(status: "pending" | "approved") {
  if (status === "approved") {
    return "bg-emerald-50 text-emerald-700 border-emerald-200"
  }
  return "bg-amber-50 text-amber-700 border-amber-200"
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
}

export function ClearanceTable() {
  const [selectedRows, setSelectedRows] = useState<string[]>([])

  const toggleRow = (id: string) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    )
  }

  const toggleAll = () => {
    if (selectedRows.length === students.length) {
      setSelectedRows([])
    } else {
      setSelectedRows(students.map((s) => s.id))
    }
  }

  return (
    <div className="rounded-lg border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-10 py-2.5">
              <Checkbox
                checked={selectedRows.length === students.length && students.length > 0}
                onCheckedChange={toggleAll}
                aria-label="Select all"
              />
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">Student Name</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">Index</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">Level</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">GPA</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">Requested</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">Status</TableHead>
            <TableHead className="w-10 text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2.5">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {students.map((student) => (
            <TableRow
              key={student.id}
              data-state={selectedRows.includes(student.id) ? "selected" : undefined}
            >
              <TableCell className="py-2">
                <Checkbox
                  checked={selectedRows.includes(student.id)}
                  onCheckedChange={() => toggleRow(student.id)}
                  aria-label={`Select ${student.name}`}
                />
              </TableCell>
              <TableCell className="py-2">
                <div className="flex items-center gap-2">
                  <Avatar className="size-7">
                    <AvatarImage src={student.avatar || "/placeholder.svg"} alt={student.name} />
                    <AvatarFallback className="bg-muted text-xs font-medium text-muted-foreground">
                      {getInitials(student.name)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium text-foreground text-sm">{student.name}</span>
                </div>
              </TableCell>
              <TableCell className="font-mono text-sm text-muted-foreground py-2">
                {student.indexNumber}
              </TableCell>
              <TableCell className="py-2">
                <Badge variant="secondary" className="bg-muted text-muted-foreground border-0 font-medium text-xs">
                  {student.level}
                </Badge>
              </TableCell>
              <TableCell className="py-2">
                <Badge variant="outline" className={getGpaColor(student.gpa) + " text-xs"}>
                  {student.gpa.toFixed(2)}
                </Badge>
              </TableCell>
              <TableCell className="text-xs text-muted-foreground py-2">
                2 days ago
              </TableCell>
              <TableCell className="py-2">
                <Badge variant="outline" className={getStatusStyle(student.status) + " text-xs"}>
                  {student.status === "pending" ? "Pending" : "Approved"}
                </Badge>
              </TableCell>
              <TableCell className="py-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm" className="text-muted-foreground">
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
                      Approve Request
                    </DropdownMenuItem>
                    <DropdownMenuItem variant="destructive">
                      <XCircle className="size-4" />
                      Reject Request
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
