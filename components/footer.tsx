"use client";

import Link from "next/link";
import { Mail, MapPin, PhoneCall, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";

export function Footer() {
  const [joined, setJoined] = useState(false);

  return (
    <footer className="mt-20 bg-[#123b43] text-white">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-[1.45fr_1fr_1fr_1.3fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <img src="/abc-logo.svg" alt="ABC General Hospital logo" className="h-11 w-11 rounded-2xl" />
            <div className="font-black">ABC General Hospital</div>
          </div>
          <p className="max-w-sm text-sm leading-7 text-slate-300">A patient-first general hospital in Dhanmondi, bringing coordinated specialist care, diagnostics and emergency services together.</p>
          <div className="mt-5 flex items-center gap-2 text-sm text-slate-300"><ShieldCheck size={18} /> Patient safety & privacy focused</div>
        </div>
        <div><h3 className="mb-4 font-bold">Explore</h3><div className="grid gap-3 text-sm text-slate-300"><Link className="transition hover:text-white" href="/about">About us</Link><Link className="transition hover:text-white" href="/departments">Departments</Link><Link className="transition hover:text-white" href="/doctors">Doctors</Link><Link className="transition hover:text-white" href="/services">Services</Link><Link className="transition hover:text-white" href="/patient-portal">Patient Portal</Link></div></div>
        <div><h3 className="mb-4 font-bold">Contact</h3><div className="grid gap-4 text-sm text-slate-300"><div className="flex gap-3"><MapPin size={18} className="shrink-0" />House 18, Road 7, Dhanmondi, Dhaka 1205</div><a href="tel:16333" className="flex gap-3 transition hover:text-white"><PhoneCall size={18} />16333</a><a href="mailto:care@abcgeneralhospital.example" className="flex gap-3 transition hover:text-white"><Mail size={18} />care@abcgeneralhospital.example</a></div></div>
        <div><h3 className="mb-4 font-bold">Health updates</h3><p className="text-sm leading-6 text-slate-300">Receive practical health education and hospital updates.</p><form className="mt-4 flex gap-2" onSubmit={(e: FormEvent<HTMLFormElement>) => { e.preventDefault(); setJoined(true); }}><input aria-label="Email" type="email" required placeholder="Your email" className="min-w-0 flex-1 rounded-xl bg-white px-3 py-3 text-sm text-slate-900 outline-none" /><button className="rounded-xl bg-[#d09a43] px-4 font-bold text-[#18333a]">{joined ? "Joined" : "Join"}</button></form></div>
      </div>
      <div className="border-t border-white/10"><div className="container-shell flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:justify-between"><span>© 2026 ABC General Hospital. Demo website architecture.</span><span>Medical credentials and regulatory registrations should be verified before production use.</span></div></div>
    </footer>
  );
}
