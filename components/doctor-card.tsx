import Link from "next/link";
import { CalendarDays, Clock3, Star } from "lucide-react";
import type { Doctor } from "@/lib/data";

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
    <div className="relative h-56 overflow-hidden bg-slate-100"><img src={doctor.image} alt={doctor.name} className="h-full w-full object-cover"/><div className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#087ea4]">{doctor.department}</div></div>
    <div className="p-5">
      <div className="flex items-start justify-between gap-3"><div><h3 className="font-black text-[#092f49]">{doctor.name}</h3><p className="mt-1 text-sm text-[#087ea4]">{doctor.specialty}</p></div><div className="flex items-center gap-1 text-sm font-bold"><Star size={15} className="fill-amber-400 text-amber-400"/>{doctor.rating}</div></div>
      <p className="mt-3 text-xs leading-5 text-slate-500">{doctor.credentials}</p>
      <div className="mt-4 grid gap-2 text-xs text-slate-600"><span className="flex items-center gap-2"><Clock3 size={15}/> {doctor.availability}</span><span className="font-semibold">Consultation fee: ৳{doctor.fee.toLocaleString()}</span></div>
      <Link href={`/appointment?doctor=${doctor.id}`} className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#092f49] px-4 py-3 text-sm font-bold text-white hover:bg-[#087ea4]"><CalendarDays size={16}/> View & book slots</Link>
    </div>
  </article>
}
