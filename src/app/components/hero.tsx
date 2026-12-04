"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, ExternalLink } from "lucide-react"
import { WhatsAppIcon } from "@/components/icons/whatsapp"
import { useLanguage } from "@/lib/i18n/language-provider"
import { siteConfig } from "@/lib/site"

export function Hero() {
  const { messages: m } = useLanguage()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 xl:px-12 pt-24 sm:pt-20">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-stretch gap-8 sm:gap-12 lg:grid-cols-2 lg:grid-rows-[auto_auto_auto] lg:gap-x-16 lg:gap-y-8 xl:gap-x-20">
          <div className={`order-1 lg:col-start-1 lg:row-start-1 ${mounted ? "animate-fade-in-up" : "opacity-0"}`}>
            <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 sm:gap-6 text-center sm:text-left">
              <button
                type="button"
                onClick={() => scrollToSection("about")}
                aria-label={m.hero.goToAbout}
                className="profile-avatar-btn group size-24 shrink-0 rounded-full bg-card p-0 shadow-[0_0_0_3px_oklch(0.65_0.2_285),0_0_28px_4px_oklch(0.62_0.2_285/0.4)] transition-[scale,box-shadow] duration-300 hover:shadow-[0_0_0_3px_oklch(0.74_0.16_285),0_0_36px_8px_oklch(0.62_0.2_285/0.55)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary sm:size-28 lg:size-32"
              >
                <span className="block size-full overflow-hidden rounded-full">
                  <Image
                    src="/perfil.jpg"
                    alt={m.hero.profileAlt}
                    width={128}
                    height={128}
                    priority
                    className="size-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
              </button>
              <div className="flex flex-col items-center sm:items-start">
                <button
                  type="button"
                  onClick={() => scrollToSection("about")}
                  aria-label={m.hero.goToAbout}
                  className="block text-center sm:text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
                >
                  <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-balance">Caio Dias</h1>
                </button>
                <div className="flex w-fit flex-col items-center">
                  <h2 className="text-lg sm:text-xl lg:text-2xl text-primary font-medium">{m.hero.role}</h2>
                  <div className="mt-3 flex justify-center">
                    <span className="highlight-badge animate-featured-badge inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs sm:text-sm font-semibold">
                      <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden>
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70 opacity-60" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_6px_1px_rgb(255_255_255/0.45)]" />
                      </span>
                      {m.hero.availability}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

            <motion.p
              className="order-2 mx-auto flex h-full w-full max-w-2xl items-center rounded-xl border-2 border-border bg-card/80 p-5 text-center text-sm leading-relaxed text-pretty text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/20 sm:mx-0 sm:p-6 sm:text-left sm:text-base lg:col-start-1 lg:row-start-2 lg:max-w-none lg:p-8 lg:text-lg xl:text-xl"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {m.hero.bio}
            </motion.p>

            <div className="order-3 flex w-full flex-col items-center gap-8 lg:col-start-1 lg:row-start-3">
            <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
              <Button
                onClick={() => scrollToSection("projects")}
                className="w-full sm:w-auto justify-center bg-primary text-primary-foreground hover:bg-accent"
              >
                {m.hero.viewProjects}
                <ExternalLink className="h-4 w-4 shrink-0" />
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollToSection("contact")}
                className="w-full sm:w-auto border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                {m.hero.contact}
              </Button>
              <Button
                variant="outline"
                asChild
                className="w-full sm:w-auto border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={m.hero.whatsappAria}
                  className="inline-flex items-center justify-center gap-1.5"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  {m.hero.whatsapp}
                </a>
              </Button>
            </div>

            <div className="flex justify-center gap-8">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={m.hero.githubAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-all duration-300 hover:scale-110 hover:text-primary"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={m.hero.linkedinAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-all duration-300 hover:scale-110 hover:text-primary"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label={m.hero.emailAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-all duration-300 hover:scale-110 hover:text-primary"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
            </div>

          <div className={`${mounted ? "animate-fade-in-up" : "opacity-0"} order-4 mt-0 w-full lg:col-start-2 lg:row-start-2 lg:h-full lg:delay-200`}>
            <motion.div
              className="flex h-full flex-col justify-center bg-card/80 backdrop-blur-sm border-2 border-border rounded-xl p-3 sm:p-6 font-mono text-[10px] sm:text-xs md:text-sm overflow-x-auto hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-primary"></div>
                <span className="ml-2 sm:ml-4 text-muted-foreground text-xs sm:text-sm">portfolio.tsx</span>
              </div>
              <div className="space-y-2 w-full overflow-hidden">
                <div>
                  <span className="text-blue-400">const</span> <span className="text-yellow-400">developer</span> ={" "}
                  {`{`}
                </div>
                <div className="ml-4">
                  <span className="text-green-400">name</span>: <span className="text-orange-400">&apos;Caio Dias&apos;</span>,
                </div>
                <div className="ml-4">
                  <span className="text-green-400">role</span>:{" "}
                  <span className="text-orange-400">&apos;Full Stack Developer&apos;</span>,
                </div>
                <div className="ml-4">
                  <span className="text-green-400">skills</span>: [
                </div>
                <div className="ml-8">
                  <span className="text-orange-400">&apos;TypeScript&apos;</span>, <span className="text-orange-400">&apos;React&apos;</span>,{" "}
                  <span className="text-orange-400">&apos;Next.js&apos;</span>,
                </div>
                <div className="ml-8">
                  <span className="text-orange-400">&apos;Node.js&apos;</span>, <span className="text-orange-400">&apos;Fastify&apos;</span>,{" "}
                  <span className="text-orange-400">&apos;Prisma&apos;</span>,
                </div>
                <div className="ml-8">
                  <span className="text-orange-400">&apos;PostgreSQL&apos;</span>, <span className="text-orange-400">&apos;Docker&apos;</span>,{" "}
                  <span className="text-orange-400">&apos;Python&apos;</span>
                </div>
                <div className="ml-4">],</div>
                <div className="ml-4 flex flex-col xl:flex-row xl:items-start gap-1 xl:gap-2">
                  <div className="shrink-0">
                    <span className="text-green-400">passion</span>:
                  </div>
                  <span className="text-orange-400 break-words whitespace-pre-wrap">
                    &apos;{m.hero.codePassion}&apos;
                  </span>
                </div>
                <div>{`}`}</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
