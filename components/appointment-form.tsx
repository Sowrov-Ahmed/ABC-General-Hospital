"use client";
import { FormEvent, useMemo, useState } from "react";
import { CheckCircle2, Copy, ShieldCheck } from "lucide-react";
import { doctors, departments, packages } from "@/lib/data";

export function AppointmentForm() {
  const [mode, setMode] = useState<"doctor"|"package">("doctor");
  const [ref, setRef] = useState("");
  const [copied, setCopied] = useState(false);
  const [department, setDepartment] = useState("");
  const filteredDoctors = useMemo(() => doctors.filter(d => !department || d.department === department), [department]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const code = `ABC-${new Date().getFullYear()}-${Math.random().toString(36).slice(2,8).toUpperCase()}`;
    setRef(code);
  }
  function copy() { navigator.clipboard?.writeText(ref); setCopied(true); setTimeout(()=>setCopied(false), 1500); }

  if (ref) return <div className="card mx-auto max-w-2xl p-8 text-center sm:p-12"><div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600"><CheckCircle2 size={34}/></div><h2 className="mt-5 text-3xl font-black text-[#092f49]">Request received</h2><p className="mt-3 leading-7 text-slate-600">Your appointment request has been generated. Please keep this reference for confirmation with our patient coordination team.</p><div className="mx-auto mt-7 flex max-w-sm items-center justify-between rounded-2xl bg-slate-50 p-4"><strong className="font-mono text-lg">{ref}</strong><button onClick={copy} className="rounded-lg border p-2">{copied ? <CheckCircle2 size={18}/> : <Copy size={18}/>}</button></div><p className="mt-5 text-xs text-slate-500">This demo does not create a clinical record or guarantee a slot. Confirmation is required.</p><button onClick={()=>setRef("")} className="mt-7 font-bold text-[#087ea4]">Create another request</button></div>;

  return <form onSubmit={submit} className="card p-6 sm:p-8">
    <div className="mb-7 flex rounded-xl bg-slate-100 p-1"><button type="button" onClick={()=>setMode("doctor")} className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-bold ${mode==="doctor"?"bg-white shadow-sm":""}`}>Specialist appointment</button><button type="button" onClick={()=>setMode("package")} className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-bold ${mode==="package"?"bg-white shadow-sm":""}`}>Health checkup</button></div>
    <div className="grid gap-5 md:grid-cols-2">
      <label className="text-sm font-bold">Patient name<input required name="name" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#087ea4]" placeholder="Full name"/></label>
      <label className="text-sm font-bold">Mobile number<input required type="tel" name="phone" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#087ea4]" placeholder="+880 1XXXXXXXXX"/></label>
      {mode==="doctor" ? <>
        <label className="text-sm font-bold">Department<select value={department} onChange={e=>setDepartment(e.target.value)} required className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3"><option value="">Choose department</option>{departments.map(d=><option key={d.slug}>{d.name}</option>)}</select></label>
        <label className="text-sm font-bold">Physician<select required className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3"><option value="">Choose physician</option>{filteredDoctors.map(d=><option key={d.id} value={d.id}>{d.name} — {d.specialty}</option>)}</select></label>
      </> : <label className="text-sm font-bold md:col-span-2">Checkup package<select required className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3"><option value="">Choose package</option>{packages.map(p=><option key={p.name}>{p.name} — ৳{p.price.toLocaleString()}</option>)}</select></label>}
      <label className="text-sm font-bold">Preferred date<input required type="date" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"/></label>
      <label className="text-sm font-bold">Preferred time<select required className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3"><option value="">Choose time</option><option>3:00–4:00 PM</option><option>4:00–5:00 PM</option><option>5:00–6:00 PM</option><option>6:00–7:00 PM</option><option>7:00–8:00 PM</option></select></label>
      <label className="text-sm font-bold md:col-span-2">Reason for visit<textarea name="reason" rows={4} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#087ea4]" placeholder="Briefly describe the reason for consultation"/></label>
    </div>
    <div className="mt-6 flex gap-3 rounded-2xl bg-cyan-50 p-4 text-xs leading-5 text-slate-600"><ShieldCheck className="shrink-0 text-[#087ea4]" size={18}/> Do not enter sensitive emergency information here. For urgent symptoms, call 16333 or go directly to Emergency.</div>
    <button className="mt-6 w-full rounded-xl bg-[#087ea4] px-5 py-4 font-black text-white shadow-lg shadow-cyan-900/10 hover:bg-[#066d8e]">Submit appointment request</button>
  </form>
}
