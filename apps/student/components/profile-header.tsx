'use client';

import { Button } from "@/components/ui/button"

interface ProfileHeaderProps {
  hasChanges: boolean
  onSave: () => void
}

export function ProfileHeader({ hasChanges, onSave }: ProfileHeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-lg font-semibold tracking-tight text-foreground">
        My Profile
      </h1>
      <Button
        size="sm"
        onClick={onSave}
        disabled={!hasChanges}
        className="transition-opacity shrink-0"
      >
        Save Changes
      </Button>
    </header>
  )
}
