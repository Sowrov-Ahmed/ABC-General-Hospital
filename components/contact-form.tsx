"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={submit} className="rounded-[2rem] border border-[#e5e3da] bg-white p-6 shadow-[0_18px_55px_rgba(32,55,52,.07)] sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-[#183b3d]">
          Full Name
          <input required name="name" className="h-12 rounded-xl border border-[#dfe5df] bg-[#fafbf8] px-4 outline-none transition focus:border-[#0e6b62] focus:ring-4 focus:ring-[#0e6b62]/10" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-[#183b3d]">
          Email Address
          <input required type="email" name="email" className="h-12 rounded-xl border border-[#dfe5df] bg-[#fafbf8] px-4 outline-none transition focus:border-[#0e6b62] focus:ring-4 focus:ring-[#0e6b62]/10" />
        </label>
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-[#183b3d]">
          Phone Number
          <input name="phone" type="tel" className="h-12 rounded-xl border border-[#dfe5df] bg-[#fafbf8] px-4 outline-none transition focus:border-[#0e6b62] focus:ring-4 focus:ring-[#0e6b62]/10" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-[#183b3d]">
          Subject
          <select name="subject" className="h-12 rounded-xl border border-[#dfe5df] bg-[#fafbf8] px-4 outline-none transition focus:border-[#0e6b62] focus:ring-4 focus:ring-[#0e6b62]/10">
            <option>General inquiry</option>
            <option>Appointment support</option>
            <option>Diagnostics</option>
            <option>Patient services</option>
          </select>
        </label>
      </div>
      <label className="mt-5 grid gap-2 text-sm font-bold text-[#183b3d]">
        Message
        <textarea required name="message" rows={5} className="resize-y rounded-xl border border-[#dfe5df] bg-[#fafbf8] px-4 py-3 outline-none transition focus:border-[#0e6b62] focus:ring-4 focus:ring-[#0e6b62]/10" />
      </label>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-slate-500">For urgent medical concerns, please call 16333 or use the Emergency Department instead of this form.</p>
        <button className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#d09a43] px-6 py-3.5 text-sm font-black text-[#18333a] transition hover:-translate-y-0.5 hover:bg-[#c58e37]">
          {sent ? "Message received" : "Send Message"} <Send size={16} />
        </button>
      </div>
      {sent && <div className="mt-4 rounded-xl bg-[#eaf7f5] px-4 py-3 text-sm font-semibold text-[#0e6b62]">Thank you. This demo form has recorded the interaction locally; it does not transmit patient data.</div>}
    </form>
  );
}
