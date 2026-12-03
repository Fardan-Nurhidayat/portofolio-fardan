"use client";

import * as React from "react";
import { Code, Server, Database, Layout, Brain, Wrench } from "lucide-react";
import { skills } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  frontend: Code,
  backend: Server,
  database: Database,
  devops: Layout,
  ai: Brain,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="pt-24 pb-32 lg:pt-32 lg:pb-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Keterampilan
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Teknologi dan alat yang saya kuasai
          </p>
        </div>

        <div className="mt-16 grid gap-8">
          {Object.entries(skills).map(([category, items]) => {
            const Icon = iconMap[category];
            return (
              <div key={category} className="rounded-xl bg-card border border-border p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Icon className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-bold text-foreground capitalize">
                    {category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, j) => (
                    <span
                      key={j}
                      className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
