"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card p-3 sm:gap-3 sm:p-4">
      <div className="flex items-center gap-2">
        <label className="shrink-0 text-xs font-medium text-muted-foreground sm:text-sm">Uni:</label>
        <Select defaultValue="umat">
          <SelectTrigger className="w-full min-w-0 bg-background sm:w-36 md:w-40">
            <SelectValue placeholder="Select University" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Universities</SelectItem>
            <SelectItem value="umat">UMaT</SelectItem>
            <SelectItem value="knust">KNUST</SelectItem>
            <SelectItem value="ug">University of Ghana</SelectItem>
            <SelectItem value="ucc">UCC</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <label className="shrink-0 text-xs font-medium text-muted-foreground sm:text-sm">Dept:</label>
        <Select defaultValue="mining">
          <SelectTrigger className="w-full min-w-0 bg-background sm:w-36 md:w-40">
            <SelectValue placeholder="Select Department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            <SelectItem value="mining">Mining</SelectItem>
            <SelectItem value="geology">Geology</SelectItem>
            <SelectItem value="engineering">Engineering</SelectItem>
            <SelectItem value="environmental">Environmental</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <label className="shrink-0 text-xs font-medium text-muted-foreground sm:text-sm">GPA:</label>
        <Select defaultValue="3.0">
          <SelectTrigger className="w-20 bg-background sm:w-24">
            <SelectValue placeholder="GPA" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2.0">2.0</SelectItem>
            <SelectItem value="2.5">2.5</SelectItem>
            <SelectItem value="3.0">3.0</SelectItem>
            <SelectItem value="3.5">3.5</SelectItem>
            <SelectItem value="4.0">4.0</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
