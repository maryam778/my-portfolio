"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const experiences = [
  {
    title: "Full Stack Developer",
    company: "Independent Practice",
    period: "2025 — Present",
    description:
      "Building production-ready web applications using modern technologies. Focused on creating scalable, maintainable solutions for diverse client needs.",
    responsibilities: [
      "Developed and deployed full-stack web applications using React and NestJS",
      "Designed and implemented scalable REST APIs and backend systems",
      "Created responsive, mobile-first user interfaces with modern UI/UX practices",
      "Integrated authentication systems, database solutions, and third-party services",
    ],
    skills: ["React", "NestJS", "MongoDB", "REST APIs"],
  },
]

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-sm font-mono text-primary mb-2">EXPERIENCE</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
            Where I&apos;ve worked
          </h3>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-8 border-l-2 border-border"
              >
                <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary" />

                <div className="mb-1">
                  <span className="text-sm font-mono text-muted-foreground">
                    {exp.period}
                  </span>
                </div>

                <h4 className="text-xl font-semibold text-foreground">
                  {exp.title}
                </h4>
                <p className="text-primary font-medium mb-3">{exp.company}</p>

                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {exp.description}
                </p>

                <ul className="space-y-2 mb-4">
                  {exp.responsibilities.map((responsibility) => (
                    <li
                      key={responsibility}
                      className="text-sm text-muted-foreground flex items-start gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      {responsibility}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
