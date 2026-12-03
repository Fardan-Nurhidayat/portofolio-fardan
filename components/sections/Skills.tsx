"use client";

import * as React from "react";
import { skills } from "@/lib/data";

const categoryLabels: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  database: "Database",
  devops: "DevOps",
  ai: "AI & Tools",
  tools: "Alat",
};

export default function Skills() {
  return (
    <section id="skills" className="pt-24 pb-32 lg:pt-36 lg:pb-48">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
            Keterampilan
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Teknologi dan alat yang saya kuasai
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="rounded-lg border border-border bg-card p-6"
            >
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                {categoryLabels[category] ?? category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill, j) => (
                  <span
                    key={j}
                    className="rounded-md border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-foreground hover:bg-accent transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
