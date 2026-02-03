"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import {
  LayoutDashboard,
  ClipboardCheck,
  Users,
  Building2,
  Settings,
} from "lucide-react"

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Clearance Requests", icon: ClipboardCheck, href: "/clearance", badge: 15 },
  { label: "Student Database", icon: Users, href: "/students" },
  { label: "Company List", icon: Building2, href: "/companies" },
  { label: "Settings", icon: Settings, href: "/settings" },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex h-screen w-56 flex-col border-r border-border bg-card">
      <div className="flex h-14 items-center gap-3 border-b border-border px-4">
        <div className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-primary">
          <Image src="/favicon.png" alt="ExLink" fill className="object-contain p-0.5" sizes="32px" />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-semibold text-foreground">ExLink</span>
          <span className="text-xs text-muted-foreground">Admin Portal</span>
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
              {item.badge != null && (
                <Badge className="bg-primary/10 text-primary border-0 text-xs px-1.5">
                  {item.badge}
                </Badge>
              )}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-border p-3">
        <div className="flex items-center gap-2.5">
          <div className="flex size-7 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground">
            AD
          </div>
          <div className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium text-foreground">Admin User</span>
            <span className="block truncate text-xs text-muted-foreground">admin@university.edu</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
