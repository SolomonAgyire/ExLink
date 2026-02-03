"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Upload } from "lucide-react"

export function SettingsForm() {
  return (
    <div className="space-y-6 max-w-xl">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold">Department &amp; HOD</CardTitle>
          <CardDescription className="text-xs">
            Your department and contact details (read-only for demo).
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid gap-2">
            <Label className="text-xs">Department</Label>
            <Input value="Department of Mining Engineering" readOnly className="h-8 text-sm bg-muted/50" />
          </div>
          <div className="grid gap-2">
            <Label className="text-xs">HOD Name</Label>
            <Input value="Admin User" readOnly className="h-8 text-sm bg-muted/50" />
          </div>
          <div className="grid gap-2">
            <Label className="text-xs">University Email</Label>
            <Input value="admin@university.edu" readOnly className="h-8 text-sm bg-muted/50" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold">Whitelist import (CSV)</CardTitle>
          <CardDescription className="text-xs">
            Upload semester grades: Index, Email, GPA, Level. This is the source of truth for student eligibility.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="rounded-md border border-dashed border-border bg-muted/30 p-4 text-center">
            <p className="text-xs text-muted-foreground mb-2">
              Expected columns: <code className="bg-muted px-1 rounded">index_number</code>, <code className="bg-muted px-1 rounded">email</code>, <code className="bg-muted px-1 rounded">gpa</code>, <code className="bg-muted px-1 rounded">level</code>
            </p>
            <p className="text-xs text-muted-foreground mb-3">Last imported: —</p>
            <Button variant="outline" size="sm" className="gap-1.5">
              <Upload className="size-3.5" />
              Choose CSV file
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
