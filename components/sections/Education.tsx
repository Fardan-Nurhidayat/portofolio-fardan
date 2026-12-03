"use client";

import * as React from "react";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="pt-24 pb-32 lg:pt-32 lg:pb-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Pendidikan
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Latar belakang pendidikan
          </p>
        </div>

        <div className="mt-16 max-w-2xl mx-auto grid gap-6">
          {education.map((edu, i) => (
            <div key={i} className="rounded-xl bg-card border border-border p-6">
              <h3 className="text-lg font-bold text-foreground">{edu.degree}</h3>
              <p className="text-sm text-muted-foreground">{edu.institution}</p>
              <p className="text-sm text-muted-foreground">Lulus: {edu.end}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
