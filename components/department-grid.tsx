import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { departments } from "@/lib/data";

export function DepartmentGrid() {
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {departments.map((d) => <Link key={d.slug} href={`/departments/${d.slug}`} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_10px_30px_rgba(15,47,63,.05)] transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-36 overflow-hidden"><img src={d.image} alt={d.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-[#092f49]/70 to-transparent" /></div>
      <div className={`bg-gradient-to-br ${d.accent} p-6`}><h3 className="text-xl font-black text-[#092f49]">{d.name}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{d.description}</p><div className="mt-5 flex items-center gap-2 text-sm font-bold text-[#0e6b62]">Explore care <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></div></div>
    </Link>)}
  </div>;
}
