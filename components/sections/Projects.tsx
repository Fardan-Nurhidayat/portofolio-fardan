"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Github, ArrowRight, Code } from "lucide-react";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="pt-24 pb-32 lg:pt-32 lg:pb-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Proyek
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Beberapa proyek yang telah saya bangun
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group rounded-xl bg-card border border-border p-6 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-2 mb-4">
                <Code className="w-4 h-4 text-primary" />
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{project.subtitle}</p>
              <p className="text-sm text-muted-foreground mb-6 line-clamp-3">
                {project.description}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                {project.link ? (
                  <Link
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/90 transition-colors"
                  >
                    Lihat Situs <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ) : null}
                <a
                  href="https://github.com/fardannurhidayat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  GitHub <Github className="ml-1 w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
