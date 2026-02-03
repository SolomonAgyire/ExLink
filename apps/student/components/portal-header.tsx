"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, LayoutDashboard, Briefcase, Building2, CalendarCheck, FileText } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Opportunities", icon: Briefcase, href: "/opportunities" },
  { label: "Companies", icon: Building2, href: "/companies" },
  { label: "Interviews", icon: CalendarCheck, href: "/interviews" },
  { label: "Resume Review", icon: FileText, href: "/resume-review" },
]

export function PortalHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const pageTitle =
    pathname === "/profile"
      ? "My Profile"
      : pathname === "/opportunities"
        ? "Opportunities"
        : pathname === "/companies"
          ? "Companies"
          : pathname === "/interviews"
            ? "Interviews"
            : pathname === "/resume-review"
              ? "Resume Review"
              : "Dashboard"
  const pageSubtitle =
    pathname === "/profile"
      ? "Manage your profile and resume"
      : pathname === "/opportunities"
        ? "Browse and apply to openings"
        : pathname === "/companies"
          ? "Partner companies and locations"
          : pathname === "/interviews"
            ? "Upcoming and past interviews"
            : pathname === "/resume-review"
              ? "Get feedback on your resume"
              : "Track applications and find opportunities"

  return (
    <>
      <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-4">
        <div className="flex items-center gap-2">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden size-9 shrink-0"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-56 p-0 flex flex-col">
              <SheetHeader className="p-4 pb-3 border-b border-border flex flex-row items-center gap-3">
                <div className="relative size-8 shrink-0 overflow-hidden rounded-lg bg-primary">
                  <Image src="/favicon.png" alt="ExLink" fill className="object-contain p-0.5" sizes="32px" />
                </div>
                <SheetTitle className="text-sm font-semibold">ExLink Portal</SheetTitle>
              </SheetHeader>
              <nav className="flex-1 space-y-0.5 p-3">
                {navItems.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <item.icon className="size-4 shrink-0" />
                      {item.label}
                    </Link>
                  )
                })}
              </nav>
            </SheetContent>
          </Sheet>
          <div className="flex items-center gap-2 min-w-0">
            <div className="relative hidden size-7 shrink-0 overflow-hidden rounded-md bg-primary sm:flex sm:size-8 sm:rounded-lg">
              <Image src="/favicon.png" alt="" fill className="object-contain p-0.5" sizes="32px" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base font-semibold text-foreground truncate">{pageTitle}</h1>
              <p className="text-xs text-muted-foreground truncate">{pageSubtitle}</p>
            </div>
          </div>
        </div>
        <Link
          href="/profile"
          className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 shrink-0"
          aria-label="Go to profile"
        >
          <span className="text-sm font-bold">SA</span>
        </Link>
      </header>
    </>
  )
}
