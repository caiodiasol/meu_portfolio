"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ThemeToggle } from "./theme-toggle"
import { LanguageToggle } from "./language-toggle"
import { Download, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/lib/i18n/language-provider"

const CV_FILES = {
  pt: { href: "/Caio_CV_PT.pdf", filename: "Caio_CV_PT.pdf" },
  en: { href: "/Caio_CV_EN.pdf", filename: "Caio_CV_EN.pdf" },
} as const

const MOBILE_MENU_ID = "mobile-navigation"

function downloadCv(href: string, filename: string) {
  const link = document.createElement("a")
  link.href = href
  link.download = filename
  link.click()
}

function ResumeDownloadButton({
  className,
  fullWidth = false,
  onAfterSelect,
}: {
  className?: string
  fullWidth?: boolean
  onAfterSelect?: () => void
}) {
  const { messages: m } = useLanguage()

  const handleDownload = (href: string, filename: string) => {
    downloadCv(href, filename)
    onAfterSelect?.()
  }

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-haspopup="menu"
          className={cn(
            "border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent",
            fullWidth && "w-full",
            className,
          )}
        >
          <Download className="h-4 w-4 shrink-0" />
          {m.header.resume}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={6}
        className="z-[70] min-w-0 w-[var(--radix-dropdown-menu-trigger-width)] border-primary/30 bg-popover p-1"
      >
        <DropdownMenuItem
          className="cursor-pointer justify-center"
          onClick={() => handleDownload(CV_FILES.pt.href, CV_FILES.pt.filename)}
        >
          {m.header.resumePt}
        </DropdownMenuItem>
        <DropdownMenuItem
          className="cursor-pointer justify-center"
          onClick={() => handleDownload(CV_FILES.en.href, CV_FILES.en.filename)}
        >
          {m.header.resumeEn}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function Header() {
  const { messages: m } = useLanguage()
  const pathname = usePathname()
  const router = useRouter()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("about")
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const mobilePanelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (pathname !== "/") return

    const sectionIds = ["about", "education", "experience", "projects", "skills-section"]
    const markerOffset = 140

    const updateActiveSection = () => {
      let current = sectionIds[0]

      for (const id of sectionIds) {
        const section = document.getElementById(id)
        if (!section) continue
        if (section.getBoundingClientRect().top <= markerOffset) current = id
      }

      setActiveSection(current)
    }

    updateActiveSection()
    window.addEventListener("scroll", updateActiveSection, { passive: true })
    window.addEventListener("resize", updateActiveSection)
    return () => {
      window.removeEventListener("scroll", updateActiveSection)
      window.removeEventListener("resize", updateActiveSection)
    }
  }, [pathname])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden"
      const firstFocusable = mobilePanelRef.current?.querySelector<HTMLElement>(
        "button, a, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
      )
      firstFocusable?.focus()
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isMobileMenuOpen])

  useEffect(() => {
    if (!isMobileMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isMobileMenuOpen])

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
    menuButtonRef.current?.focus()
  }

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false)

    if (pathname !== "/") {
      router.push(`/#${sectionId}`)
      return
    }

    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  const navItems = [
    { id: "about", label: m.header.nav.about },
    { id: "education", label: m.header.nav.education },
    { id: "experience", label: m.header.nav.experience },
    { id: "projects", label: m.header.nav.projects },
    { id: "skills-section", label: m.header.nav.skills },
  ]

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      >
        {m.header.skipToContent}
      </a>

      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border" : "bg-transparent"
        }`}
      >
        <nav className="container mx-auto px-4 sm:px-6 py-4" aria-label="Primary">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <Link href="/" className="text-lg sm:text-xl font-bold text-gradient whitespace-nowrap">
                {"<Dev />"}
              </Link>
              <LanguageToggle />
              <ThemeToggle />
            </div>

            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = pathname === "/" && activeSection === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    data-active={isActive || undefined}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "nav-link rounded-full px-3 py-1.5 text-base text-muted-foreground transition-[color,background-color,scale] duration-300 hover:scale-105 hover:bg-primary/10 hover:text-primary",
                      isActive && "bg-primary/10 text-primary",
                    )}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>

            <div className="hidden lg:flex items-center gap-2">
              <ResumeDownloadButton />
              <Button
                onClick={() => scrollToSection("projects")}
                variant="outline"
                size="sm"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                {m.header.viewProjects}
              </Button>
              <Button
                onClick={() => scrollToSection("contact")}
                size="sm"
                className="bg-primary text-primary-foreground hover:bg-accent"
              >
                {m.header.contact}
              </Button>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="lg:hidden inline-flex size-9 items-center justify-center rounded-full text-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              aria-label={isMobileMenuOpen ? m.header.closeMenu : m.header.openMenu}
              aria-expanded={isMobileMenuOpen}
              aria-controls={MOBILE_MENU_ID}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>

        {isMobileMenuOpen && (
          <>
            <div
              className="lg:hidden fixed inset-0 bg-background/80 backdrop-blur-sm z-40 animate-in fade-in duration-200"
              onClick={closeMobileMenu}
              aria-hidden
            />
            <div
              id={MOBILE_MENU_ID}
              ref={mobilePanelRef}
              role="dialog"
              aria-modal="true"
              aria-label={m.header.openMenu}
              className="lg:hidden fixed top-[68px] left-0 right-0 bg-background/95 backdrop-blur-md border-b border-border shadow-lg z-50 animate-in slide-in-from-top-4 duration-300 max-h-[calc(100vh-68px)] overflow-y-auto"
            >
              <div className="px-6 py-6 space-y-4 max-w-md mx-auto">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={closeMobileMenu}
                    className="inline-flex size-9 items-center justify-center rounded-full hover:bg-primary/10"
                    aria-label={m.header.closeMenu}
                  >
                    <X className="h-5 w-5 text-foreground" />
                  </button>
                </div>

                <div className="flex flex-col gap-1">
                  {navItems.map((item) => {
                    const isActive = pathname === "/" && activeSection === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        data-active={isActive || undefined}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "rounded-full px-4 py-2.5 text-left text-base text-muted-foreground transition-[color,background-color,scale] duration-300 hover:scale-105 hover:bg-primary/10 hover:text-primary",
                          isActive && "bg-primary/10 text-primary",
                        )}
                      >
                        {item.label}
                      </button>
                    )
                  })}
                </div>

                <div className="flex flex-col space-y-2 pt-4 border-t border-border">
                  <ResumeDownloadButton fullWidth onAfterSelect={closeMobileMenu} />
                  <Button
                    onClick={() => scrollToSection("projects")}
                    variant="outline"
                    size="sm"
                    className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                  >
                    {m.header.viewProjects}
                  </Button>
                  <Button
                    onClick={() => scrollToSection("contact")}
                    size="sm"
                    className="w-full bg-primary text-primary-foreground hover:bg-accent"
                  >
                    {m.header.contact}
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </header>
    </>
  )
}
