"use client";

import * as React from "react";
import { certifications } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="pt-24 pb-32 lg:pt-36 lg:pb-48">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
            Sertifikasi
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Sertifikat yang telah diperoleh
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
          {certifications.map((cert, i) => (
            <div key={i} className="rounded-lg border border-border bg-card p-6 flex flex-col items-center text-center">
              <h3 className="text-lg font-bold text-foreground">{cert}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
