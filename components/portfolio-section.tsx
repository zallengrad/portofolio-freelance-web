import * as React from "react";
import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { SectionHeader } from "@/components/section-header";

interface PortfolioItem {
  title: string;
  description: string;
  category: string;
  tags: string[];
  color: string;
  image?: string;
  icon?: string;
  liveUrl?: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    title: "Samira Travel Yogyakarta",
    description:
      "Landing page modern untuk biro perjalanan Umroh & Haji terpercaya. Dilengkapi paket wisata, galeri, FAQ, dan integrasi WhatsApp untuk konsultasi langsung.",
    category: "Travel & Tourism",
    tags: ["Next.js", "Tailwind CSS", "Shadcn UI", "Vercel"],
    color: "#0ea5e9",
    image: "/samira-travel.png",
    liveUrl: "https://samira-travel-yogyakarta.vercel.app/",
  }
];

function PortfolioCard({ item }: { item: PortfolioItem }) {
  return (
    <article className="group flex flex-col w-full max-w-md rounded-2xl border border-border bg-card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-border/60">
      {/* Image / Placeholder area */}
      <div
        className="relative h-52 overflow-hidden flex items-center justify-center"
        style={{
          background: item.image
            ? undefined
            : `linear-gradient(135deg, ${item.color}25 0%, ${item.color}08 100%)`,
        }}
      >
        {item.image ? (
          <>
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            {/* Gradient overlay to blend bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </>
        ) : (
          <>
            {/* Grid pattern for placeholder */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `linear-gradient(${item.color}20 1px, transparent 1px), linear-gradient(90deg, ${item.color}20 1px, transparent 1px)`,
                backgroundSize: "30px 30px",
              }}
            />
            <span className="text-6xl relative z-10 group-hover:scale-110 transition-transform duration-300">
              {item.icon}
            </span>
          </>
        )}

        {/* Category pill */}
        <div className="absolute top-4 left-4 z-10">
          <span
            className="text-xs font-semibold px-3 py-1 rounded-full text-white shadow"
            style={{ backgroundColor: `${item.color}cc` }}
          >
            {item.category}
          </span>
        </div>

        {/* Hover overlay actions */}
        <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 z-20">
          {item.liveUrl ? (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View live project"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-slate-900 text-xs font-semibold hover:bg-slate-100 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          ) : (
            <button
              aria-label="View project (coming soon)"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/80 text-slate-900 text-xs font-semibold cursor-default"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Coming Soon
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-bold text-base text-foreground mb-2 group-hover:dark:text-[#00d8ff] group-hover:text-emerald-600 transition-colors">
          {item.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
          {item.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-md dark:bg-white/5 dark:text-slate-400 dark:border dark:border-white/10 bg-slate-100 text-slate-600 border border-slate-200 font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function PortfolioSection() {
  return (
    <section
      id="portofolio"
      className="py-24 px-4 sm:px-6 lg:px-8 dark:bg-white/[0.02] bg-slate-50/80"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="Portofolio"
          title="Proyek Unggulan"
          subtitle="Beberapa karya terbaik yang telah saya kerjakan untuk klien dari berbagai industri."
        />

        <div className="flex justify-center">
          {portfolioItems.map((item) => (
            <PortfolioCard key={item.title} item={item} />
          ))}
        </div>

        {/* CTA below grid */}
        <div className="text-center mt-12">
          <a
            href="https://wa.me/6282139501911"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold dark:border dark:border-[#00d8ff]/40 dark:text-[#00d8ff] dark:hover:bg-[#00d8ff]/10 border border-emerald-500/40 text-emerald-700 hover:bg-emerald-50 transition-all"
          >
            Diskusikan Proyek Anda →
          </a>
        </div>
      </div>
    </section>
  );
}
