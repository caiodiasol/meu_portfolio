"use client"

import { Suspense, useEffect, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { BookOpen, ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/i18n/language-provider"
import type { ProjectFilter, ProjectItem } from "@/lib/i18n/types"

const FILTERS: ProjectFilter[] = ["featured", "fullstack", "frontend", "backend"]
const PAGE_SIZE = 6

function isProjectFilter(value: string | null): value is ProjectFilter {
  return !!value && FILTERS.includes(value as ProjectFilter)
}

function filterProjects(projects: ProjectItem[], filter: ProjectFilter) {
  if (filter === "featured") return projects.filter((project) => project.featured)

  const filtered = projects.filter((project) => project.categories.includes(filter))
  if (filter === "fullstack" || filter === "backend") {
    return [...filtered].sort((a, b) => b.complexity - a.complexity)
  }
  return filtered
}

function ProjectCard({
  project,
  labels,
}: {
  project: ProjectItem
  labels: { code: string; viewProject: string; viewCase: string; featuredLabel: string }
}) {
  const router = useRouter()
  const caseHref = project.slug ? `/projetos/${project.slug}` : null
  const externalHref = project.live ?? project.github

  const openPrimaryLink = () => {
    if (caseHref) {
      router.push(caseHref)
      return
    }
    window.open(externalHref, "_blank", "noopener,noreferrer")
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.25 }}
      role="link"
      tabIndex={0}
      aria-label={project.title}
      onClick={openPrimaryLink}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          openPrimaryLink()
        }
      }}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border-2 border-border bg-card/80 backdrop-blur-sm hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      whileHover={{ y: -2 }}
    >
      <div className="relative h-40 sm:h-44 bg-muted/20">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {project.featured && (
          <span className="highlight-badge animate-featured-badge absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-semibold font-mono uppercase tracking-wider">
            <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_6px_1px_rgb(255_255_255/0.45)]" />
            </span>
            {labels.featuredLabel}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="space-y-1.5">
          <h3 className="text-base sm:text-lg font-semibold text-foreground leading-snug">{project.title}</h3>
          <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3 leading-relaxed">{project.description}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 bg-primary/10 text-primary text-[10px] sm:text-xs font-mono rounded-full border border-primary/20"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="px-2 py-0.5 text-[10px] sm:text-xs text-muted-foreground">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        <div className="relative z-10 mt-auto flex flex-wrap gap-2 pt-1">
          {caseHref && (
            <Button
              size="sm"
              className="highlight-cta animate-cta-soft-pulse h-8 text-[10px] sm:text-xs shadow-none hover:[animation-play-state:paused]"
              asChild
            >
              <Link
                href={caseHref}
                className="inline-flex items-center gap-1.5"
                onClick={(event) => event.stopPropagation()}
              >
                <BookOpen className="h-3 w-3 shrink-0" />
                {labels.viewCase}
              </Link>
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            className="h-8 text-[10px] sm:text-xs border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            asChild
          >
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5"
              onClick={(event) => event.stopPropagation()}
            >
              <Github className="h-3 w-3 shrink-0" />
              {labels.code}
            </a>
          </Button>
          {project.live && (
            <Button
              size="sm"
              variant={caseHref ? "outline" : "default"}
              className={`h-8 text-[10px] sm:text-xs ${
                caseHref
                  ? "border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                  : "highlight-cta animate-cta-soft-pulse shadow-none hover:[animation-play-state:paused]"
              }`}
              asChild
            >
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5"
                onClick={(event) => event.stopPropagation()}
              >
                <ExternalLink className="h-3 w-3 shrink-0" />
                {labels.viewProject}
              </a>
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  )
}

function ProjectsContent() {
  const { messages: m, locale } = useLanguage()
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()

  const activeFilter = isProjectFilter(searchParams.get("filter"))
    ? (searchParams.get("filter") as ProjectFilter)
    : "featured"

  const pageFromUrl = Math.max(1, Number.parseInt(searchParams.get("page") || "1", 10) || 1)

  const filteredProjects = useMemo(
    () => filterProjects(m.projectItems, activeFilter),
    [m.projectItems, activeFilter],
  )

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE))
  const currentPage = Math.min(pageFromUrl, totalPages)

  const updateQuery = (filter: ProjectFilter, page: number) => {
    const params = new URLSearchParams(searchParams.toString())

    if (filter === "featured") params.delete("filter")
    else params.set("filter", filter)

    if (page <= 1) params.delete("page")
    else params.set("page", String(page))

    const query = params.toString()
    router.replace(query ? `${pathname}?${query}#projects` : `${pathname}#projects`, { scroll: false })
  }

  const scrollToProjects = () => {
    requestAnimationFrame(() => {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" })
    })
  }

  useEffect(() => {
    if (pageFromUrl <= totalPages) return

    const params = new URLSearchParams(searchParams.toString())
    if (activeFilter === "featured") params.delete("filter")
    else params.set("filter", activeFilter)

    if (totalPages <= 1) params.delete("page")
    else params.set("page", String(totalPages))

    const query = params.toString()
    router.replace(query ? `${pathname}?${query}#projects` : `${pathname}#projects`, { scroll: false })
  }, [pageFromUrl, totalPages, activeFilter, pathname, router, searchParams])

  const paginatedProjects = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE
    return filteredProjects.slice(start, start + PAGE_SIZE)
  }, [filteredProjects, currentPage])

  const labels = {
    code: m.projects.code,
    viewProject: m.projects.viewProject,
    viewCase: m.projects.viewCase,
    featuredLabel: m.projects.featuredLabel,
  }

  const handleFilterChange = (filter: ProjectFilter) => {
    updateQuery(filter, 1)
    scrollToProjects()
  }

  const handlePageChange = (page: number) => {
    updateQuery(activeFilter, page)
    scrollToProjects()
  }

  return (
    <section id="projects" className="scroll-mt-24 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <motion.div
          className="max-w-6xl mx-auto"
          key={locale}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 text-center">
            {m.projects.title} <span className="text-gradient">{m.projects.titleHighlight}</span>
          </h2>

          <div className="mb-8 sm:mb-10 flex flex-wrap items-center justify-center gap-2" role="group" aria-label={m.projects.title}>
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => handleFilterChange(filter)}
                  aria-pressed={isActive}
                  className={`rounded-full border-2 px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "border-primary bg-primary/15 text-primary"
                      : "border-border bg-card/50 text-muted-foreground hover:border-primary/50 hover:text-primary"
                  }`}
                >
                  {m.projects.filters[filter]}
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="popLayout">
            {paginatedProjects.length > 0 ? (
              <motion.div layout className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {paginatedProjects.map((project) => (
                  <ProjectCard
                    key={`${locale}-${activeFilter}-${currentPage}-${project.title}`}
                    project={project}
                    labels={labels}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.p
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center text-sm text-muted-foreground py-12"
              >
                {m.projects.empty}
              </motion.p>
            )}
          </AnimatePresence>

          {filteredProjects.length > PAGE_SIZE && (
            <div className="mt-8 sm:mt-10 flex items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                aria-label={m.projects.pagination.prev}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary/40 bg-card/80 text-foreground shadow-sm backdrop-blur-sm transition-all hover:border-primary hover:bg-primary/15 hover:text-primary disabled:pointer-events-none disabled:opacity-35"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {Array.from({ length: totalPages }, (_, index) => {
                const page = index + 1
                const isActive = currentPage === page
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handlePageChange(page)}
                    aria-label={`${m.projects.pagination.page} ${page}`}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex h-10 min-w-10 items-center justify-center rounded-full border-2 px-3 text-sm font-semibold transition-all ${
                      isActive
                        ? "highlight-cta border-primary shadow-[0_0_16px_2px_rgb(167_139_250/0.35)]"
                        : "border-primary/40 bg-card/80 text-foreground shadow-sm backdrop-blur-sm hover:border-primary hover:bg-primary/15 hover:text-primary"
                    }`}
                  >
                    {page}
                  </button>
                )
              })}

              <button
                type="button"
                onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                aria-label={m.projects.pagination.next}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary/40 bg-card/80 text-foreground shadow-sm backdrop-blur-sm transition-all hover:border-primary hover:bg-primary/15 hover:text-primary disabled:pointer-events-none disabled:opacity-35"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

function ProjectsFallback() {
  return (
    <section id="projects" className="scroll-mt-24 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 h-10 w-64 mx-auto rounded-full bg-muted/40" />
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {FILTERS.map((filter) => (
              <div key={filter} className="h-9 w-24 rounded-full bg-muted/30" />
            ))}
          </div>
          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="h-80 rounded-xl border-2 border-border bg-card/50" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Projects() {
  return (
    <Suspense fallback={<ProjectsFallback />}>
      <ProjectsContent />
    </Suspense>
  )
}
