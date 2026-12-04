"use client"

import { motion, Variants } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowUpRight, Mail, MapPin, CheckCircle, Loader2, AlertCircle } from "lucide-react"
import { WhatsAppIcon } from "@/components/icons/whatsapp"
import { useState } from "react"
import { useLanguage } from "@/lib/i18n/language-provider"
import { siteConfig, getWhatsappUrl } from "@/lib/site"

export function Contact() {
  const { messages: m } = useLanguage()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setShowSuccess(false)
    setShowError(false)

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      })

      if (response.ok) {
        setShowSuccess(true)
        form.reset()
        setTimeout(() => setShowSuccess(false), 5000)
      } else {
        setShowError(true)
        setTimeout(() => setShowError(false), 6000)
      }
    } catch (error) {
      console.error("Erro ao enviar:", error)
      setShowError(true)
      setTimeout(() => setShowError(false), 6000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1, when: "beforeChildren" },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <section id="contact" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="container mx-auto">
        <motion.div
          className="max-w-4xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          <motion.h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 text-center" variants={itemVariants}>
            {m.contact.title} <span className="text-gradient">{m.contact.titleHighlight}</span>
          </motion.h2>

          <motion.p
            className="text-sm leading-relaxed sm:text-base lg:text-lg text-muted-foreground text-center mb-8 sm:mb-12 px-4"
            variants={itemVariants}
          >
            {m.contact.subtitle}
          </motion.p>

          <motion.div
            className="bg-card/80 backdrop-blur-sm border-2 border-border p-5 sm:p-10 rounded-2xl lg:hover:border-primary transition-all duration-300 lg:hover:shadow-lg lg:hover:shadow-primary/20"
            variants={itemVariants}
          >
            {showSuccess && (
              <motion.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-8 p-4 sm:p-6 bg-green-500/10 border-2 border-green-500/30 rounded-lg"
              >
                <div className="flex items-center gap-3 text-green-600 dark:text-green-400">
                  <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" aria-hidden />
                  <div>
                    <p className="font-semibold text-base sm:text-lg">{m.contact.successTitle}</p>
                    <p className="text-xs sm:text-sm text-green-600/80 dark:text-green-400/80">{m.contact.successMessage}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {showError && (
              <motion.div
                role="alert"
                aria-live="assertive"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-8 p-4 sm:p-6 bg-red-500/10 border-2 border-red-500/30 rounded-lg"
              >
                <div className="flex items-center gap-3 text-red-600 dark:text-red-400">
                  <AlertCircle className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" aria-hidden />
                  <div>
                    <p className="font-semibold text-base sm:text-lg">{m.contact.errorTitle}</p>
                    <p className="text-xs sm:text-sm text-red-600/80 dark:text-red-400/80">{m.contact.errorMessage}</p>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="grid lg:grid-cols-2 gap-10 sm:gap-16">
              <motion.div className="space-y-8" variants={itemVariants}>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-5 sm:mb-6 text-center lg:text-left">{m.contact.infoTitle}</h3>
                  <div className="space-y-3 sm:space-y-4">
                    <motion.div variants={itemVariants}>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        title={m.contact.emailTitle}
                        className="group flex w-full items-center gap-4 rounded-xl border border-primary/20 bg-muted/20 p-4 transition-colors duration-300 hover:border-primary/60 hover:bg-primary/5 active:border-primary/60 active:bg-primary/10 focus-visible:outline-none focus-visible:border-primary focus-visible:bg-primary/5"
                      >
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                          <Mail className="h-5 w-5 text-primary" aria-hidden />
                        </span>
                        <span className="min-w-0 flex-1 text-left">
                          <span className="block text-sm sm:text-base font-medium">{m.contact.email}</span>
                          <span className="block break-all text-sm text-muted-foreground group-hover:text-primary transition-colors">
                            {siteConfig.email}
                          </span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden />
                      </a>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <a
                        href={getWhatsappUrl(m.hero.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={m.contact.whatsappTitle}
                        className="group flex w-full items-center gap-4 rounded-xl border border-primary/20 bg-muted/20 p-4 transition-colors duration-300 hover:border-primary/60 hover:bg-primary/5 active:border-primary/60 active:bg-primary/10 focus-visible:outline-none focus-visible:border-primary focus-visible:bg-primary/5"
                      >
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                          <WhatsAppIcon className="h-5 w-5 text-primary" />
                        </span>
                        <span className="min-w-0 flex-1 text-left">
                          <span className="block text-sm sm:text-base font-medium">{m.contact.whatsapp}</span>
                          <span className="block text-sm text-muted-foreground group-hover:text-primary transition-colors">
                            {siteConfig.phoneDisplay}
                          </span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden />
                      </a>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <div className="flex w-full items-center gap-4 rounded-xl border border-primary/20 bg-muted/20 p-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                          <MapPin className="h-5 w-5 text-primary" aria-hidden />
                        </span>
                        <span className="min-w-0 flex-1 text-left">
                          <span className="block text-sm sm:text-base font-medium">{m.contact.location}</span>
                          <span className="block text-sm text-muted-foreground">{m.contact.locationValue}</span>
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants}>
                <form
                  action={`https://formsubmit.co/${siteConfig.email}`}
                  method="POST"
                  className="space-y-4"
                  onSubmit={handleSubmit}
                >
                  <input type="hidden" name="_subject" value={m.contact.formSubject} />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="text" name="_honey" style={{ display: "none" }} />

                  <motion.div variants={itemVariants} className="flex flex-col gap-3">
                    <label htmlFor="contact-name" className="text-sm font-medium text-foreground">
                      {m.contact.nameLabel}
                    </label>
                    <Input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder={m.contact.namePlaceholder}
                      required
                      minLength={2}
                      disabled={isSubmitting}
                      autoComplete="name"
                      className="bg-muted/30 border-2 border-border hover:border-primary focus:border-primary h-12 transition-colors duration-300"
                    />
                  </motion.div>

                  <motion.div variants={itemVariants} className="flex flex-col gap-3">
                    <label htmlFor="contact-email" className="text-sm font-medium text-foreground">
                      {m.contact.emailLabel}
                    </label>
                    <Input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder={m.contact.emailPlaceholder}
                      required
                      disabled={isSubmitting}
                      autoComplete="email"
                      className="bg-muted/30 border-2 border-border hover:border-primary focus:border-primary h-12 transition-colors duration-300"
                    />
                  </motion.div>

                  <motion.div variants={itemVariants} className="flex flex-col gap-3">
                    <label htmlFor="contact-phone" className="text-sm font-medium text-foreground">
                      {m.contact.phoneLabel}
                    </label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      placeholder={m.contact.phonePlaceholder}
                      disabled={isSubmitting}
                      autoComplete="tel"
                      className="bg-muted/30 border-2 border-border hover:border-primary focus:border-primary h-12 transition-colors duration-300"
                    />
                  </motion.div>

                  <motion.div variants={itemVariants} className="flex flex-col gap-3">
                    <label htmlFor="contact-message" className="text-sm font-medium text-foreground">
                      {m.contact.messageLabel}
                    </label>
                    <Textarea
                      id="contact-message"
                      name="message"
                      placeholder={m.contact.messagePlaceholder}
                      required
                      minLength={10}
                      rows={4}
                      disabled={isSubmitting}
                      className="bg-muted/30 border-2 border-border hover:border-primary focus:border-primary resize-none transition-colors duration-300"
                    />
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <Button
                      type="submit"
                      className="w-full bg-primary text-primary-foreground hover:bg-accent h-12 font-semibold"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-5 w-5 shrink-0 animate-spin" />
                          {m.contact.sending}
                        </>
                      ) : (
                        m.contact.submit
                      )}
                    </Button>
                  </motion.div>
                </form>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
