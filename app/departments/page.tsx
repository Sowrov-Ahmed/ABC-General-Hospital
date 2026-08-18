import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { DepartmentGrid } from "@/components/department-grid";
import { SectionHeading } from "@/components/section-heading";
import { departments } from "@/lib/data";

export default function Departments() {
  return <div className="bg-white">
    <section className="container-shell py-14 sm:py-18">
      <div className="grid items-end gap-8 lg:grid-cols-[1fr_.75fr]">
        <SectionHeading eyebrow="Clinical departments" title="Focused care for every stage of your health journey." text="Explore our core departments and find the specialist pathway that fits your needs." />
        <div className="rounded-3xl bg-[#eaf7f5] p-6 text-sm leading-6 text-[#28565a]"><div className="flex items-center gap-2 font-black text-[#0e6b62]"><BadgeCheck size={18} /> Coordinated specialist pathways</div><p className="mt-2">Departments are designed to connect consultation, diagnostics and follow-up around the patient rather than separate services.</p></div>
      </div>
    </section>

    <section className="container-shell pb-16"><div className="relative overflow-hidden rounded-[2rem] bg-[#0d4a50] shadow-xl"><img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1800&q=90" alt="Clinician speaking with a patient" className="h-[330px] w-full object-cover opacity-65" /><div className="absolute inset-0 bg-gradient-to-r from-[#0d4a50] via-[#0d4a50]/75 to-transparent" /><div className="absolute inset-0 flex items-center"><div className="max-w-2xl px-7 text-white sm:px-12"><div className="text-xs font-black uppercase tracking-[.18em] text-[#d8bd7a]">Clinical excellence</div><h2 className="mt-3 text-3xl font-black sm:text-4xl">Specialist teams working as one care network.</h2><p className="mt-4 leading-7 text-slate-200">Our department model is built around clear referrals, appropriate investigations and communication between clinical teams.</p></div></div></div></section>

    <section className="container-shell pb-20"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{departments.map((d) => <Link key={d.slug} href={`/departments/${d.slug}`} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_10px_35px_rgba(15,47,63,.06)] transition duration-300 hover:-translate-y-1 hover:shadow-xl"><div className="relative h-40 overflow-hidden"><img src={d.image} alt={d.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-[#092f49]/65 to-transparent" /></div><div className={`bg-gradient-to-br ${d.accent} p-6`}><h3 className="text-xl font-black text-[#092f49]">{d.name}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{d.description}</p><div className="mt-5 flex items-center gap-2 text-sm font-bold text-[#0e6b62]">Explore care <ArrowRight size={16} className="transition group-hover:translate-x-1" /></div></div></Link>)}</div></section>
  </div>;
}
