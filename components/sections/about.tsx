"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { MapPin, Code2, Layers } from "lucide-react"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-sm font-mono text-primary mb-2">ABOUT</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
            A bit about me
          </h3>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-start gap-4"
            >
              <div className="p-3 rounded-lg bg-primary/10">
                <Code2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">1+ Year Experience</h4>
                <p className="text-sm text-muted-foreground">
                  Building production-ready applications
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-start gap-4"
            >
              <div className="p-3 rounded-lg bg-primary/10">
                <Layers className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Full Stack</h4>
                <p className="text-sm text-muted-foreground">
                  React frontend & NestJS backend
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-start gap-4"
            >
              <div className="p-3 rounded-lg bg-primary/10">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Pakistan</h4>
                <p className="text-sm text-muted-foreground">
                  Available for remote work
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="prose prose-lg dark:prose-invert max-w-none"
          >
            <p className="text-muted-foreground leading-relaxed mb-4">
              I&apos;m a passionate Full Stack Developer with over a year of experience building 
              modern web applications. I specialize in bridging the gap between elegant frontend 
              experiences and robust backend systems.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              My expertise lies in crafting responsive user interfaces with React.js while 
              architecting scalable server-side applications using NestJS. I&apos;m committed to 
              writing clean, maintainable code that follows best practices and industry standards.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I focus on clean architecture, performance optimization, and building scalable 
              systems that can grow with business needs. Whether it&apos;s a complex e-commerce 
              platform or a high-performance API, I bring the same level of dedication and 
              attention to detail to every project.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
