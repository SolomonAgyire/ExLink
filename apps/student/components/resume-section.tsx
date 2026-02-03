"use client"

import React from "react"

import { useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, FileText, Eye } from "lucide-react"

interface ResumeSectionProps {
  onUpload: () => void
}

export function ResumeSection({ onUpload }: ResumeSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onUpload()
    }
  }

  return (
    <Card className="border border-border bg-card shadow-sm rounded-lg gap-0 py-0">
      <CardHeader className="pb-1.5 px-3 pt-3 sm:px-3.5 sm:pt-3.5">
        <CardTitle className="text-sm font-semibold tracking-tight text-foreground sm:text-base lg:text-lg">
          Professional Resume
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2.5 px-3 pb-3 sm:space-y-3 sm:px-3.5 sm:pb-3.5">
        <button
          type="button"
          onClick={handleUploadClick}
          className="w-full rounded-lg border border-dashed border-border bg-muted/30 p-3 text-center focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 sm:p-3.5"
        >
          <Upload className="mx-auto h-5 w-5 text-muted-foreground sm:h-6 sm:w-6" />
          <p className="mt-1 text-sm font-medium text-foreground sm:text-base">Tap to upload PDF</p>
          <p className="mt-0.5 text-xs text-muted-foreground">PDF up to 10MB</p>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={handleFileChange}
          aria-label="Upload resume PDF"
        />

        <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 p-2.5 sm:p-3">
          <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted/50 text-muted-foreground sm:h-9 sm:w-9">
              <FileText className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground sm:text-base">Solomon_CV_2026.pdf</p>
              <p className="text-xs text-muted-foreground">Uploaded Jan 15, 2026</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="shrink-0 gap-1 font-medium border-border text-xs sm:text-sm">
            <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            View
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
