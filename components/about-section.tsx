import * as React from "react";
import { Code2, Smartphone, Search, Zap, ShieldCheck, HeartHandshake } from "lucide-react";
import { SectionHeader } from "@/components/section-header";

const skills = [
  {
    icon: Code2,
    title: "Next.js App Router",
    desc: "Full-stack React framework untuk performa & developer experience terbaik.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    desc: "Setiap pixel dioptimalkan untuk tampilan sempurna di semua perangkat.",
  },
  {
    icon: Search,
    title: "SEO Specialist",
    desc: "Struktur HTML semantik, meta tags, Core Web Vitals, & schema markup.",
  },
  {
    icon: Zap,
    title: "Performa Tinggi",
    desc: "Skor Lighthouse 90+ adalah standar minimum pada setiap proyek.",
  },
  {
    icon: ShieldCheck,
    title: "Keamanan & Reliabilitas",
    desc: "Best practice keamanan web diterapkan di setiap layer aplikasi.",
  },
  {
    icon: HeartHandshake,
    title: "Revisi Hingga Puas",
    desc: "Saya tidak berhenti sampai Anda benar-benar puas dengan hasilnya.",
  },
];

export function AboutSection() {
  return (
    <section id="tentang" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left – Bio */}
          <div>
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest rounded-full border dark:border-[#00d8ff]/30 dark:text-[#00d8ff] dark:bg-[#00d8ff]/10 border-emerald-500/30 text-emerald-600 bg-emerald-50 mb-6">
              Tentang Saya
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-5 leading-tight">
              Halo! Saya{" "}
              <span className="dark:text-[#00d8ff] text-emerald-600">
                Afrizal
              </span>
              , <br />
              Next.js Developer.
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Saya adalah web developer yang berfokus pada pengembangan website
                dengan teknologi modern berbasis Next.js. Passion saya adalah
                membantu bisnis kecil dan menengah (UMKM) untuk hadir secara
                profesional di dunia digital.
              </p>
              <p>
                Dengan pengalaman membangun berbagai proyek Landing Page dan
                Company Profile, saya memahami bahwa website bukan sekadar
                tampilan — melainkan aset bisnis yang harus memberikan hasil nyata.
              </p>
              <p>
                Setiap proyek dikerjakan dengan standar kualitas tinggi:{" "}
                <span className="dark:text-[#00d8ff] text-emerald-600 font-medium">
                  cepat, aman, SEO-ready, dan mudah digunakan
                </span>
                .
              </p>
            </div>

            {/* Quick facts */}
            <div className="mt-8 flex flex-wrap gap-4">
              {[
                ["🎓", "Teknologi Informasi"],
                ["📍", "Yogyakarta, Indonesia"],
                ["⚡", "Tersedia untuk Freelance"],
              ].map(([emoji, text]) => (
                <div
                  key={text}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg dark:bg-white/5 dark:border dark:border-white/10 bg-slate-100 border border-slate-200 text-sm text-foreground"
                >
                  <span>{emoji}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right – Skills grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skills.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-5 rounded-2xl border border-border bg-card hover:border-border/70 hover:shadow-md transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-xl dark:bg-[#00d8ff]/10 bg-emerald-50 border dark:border-[#00d8ff]/20 border-emerald-200 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5 dark:text-[#00d8ff] text-emerald-600" />
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1">
                  {title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
