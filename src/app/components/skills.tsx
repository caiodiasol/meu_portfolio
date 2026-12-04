"use client"

import { motion, Variants } from "framer-motion"
import {
  Award,
  Boxes,
  BookOpen,
  Box,
  Clock,
  Code,
  Code2,
  Database,
  Glasses,
  Globe,
  Handshake,
  Kanban,
  MessageCircle,
  MonitorSmartphone,
  Puzzle,
  Repeat,
  Server,
  Shuffle,
  Smartphone,
  Sparkles,
  Users,
  Webhook,
  Workflow,
  Wrench,
  Zap,
  BarChart3,
  RefreshCw,
  type LucideIcon,
} from "lucide-react"
import type { IconType } from "react-icons"
import {
  SiDbeaver,
  SiDjango,
  SiDocker,
  SiFigma,
  SiFirebase,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiNextdotjs,
  SiNodedotjs,
  SiNotion,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si"
import { VscVscode } from "react-icons/vsc"
import { useLanguage } from "@/lib/i18n/language-provider"

type SkillIcon = IconType | LucideIcon

type CardStyle = {
  icon: SkillIcon
  color: string
  borderColor: string
  borderHover: string
  iconBg: string
  accentLine: string
  glow: string
  hoverShadow: string
  chipHover: string
  chipIcon: string
}

const categoryStyles: CardStyle[] = [
  {
    icon: Globe,
    color: "text-blue-400",
    borderColor: "border-blue-500/30 dark:border-blue-400/20",
    borderHover: "hover:border-blue-400/60",
    iconBg: "bg-blue-500/15 ring-1 ring-inset ring-blue-400/25",
    accentLine: "via-blue-400/70",
    glow: "bg-blue-500/25",
    hoverShadow: "hover:shadow-blue-500/15",
    chipHover: "hover:border-blue-400/40 hover:bg-blue-500/10",
    chipIcon: "border-blue-400/20 bg-blue-500/10 text-blue-400",
  },
  {
    icon: Server,
    color: "text-green-400",
    borderColor: "border-green-500/30 dark:border-green-400/20",
    borderHover: "hover:border-green-400/60",
    iconBg: "bg-green-500/15 ring-1 ring-inset ring-green-400/25",
    accentLine: "via-green-400/70",
    glow: "bg-green-500/25",
    hoverShadow: "hover:shadow-green-500/15",
    chipHover: "hover:border-green-400/40 hover:bg-green-500/10",
    chipIcon: "border-green-400/20 bg-green-500/10 text-green-400",
  },
  {
    icon: Wrench,
    color: "text-purple-400",
    borderColor: "border-purple-500/30 dark:border-purple-400/20",
    borderHover: "hover:border-purple-400/60",
    iconBg: "bg-purple-500/15 ring-1 ring-inset ring-purple-400/25",
    accentLine: "via-purple-400/70",
    glow: "bg-purple-500/25",
    hoverShadow: "hover:shadow-purple-500/15",
    chipHover: "hover:border-purple-400/40 hover:bg-purple-500/10",
    chipIcon: "border-purple-400/20 bg-purple-500/10 text-purple-400",
  },
]

const complementaryStyles: CardStyle[] = [
  {
    icon: Users,
    color: "text-orange-400",
    borderColor: "border-orange-500/30 dark:border-orange-400/20",
    borderHover: "hover:border-orange-400/60",
    iconBg: "bg-orange-500/15 ring-1 ring-inset ring-orange-400/25",
    accentLine: "via-orange-400/70",
    glow: "bg-orange-500/25",
    hoverShadow: "hover:shadow-orange-500/15",
    chipHover: "hover:border-orange-400/40 hover:bg-orange-500/10",
    chipIcon: "border-orange-400/20 bg-orange-500/10 text-orange-400",
  },
  {
    icon: Award,
    color: "text-cyan-400",
    borderColor: "border-cyan-500/30 dark:border-cyan-400/20",
    borderHover: "hover:border-cyan-400/60",
    iconBg: "bg-cyan-500/15 ring-1 ring-inset ring-cyan-400/25",
    accentLine: "via-cyan-400/70",
    glow: "bg-cyan-500/25",
    hoverShadow: "hover:shadow-cyan-500/15",
    chipHover: "hover:border-cyan-400/40 hover:bg-cyan-500/10",
    chipIcon: "border-cyan-400/20 bg-cyan-500/10 text-cyan-400",
  },
  {
    icon: BookOpen,
    color: "text-pink-400",
    borderColor: "border-pink-500/30 dark:border-pink-400/20",
    borderHover: "hover:border-pink-400/60",
    iconBg: "bg-pink-500/15 ring-1 ring-inset ring-pink-400/25",
    accentLine: "via-pink-400/70",
    glow: "bg-pink-500/25",
    hoverShadow: "hover:shadow-pink-500/15",
    chipHover: "hover:border-pink-400/40 hover:bg-pink-500/10",
    chipIcon: "border-pink-400/20 bg-pink-500/10 text-pink-400",
  },
]

// Os ícones seguem a mesma ordem das listas em PT e EN, então funcionam nos dois idiomas.
const categoryIcons: SkillIcon[][] = [
  [SiReact, SiNextdotjs, SiTypescript, SiHtml5, SiTailwindcss, SiJavascript, MonitorSmartphone, Boxes],
  [SiNodedotjs, SiPython, SiFirebase, SiDocker, SiPostgresql, SiDjango, Webhook, Workflow],
  [SiGithub, SiPostman, BarChart3, VscVscode, SiFigma, SiNotion, SiJira, SiDbeaver],
]

const complementaryIcons: SkillIcon[][] = [
  [Repeat, Kanban, SiGit, Sparkles, RefreshCw],
  [Code2, Box, Database, Handshake, Glasses],
  [MessageCircle, Puzzle, Users, Clock, Shuffle],
]

const statIcons: LucideIcon[] = [Code, Zap, Database, Smartphone]

// Palavra única muito longa (ex.: "Componentização") usa fonte menor para caber no badge.
const LONG_WORD_LENGTH = 15

function SkillChip({ label, icon: Icon, style }: { label: string; icon: SkillIcon; style: CardStyle }) {
  const isLongWord = !label.includes(" ") && label.length >= LONG_WORD_LENGTH

  return (
    <div
      className={`group/chip flex min-w-0 items-center gap-2 rounded-xl border border-border/50 bg-muted/30 p-1.5 pr-2.5 transition-all duration-200 ${style.chipHover}`}
    >
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-transform duration-200 group-hover/chip:scale-110 ${style.chipIcon}`}
      >
        <Icon className="h-3.5 w-3.5" aria-hidden />
      </span>
      <span
        className={`min-w-0 leading-tight text-foreground/85 ${
          isLongWord ? "text-[10px] sm:text-[11px]" : "text-xs sm:text-sm"
        }`}
      >
        {label}
      </span>
    </div>
  )
}

function CardDecoration({ style }: { style: CardStyle }) {
  return (
    <>
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent ${style.accentLine} to-transparent`}
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute -right-12 -top-12 -z-10 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${style.glow}`}
      />
    </>
  )
}

export function Skills() {
  const { messages: m } = useLanguage()

  const stats = [
    { label: m.skills.stats.projects, value: "10+", icon: statIcons[0] },
    { label: m.skills.stats.experience, value: "4+", icon: statIcons[1] },
    { label: m.skills.stats.technologies, value: "10+", icon: statIcons[2] },
    { label: m.skills.stats.clients, value: "10+", icon: statIcons[3] },
  ]

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1.0] } },
  }

  return (
    <section id="skills-section" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="container mx-auto">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1.0] }}
        >
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
              {m.skills.title} <span className="text-gradient">{m.skills.titleHighlight}</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base lg:text-lg px-4">{m.skills.subtitle}</p>
          </div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12 lg:mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {m.skillCategories.map((category, index) => {
              const style = categoryStyles[index]
              const HeaderIcon = style.icon
              return (
                <motion.div
                  key={index}
                  className={`group relative overflow-hidden rounded-xl border-2 bg-card/80 backdrop-blur-sm p-4 sm:p-6 hover:shadow-xl transition-all duration-300 ${style.borderColor} ${style.borderHover} ${style.hoverShadow}`}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <CardDecoration style={style} />
                  <div className="flex items-center gap-3 mb-4 sm:mb-6">
                    <div className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl ${style.iconBg} ${style.color}`}>
                      <HeaderIcon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
                    </div>
                    <h3 className={`text-lg sm:text-xl font-semibold ${style.color}`}>{category.title}</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <SkillChip
                        key={skillIndex}
                        label={skill}
                        icon={categoryIcons[index]?.[skillIndex] ?? Sparkles}
                        style={style}
                      />
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          <div className="text-center mb-6 sm:mb-8 lg:mb-12">
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
              {m.skills.complementaryTitle}
              <span className="text-gradient"> {m.skills.complementaryHighlight}</span>
            </h3>
          </div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {m.complementarySkills.map((category, index) => {
              const style = complementaryStyles[index]
              const HeaderIcon = style.icon
              return (
                <motion.div
                  key={index}
                  className={`group relative overflow-hidden rounded-xl border-2 bg-card/80 backdrop-blur-sm p-4 sm:p-6 hover:shadow-lg transition-all duration-300 ${style.borderColor} ${style.borderHover} ${style.hoverShadow}`}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <CardDecoration style={style} />
                  <div className="flex items-center gap-3 mb-4 sm:mb-6">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${style.iconBg} ${style.color}`}>
                      <HeaderIcon className="h-5 w-5" aria-hidden />
                    </div>
                    <h4 className={`text-base sm:text-lg font-semibold ${style.color}`}>{category.title}</h4>
                  </div>
                  <div className="space-y-2">
                    {category.skills.map((skill, skillIndex) => (
                      <SkillChip
                        key={skillIndex}
                        label={skill}
                        icon={complementaryIcons[index]?.[skillIndex] ?? Sparkles}
                        style={style}
                      />
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          <motion.div
            className="mt-8 sm:mt-12 lg:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {stats.map((stat, index) => {
              const StatIcon = stat.icon
              return (
                <motion.div
                  key={index}
                  className="text-center p-4 sm:p-6 bg-card/80 backdrop-blur-sm border-2 border-border rounded-xl hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary sm:mb-3 sm:h-10 sm:w-10">
                    <StatIcon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-gradient mb-0.5 sm:mb-1">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
