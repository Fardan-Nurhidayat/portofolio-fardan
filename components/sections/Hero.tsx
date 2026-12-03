"use client";

import * as React from "react";
import Link from "next/link";
import { Mail, Github, Link as LinkIcon, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="relative pt-20 pb-24 lg:pt-32 lg:pb-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mx-auto max-w-2xl">
          <div className="inline-flex items-center gap-x-1.5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground uppercase tracking-wider md:text-sm">
            Full Stack Developer
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            Halo, saya <br />
            <span className="text-primary">Fardan Nurhidayat</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground md:text-xl">
            Full Stack Developer dengan 1+ tahun pengalaman membangun aplikasi web dan mobile
            menggunakan Next.js, React, Laravel, Flutter, dan Go. Saat ini merancang REST API
            dalam Go dan aplikasi Flutter lintas platform dengan clean architecture, serta
            menyiapkan pipeline CI/CD dengan Docker.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="#contact"
              className="rounded-md bg-primary px-8 py-3 font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
            >
              Hubungi Saya <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link
              href="https://github.com/fardannurhidayat"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-input bg-transparent px-8 py-3 font-medium text-foreground shadow hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              Lihat GitHub <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
