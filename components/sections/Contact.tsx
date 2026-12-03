"use client";

import * as React from "react";
import { Mail, Phone, MapPin, Github, Link as LinkIcon } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="pt-24 pb-32 lg:pt-32 lg:pb-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Kontak
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Siap untuk bekerja sama? Mari berdiskusi tentang proyek Anda.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-xl bg-card border border-border p-6">
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <a
                    href="mailto:fardannurhidayat12@gmail.com"
                    className="text-sm text-primary hover:underline"
                  >
                    fardannurhidayat12@gmail.com
                  </a>
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-card border border-border p-6">
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Telepon</p>
                  <a href="tel:+6285937095388" className="text-sm text-primary hover:underline">
                    +62 859-3709-5388
                  </a>
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-card border border-border p-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Lokasi</p>
                  <p className="text-sm text-muted-foreground">
                    Kabupaten Tasikmalaya, Indonesia
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-card border border-border p-8 lg:p-12">
            <div className="flex items-center gap-4 mb-8">
              <Github className="w-6 h-6 text-primary" />
              <span className="text-lg font-bold text-foreground">
                Lihat karya saya di GitHub
              </span>
            </div>
            <a
              href="https://github.com/fardannurhidayat"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
            >
              Kunjungi Profil <LinkIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Fardan Nurhidayat. Dibangun dengan Next.js dan Tailwind CSS.
          </p>
        </div>
      </div>
    </section>
  );
}
