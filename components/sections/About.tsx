"use client";

import * as React from "react";
import { site } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="pt-24 pb-32 lg:pt-36 lg:pb-48">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 text-center lg:text-start">
            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
              Tentang saya
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-lg lg:max-w-none mx-auto lg:mx-0">
              {site.description}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-10 lg:space-y-14">
            <div className="prose prose-lg text-muted-foreground max-w-none">
              <p>
                Full stack developer yang membangun aplikasi web dan mobile dengan Next.js, React,
                Laravel, dan Flutter. Saat ini merancang REST API dalam Go dan aplikasi Flutter lintas
                platform menggunakan clean architecture, serta menyiapkan pipeline CI/CD dengan Docker.
              </p>
              <p>
                Telah meluncurkan sistem produksi, termasuk BPW Web Apps di Google Cloud Platform dan
                sistem manajemen stok dengan peringatan stok rendah secara real-time.
              </p>
              <p>
                Saya senang membangun solusi yang efisien, skalabel, dan berdampak positif bagi
                pengguna. Terbuka terhadap kolaborasi dan masukan dari tim produk.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  Kontak
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Siap untuk proyek berikutnya? Mari berdiskusi.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  Lokasi
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Kabupaten Tasikmalaya, Indonesia (tersedia untuk remote)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
