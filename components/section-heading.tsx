export function SectionHeading({ eyebrow, title, text, center=false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
    <div className="mb-3 text-xs font-black uppercase tracking-[.18em] text-[#087ea4]">{eyebrow}</div>
    <h2 className="text-3xl font-black tracking-tight text-[#092f49] sm:text-4xl">{title}</h2>
    {text && <p className="mt-4 leading-7 text-slate-600">{text}</p>}
  </div>
}
