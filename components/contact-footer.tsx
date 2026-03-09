import * as React from "react";
import {
  Mail,
  MessageCircle,
  Linkedin,
  Instagram,
  MapPin,
  ExternalLink,
} from "lucide-react";
import { SectionHeader } from "@/components/section-header";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "zallengrad66@gmail.com",
    href: "mailto:zallengrad66@gmail.com",
    color: "#f59e0b",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "082139501911",
    href: "https://wa.me/6282139501911",
    color: "#22c55e",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Afrizal Muhammad",
    href: "https://www.linkedin.com/in/afrizal-muhammad-b78342246/",
    color: "#3b82f6",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@zallengrad",
    href: "https://www.instagram.com/zallengrad/",
    color: "#ec4899",
  },
];

export function ContactFooter() {
  return (
    <>
      {/* Contact Section */}
      <section id="kontak" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            badge="Kontak"
            title="Siap Wujudkan Proyek Web Anda?"
            subtitle="Siap mendiskusikan proyek web Anda? Mari terhubung. Respons cepat, konsultasi gratis, tanpa komitmen."
          />

          {/* Contact cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
            {contactLinks.map(({ icon: Icon, label, value, href, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-5 rounded-2xl border border-border bg-card hover:border-border/70 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${color}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground font-medium mb-0.5">
                    {label}
                  </p>
                  <p className="text-sm font-semibold text-foreground truncate group-hover:dark:text-[#00d8ff] group-hover:text-emerald-600 transition-colors">
                    {value}
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors flex-shrink-0" />
              </a>
            ))}
          </div>

          {/* Location note */}
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 dark:text-[#00d8ff] text-emerald-500" />
            <span>Berbasis di Yogyakarta — Siap melayani seluruh Indonesia</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border dark:bg-white/[0.01] bg-slate-50/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold dark:text-[#00d8ff] text-emerald-600">
                Zale.
              </span>
              <span className="text-sm text-muted-foreground">
                Web Developer
              </span>
            </div>

            {/* Nav links */}
            <nav className="flex items-center gap-4">
              {["Layanan", "Portofolio", "Kontak"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item}
                </a>
              ))}
            </nav>

            {/* Copyright */}
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Muhammad Afrizal. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
