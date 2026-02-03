"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Briefcase, Inbox, Calendar, History, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

const navItems = [
  {
    label: "Job Postings",
    href: "/",
    icon: Briefcase,
  },
  {
    label: "Incoming Applications",
    href: "/applications",
    icon: Inbox,
    badge: 5,
  },
  {
    label: "Interviews",
    href: "/interviews",
    icon: Calendar,
  },
  {
    label: "Hired History",
    href: "/history",
    icon: History,
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 bg-sidebar md:flex">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-6">
          <div className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-primary">
            <Image src="/favicon.png" alt="ExLink" fill className="object-contain p-0.5" sizes="32px" />
          </div>
          <span className="text-lg font-semibold text-sidebar-foreground">ExLink</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="size-5" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <Badge className="bg-primary text-primary-foreground text-xs px-2 py-0.5">
                    {item.badge} New
                  </Badge>
                )}
                {isActive && <ChevronRight className="size-4" />}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-full bg-sidebar-accent text-sm font-medium text-sidebar-foreground">
              HR
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">HR Admin</p>
              <p className="text-xs text-sidebar-foreground/60 truncate">admin@goldfields.com</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
