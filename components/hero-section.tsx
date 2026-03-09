"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  MessageCircle,
  ChevronDown,
  Zap,
  Globe,
  BarChart3,
} from "lucide-react";

const stats = [
  { label: "Proyek Selesai", value: "20+" },
  { label: "Klien Puas", value: "15+" },
  { label: "Tahun Pengalaman", value: "3+" },
];

const badges = [
  { icon: Zap, text: "Performa Tinggi" },
  { icon: Globe, text: "SEO-Friendly" },
  { icon: BarChart3, text: "Analytics Ready" },
];

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16"
    >
      {/* Background effects */}
      <div className="absolute inset-0 dark:hero-bg-dark hero-bg-light" />
      <div className="absolute inset-0 dark:grid-overlay opacity-100" />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 -left-24 w-96 h-96 rounded-full dark:bg-[#00d8ff]/5 bg-emerald-400/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-96 h-96 rounded-full dark:bg-violet-500/5 bg-blue-400/5 blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        {/* Top badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-8 dark:border dark:border-[#00d8ff]/25 dark:bg-[#00d8ff]/10 dark:text-[#00d8ff] border border-emerald-500/25 bg-emerald-50 text-emerald-700">
          <span className="w-1.5 h-1.5 rounded-full dark:bg-[#00d8ff] bg-emerald-500 animate-pulse" />
          Web Developer · Yogyakarta
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6">
          <span className="text-foreground">Bawa Bisnismu ke</span>
          <br />
          <span className="dark:text-[#00d8ff] text-emerald-600">
            Era Digital
          </span>{" "}
          <span className="text-foreground">dengan Website</span>
          <br />
          <span className="italic text-foreground/80">Super Cepat.</span>
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
          Saya{" "}
          <span className="font-semibold text-foreground">
            Muhammad Afrizal (Zale)
          </span>
          , Web Developer dari Yogyakarta. Membantu UMKM dan perusahaan
          memiliki{" "}
          <span className="dark:text-[#00d8ff] text-emerald-600 font-medium">
            Landing Page
          </span>{" "}
          dan{" "}
          <span className="dark:text-[#00d8ff] text-emerald-600 font-medium">
            Company Profile
          </span>{" "}
          modern, SEO-friendly, dan berkinerja tinggi.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <Button
            asChild
            size="lg"
            className="dark:bg-[#00d8ff] dark:text-slate-950 dark:hover:bg-[#00d8ff]/90 dark:shadow-[0_0_30px_rgba(0,216,255,0.35)] bg-emerald-600 text-white hover:bg-emerald-700 shadow-[0_0_30px_rgba(16,185,129,0.3)] font-bold rounded-full px-8 h-12 text-base transition-all hover:scale-105"
          >
            <a
              href="https://wa.me/6282139501911"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Konsultasi Gratis
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full px-8 h-12 text-base font-semibold dark:border-[#00d8ff]/40 dark:text-[#00d8ff] dark:hover:bg-[#00d8ff]/10 border-emerald-500/40 text-emerald-700 hover:bg-emerald-50 transition-all hover:scale-105"
          >
            <a href="#portofolio">Lihat Portofolio</a>
          </Button>
        </div>

        {/* Feature badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
          {badges.map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium dark:bg-white/5 dark:border dark:border-white/10 dark:text-slate-300 bg-slate-100 border border-slate-200 text-slate-600"
            >
              <Icon className="w-4 h-4 dark:text-[#00d8ff] text-emerald-500" />
              {text}
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 max-w-sm mx-auto">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-extrabold dark:text-[#00d8ff] text-emerald-600">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#layanan"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
      >
        <span className="text-xs">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
