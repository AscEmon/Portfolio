"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { links, profile } from "@/lib/content"

const NAV = [
  ["focus", "Focus"],
  ["work", "Work"],
  ["leadership", "Leadership"],
  ["experience", "Experience"],
  ["research", "Research"],
  ["skills", "Skills"],
  ["contact", "Contact"],
] as const

export function Header() {
  const [active, setActive] = useState<string>("")

  useEffect(() => {
    const targets = NAV.map(([id]) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src={links.photo}
            alt=""
            width={32}
            height={32}
            unoptimized
            className="h-8 w-8 rounded-full object-cover"
          />
          <span className="text-lg font-semibold text-primary">
            <span className="sm:hidden">Abu Sayed</span>
            <span className="hidden sm:inline">{profile.name}</span>
          </span>
        </a>

        <div className="flex items-center gap-4">
          <nav aria-label="Sections" className="hidden items-center gap-5 lg:flex">
            {NAV.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`border-b-2 py-1 text-sm font-medium transition-colors hover:text-primary ${
                  active === id ? "border-primary text-primary" : "border-transparent"
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
          <Button size="sm" asChild>
            <a href={links.resume} download="Abu_Sayed_Chowdhury_Resume.pdf">
              <Download className="mr-2 h-4 w-4" />
              Resume
            </a>
          </Button>
        </div>
      </div>
    </header>
  )
}
