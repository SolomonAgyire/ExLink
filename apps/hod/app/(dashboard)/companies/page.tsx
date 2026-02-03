import { CompaniesTable } from "@/components/dashboard/companies-table"

export default function CompaniesPage() {
  return (
    <>
      <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-4">
        <div>
          <h1 className="text-base font-semibold text-foreground">
            Company List
          </h1>
          <p className="text-xs text-muted-foreground">
            Vetted partner companies in the closed ecosystem
          </p>
        </div>
      </header>

      <div className="flex-1 p-4 space-y-4">
        <CompaniesTable />
      </div>
    </>
  )
}
