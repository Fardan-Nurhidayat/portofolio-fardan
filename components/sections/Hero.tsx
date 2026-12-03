"use client";

import * as React from "react";
import Link from "next/link";
import { Mail, Github, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { site, bio } from "@/lib/data";

const lines = [
  "$ whoami",
  "  Fardan Nurhidayat — Full Stack Developer",
  "",
  "$ stack",
  "  Next.js · React · Laravel · Flutter · Go",
  "",
  "$ contact",
  "  fardannurhidayat12@gmail.com",
];

export default function Hero() {
  return (
    <section id="home" className="relative pt-20 pb-32 lg:pt-36 lg:pb-40 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-start lg:order-2 order-1 space-y-8">
            <div className="inline-flex items-center gap-x-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider md:text-sm">
              Full Stack Developer
            </div>
            <h1 className="mt-2 text-5xl font-bold tracking-tight text-foreground text-balance sm:text-6xl lg:text-7xl">
              Halo, saya <br />
              <span className="text-primary">Fardan Nurhidayat</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground text-balance md:text-xl max-w-lg mx-auto lg:mx-0">
              {bio}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-start lg:justify-start">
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
                className="rounded-md border border-border bg-card px-8 py-3 font-medium text-foreground hover:bg-accent transition-colors"
              >
                Lihat GitHub <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:order-1 order-2 flex justify-center">
            <div className="w-full max-w-md rounded-xl border border-border bg-card p-4 shadow-lg shadow-black/20">
              <div className="flex items-center gap-1.5 mb-3 px-3">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="p-4 font-mono text-sm leading-relaxed space-y-1 text-foreground/90">
                {lines.map((line, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.2 }}
                    className="block"
                  >
                    {line.startsWith("$") ? (
                      <>
                        <span className="text-muted-foreground/70">{line.slice(0, 2)}</span>{" "}
                        <span className="text-primary">{line.slice(2)}</span>
                      </>
                    ) : (
                      line === "" ? <span> </span> : (
                        <span className="text-muted-foreground">{line}</span>
                      )
                    )}
                  </motion.span>
                ))}
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="inline-block text-primary"
                >
                  _
                </motion.span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
