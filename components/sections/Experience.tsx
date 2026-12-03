"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Link as LinkIcon, Github } from "lucide-react";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="pt-24 pb-32 lg:pt-32 lg:pb-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Pengalaman
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Riwayat pekerjaan sebagai Full Stack Developer
          </p>
        </div>

        <div className="mt-16 space-y-12 max-w-4xl mx-auto">
          {experience.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative flex flex-col lg:flex-row gap-8 items-start"
            >
              <div className="flex-shrink-0 w-24 sm:w-32">
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                  {job.start} — {job.end}
                </span>
              </div>
              <div className="flex-1 space-y-4">
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{job.title}</h3>
                    <p className="text-sm text-muted-foreground">{job.company}</p>
                  </div>
                  {job.location && (
                    <span className="text-sm text-muted-foreground">{job.location}</span>
                  )}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {job.description}
                </p>
                <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                  {job.highlights.map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
