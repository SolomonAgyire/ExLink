"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { ShieldCheck, LayoutDashboard, Briefcase, Building2, CalendarCheck, FileText } from "lucide-react"

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Opportunities", icon: Briefcase, href: "/opportunities" },
  { label: "Companies", icon: Building2, href: "/companies" },
  { label: "Interviews", icon: CalendarCheck, href: "/interviews" },
  { label: "Resume Review", icon: FileText, href: "/resume-review" },
]

export function PortalSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden md:flex h-screen w-56 flex-col border-r border-border bg-card">
      <div className="flex h-14 items-center gap-3 border-b border-border px-4">
        <div className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-primary">
          <Image src="/favicon.png" alt="ExLink" fill className="object-contain p-0.5" sizes="32px" />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-semibold text-foreground">ExLink</span>
          <span className="text-xs text-muted-foreground">Student Portal</span>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 px-3 py-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="size-4 shrink-0" />
              <span className="flex-1 truncate">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-border p-3">
        <div className="flex items-center gap-2 rounded-full bg-success/10 px-2.5 py-1.5">
          <ShieldCheck className="size-3.5 text-success shrink-0" />
          <span className="text-xs font-medium text-success">Verified Student</span>
        </div>
        <span className="mt-1 block text-xs text-muted-foreground">
          Clearance: Active (Expires Aug 2026)
        </span>
      </div>
    </aside>
  )
}
