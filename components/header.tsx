"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, PhoneCall, X } from "lucide-react";

const nav = [
  ["Home", "/"],
  ["About", "/about"],
  ["Departments", "/departments"],
  ["Doctors", "/doctors"],
  ["Services", "/services"],
  ["Patient Portal", "/patient-portal"],
  ["Emergency", "/emergency"],
  ["Contact", "/contact"],
] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl">
      <div className="bg-[#0b3b52] text-white">
        <div className="container-shell flex min-h-9 items-center justify-between gap-4 text-[12px] font-semibold sm:text-sm">
          <span>Outpatient: Saturday–Thursday · Emergency: 24/7</span>
          <a href="tel:16333" className="group flex items-center gap-2 rounded-full px-2 py-1 transition hover:bg-white/10">
            <PhoneCall size={14} className="transition group-hover:rotate-12" /> Hotline 16333
          </a>
        </div>
      </div>

      <div className="container-shell flex min-h-[76px] items-center justify-between gap-6">
        <Link href="/" className="group flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <div className="relative grid h-12 w-12 place-items-center overflow-hidden rounded-2xl bg-[#0e6b62] shadow-md transition duration-300 group-hover:-translate-y-0.5 group-hover:shadow-lg">
            <img src="/abc-logo.svg" alt="ABC General Hospital logo" className="h-12 w-12" />
          </div>
          <div>
            <div className="text-[18px] font-black tracking-tight text-[#123b43] sm:text-xl">ABC General Hospital</div>
            <div className="text-[10px] font-bold uppercase tracking-[.22em] text-[#0e6b62]">Dhanmondi · Dhaka</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map(([label, href]) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                className={`group relative rounded-xl px-3 py-2.5 text-[13px] font-bold transition-all duration-200 ${
                  active ? "bg-[#eaf7f5] text-[#0e6b62]" : "text-slate-600 hover:bg-slate-50 hover:text-[#0e6b62]"
                }`}
              >
                <span className="flex items-center gap-1.5">
                  {label}
                </span>
                <span className={`absolute inset-x-3 -bottom-[1px] h-0.5 origin-center rounded-full bg-[#d09a43] transition-transform duration-200 ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-[#123b43] transition hover:border-[#0e6b62] hover:bg-[#eaf7f5] lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="container-shell grid gap-1 py-3">
            {nav.map(([label, href]) => {
              const active = isActive(href);
              return (
                <Link
                  onClick={() => setOpen(false)}
                  key={href}
                  href={href}
                  className={`rounded-xl px-4 py-3 font-bold transition ${active ? "bg-[#eaf7f5] text-[#0e6b62]" : "text-slate-700 hover:bg-slate-50 hover:text-[#0e6b62]"}`}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
