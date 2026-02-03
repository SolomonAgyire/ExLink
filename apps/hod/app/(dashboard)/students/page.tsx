import { StudentsTable } from "@/components/dashboard/students-table"

export default function StudentsPage() {
  return (
    <>
      <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-4">
        <div>
          <h1 className="text-base font-semibold text-foreground">
            Student Database
          </h1>
          <p className="text-xs text-muted-foreground">
            Source of truth from CSV import; clearance and placement status
          </p>
        </div>
      </header>

      <div className="flex-1 p-4 space-y-4">
        <StudentsTable />
      </div>
    </>
  )
}
