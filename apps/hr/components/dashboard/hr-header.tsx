"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, Briefcase, Inbox, Calendar, History } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"

const navItems = [
  { label: "Job Postings", href: "/", icon: Briefcase },
  { label: "Incoming Applications", href: "/applications", icon: Inbox, badge: 5 },
  { label: "Interviews", href: "/interviews", icon: Calendar },
  { label: "Hired History", href: "/history", icon: History },
]

interface HRHeaderProps {
  title: string
  subtitle?: string
  action?: React.ReactNode
}

export function HRHeader({ title, subtitle, action }: HRHeaderProps) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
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
            <SheetContent side="left" className="w-64 p-0 flex flex-col">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <div className="flex h-14 items-center gap-3 border-b border-border px-4">
                <div className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-primary">
                  <Image src="/favicon.png" alt="ExLink" fill className="object-contain p-0.5" sizes="32px" />
                </div>
                <span className="font-semibold text-foreground">ExLink</span>
              </div>
              <nav className="flex-1 space-y-1 p-4">
                {navItems.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="size-5 shrink-0" />
                        <span>{item.label}</span>
                      </div>
                      {item.badge != null && (
                        <Badge className="bg-primary text-primary-foreground text-xs">
                          {item.badge} New
                        </Badge>
                      )}
                    </Link>
                  )
                })}
              </nav>
              <div className="border-t border-border p-4">
                <p className="text-sm font-medium text-foreground">HR Admin</p>
                <p className="text-xs text-muted-foreground truncate">admin@goldfields.com</p>
              </div>
            </SheetContent>
          </Sheet>
          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold text-foreground sm:text-xl lg:text-2xl">
              {title}
            </h1>
            {subtitle && (
              <p className="truncate text-xs text-muted-foreground sm:text-sm">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        {action != null && (
          <div className="w-full shrink-0 sm:w-auto">
            {action}
          </div>
        )}
      </header>
    </>
  )
}
