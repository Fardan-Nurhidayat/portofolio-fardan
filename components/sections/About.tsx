"use client";

import * as React from "react";
import { MapPin, Mail, Phone, Link as LinkIcon } from "lucide-react";
import { motion } from "framer-motion";
import { site } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="pt-24 pb-32 lg:pt-32 lg:pb-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Tentang saya
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {site.description}
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <div className="prose prose-lg text-muted-foreground max-w-none">
              <p>
                Full stack developer dengan 1+ tahun pengalaman membangun aplikasi web dan mobile
                dengan Next.js, React, Laravel, dan Flutter. Saat ini merancang REST API dalam Go
                dan aplikasi Flutter lintas platform menggunakan clean architecture, serta menyiapkan
                pipeline CI/CD dengan Docker.
              </p>
              <p>
                Telah meluncurkan sistem produksi, termasuk BPW Web Apps di Google Cloud Platform
                dan sistem manajemen stok dengan peringatan stok rendah secara real-time.
              </p>
              <p>
                Saya senang membangun solusi yang efisien, skalabel, dan berdampak positif bagi
                pengguna. Terbuka terhadap kolaborasi dan masukan dari tim produk.
              </p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-lg bg-card p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-foreground">Kontak</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Siap untuk proyek berikutnya? Mari berdiskusi.
              </p>
            </div>
            <div className="rounded-lg bg-card p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-foreground">Lokasi</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Kabupaten Tasikmalaya, Indonesia (tersedia untuk remote)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
