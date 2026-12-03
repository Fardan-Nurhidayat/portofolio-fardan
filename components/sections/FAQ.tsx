"use client";

import * as React from "react";
import { faq } from "@/lib/data";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function FAQ() {
  const [openId, setOpenId] = React.useState<string | null>(null);

  return (
    <section id="faq" className="pt-24 pb-32 lg:pt-36 lg:pb-48 bg-accent/50 dark:bg-accent/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
            Pertanyaan Umum
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Pertanyaan yang sering diajukan tentang saya dan pekerjaan saya
          </p>
        </div>

        <div className="mt-16 max-w-2xl mx-auto space-y-4">
          {faq.map((item, i) => {
            const isOpen = openId === item.q;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-lg border border-border bg-card p-4"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : item.q)}
                  className="flex w-full items-center justify-between py-4 text-left text-foreground hover:text-primary transition-colors"
                >
                  <span className="text-lg font-medium">{item.q}</span>
                  <ChevronRight
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isOpen ? "rotate-90" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pt-4 border-t border-border text-sm text-muted-foreground leading-relaxed">
                    {item.a}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
