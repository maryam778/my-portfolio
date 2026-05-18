"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ExternalLink, Github, ShoppingCart, Layout } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const projects = [
  {
    title: "E-commerce Full Stack Application",
    description:
      "A comprehensive e-commerce platform featuring a React frontend with a NestJS backend. Includes JWT authentication, shopping cart system, and RESTful APIs for seamless user experience.",
    tags: ["React", "NestJS", "JWT Auth", "REST API", "MongoDB"],
    icon: ShoppingCart,
    features: [
      "User authentication with JWT",
      "Shopping cart functionality",
      "Product management system",
      "Secure payment integration ready",
    ],
  },
  {
    title: "UI/UX Responsive Projects",
    description:
      "Collection of responsive web applications built with mobile-first design principles. Features high-performance UI components with smooth animations and optimal user experience across all devices.",
    tags: ["React", "Tailwind CSS", "Responsive", "UI/UX"],
    icon: Layout,
    features: [
      "Mobile-first responsive design",
      "High-performance UI components",
      "Cross-browser compatibility",
      "Accessibility best practices",
    ],
  },
]

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-sm font-mono text-primary mb-2">PROJECTS</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
            Selected work
          </h3>

          <div className="grid gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-xl p-8 border border-border hover:border-primary/50 transition-colors group"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <project.icon className="h-7 w-7 text-primary" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <h4 className="text-xl font-semibold text-foreground mb-3">
                      {project.title}
                    </h4>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <ul className="grid sm:grid-cols-2 gap-2 mb-6">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="text-sm text-muted-foreground flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <Button variant="outline" size="sm" asChild>
                        <Link href="https://github.com/maryam778" target="_blank">
                          <Github className="h-4 w-4 mr-2" />
                          Code
                        </Link>
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <Link href="https://github.com/maryam778" target="_blank">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Demo
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
