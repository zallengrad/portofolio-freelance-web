import * as React from "react";
import { Check, MessageCircle, Rocket, Star } from "lucide-react";
import { SectionHeader } from "@/components/section-header";

interface PricingFeature {
  text: string;
}

interface PricingCardProps {
  title: string;
  price: string;
  description: string;
  features: PricingFeature[];
  badge?: string;
  featured?: boolean;
}

function PricingCard({
  title,
  price,
  description,
  features,
  badge,
  featured = false,
}: PricingCardProps) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl p-7 border transition-all duration-300 hover:-translate-y-1 ${
        featured
          ? "dark:border-[#00d8ff]/50 dark:bg-[#00d8ff]/5 dark:shadow-[0_0_40px_rgba(0,216,255,0.15)] border-emerald-500/50 bg-emerald-50/50 shadow-[0_0_40px_rgba(16,185,129,0.12)]"
          : "border-border bg-card hover:border-border/80 hover:shadow-lg"
      }`}
    >
      {/* Popular badge */}
      {badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide dark:bg-[#00d8ff] dark:text-slate-950 bg-emerald-600 text-white shadow-md">
            <Star className="w-3 h-3" />
            {badge}
          </span>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-foreground mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground mb-4">{description}</p>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-extrabold dark:text-[#00d8ff] text-emerald-600">
            {price}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px dark:bg-[#00d8ff]/20 bg-emerald-200/60 mb-6" />

      {/* Features */}
      <ul className="space-y-3 flex-1 mb-7">
        {features.map((f) => (
          <li key={f.text} className="flex items-start gap-2.5 text-sm">
            <div className="mt-0.5 flex-shrink-0 w-4 h-4 rounded-full dark:bg-[#00d8ff]/15 bg-emerald-100 flex items-center justify-center">
              <Check className="w-2.5 h-2.5 dark:text-[#00d8ff] text-emerald-600" />
            </div>
            <span className="text-muted-foreground">{f.text}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="https://wa.me/6282139501911"
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-[1.02] ${
          featured
            ? "dark:bg-[#00d8ff] dark:text-slate-950 dark:hover:bg-[#00d8ff]/90 bg-emerald-600 text-white hover:bg-emerald-700 shadow-md"
            : "dark:border dark:border-[#00d8ff]/30 dark:text-[#00d8ff] dark:hover:bg-[#00d8ff]/10 border border-emerald-500/40 text-emerald-700 hover:bg-emerald-50"
        }`}
      >
        <MessageCircle className="w-4 h-4" />
        Pesan Sekarang
      </a>
    </div>
  );
}

const packages: PricingCardProps[] = [
  {
    title: "Landing Page UMKM",
    price: "Mulai Rp 750.000",
    description:
      "Solusi cepat & terjangkau untuk UMKM yang ingin hadir secara digital.",
    badge: "Terlaris",
    featured: true,
    features: [
      { text: "1 Halaman Responsif" },
      { text: "Desain Modern & Menarik" },
      { text: "Gratis Domain (.com / .id)" },
      { text: "SEO Basic (Meta Tags, Sitemap)" },
      { text: "Kecepatan Muat Super Cepat" },
      { text: "Integrasi WhatsApp & Maps" },
    ],
  },
  {
    title: "Company Profile",
    price: "Mulai Rp 1.000.000",
    description:
      "Tampilkan profesionalisme perusahaan Anda dengan website multi-halaman.",
    features: [
      { text: "Hingga 5 Halaman Kustom" },
      { text: "Desain Unik & Brand-Aligned" },
      { text: "Optimasi Performa (Core Web Vitals)" },
      { text: "SEO Komprehensif" },
      { text: "Formulir Kontak & CRM Sederhana" },
      { text: "Panel Admin (opsional)" },
    ],
  },
];

export function ServicesSection() {
  return (
    <section id="layanan" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          badge="Layanan & Harga"
          title="Pilih Paket yang Tepat untuk Bisnis Anda"
          subtitle="Harga transparan, kualitas premium. Semua paket sudah termasuk revisi hingga Anda puas."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {packages.map((pkg) => (
            <PricingCard key={pkg.title} {...pkg} />
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-sm text-muted-foreground mt-10 flex items-center justify-center gap-2">
          <Rocket className="w-4 h-4 dark:text-[#00d8ff] text-emerald-500" />
          Butuh paket custom? Hubungi saya — harga menyesuaikan kebutuhan.
        </p>
      </div>
    </section>
  );
}
