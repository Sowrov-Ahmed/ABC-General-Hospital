import Link from "next/link";
import {
  Ambulance,
  ArrowRight,
  CalendarCheck,
  Clock3,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Stethoscope,
  UsersRound,
} from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { DepartmentGrid } from "@/components/department-grid";
import { DoctorCard } from "@/components/doctor-card";
import { doctors } from "@/lib/data";

const quickActions = [
  {
    title: "Book Appointment",
    text: "Choose a specialist",
    href: "/appointment",
    icon: CalendarCheck,
  },
  {
    title: "Emergency Care",
    text: "Available 24/7",
    href: "/emergency",
    icon: Ambulance,
  },
  {
    title: "Patient Portal",
    text: "Reports & packages",
    href: "/patient-portal",
    icon: ShieldCheck,
  },
  {
    title: "Find a Doctor",
    text: "Browse specialists",
    href: "/doctors",
    icon: Stethoscope,
  },
];

export default function Home() {
  return (
    <>
      {/* =========================================================
          HERO SECTION
      ========================================================= */}
      <section className="relative flex min-h-[calc(100svh-108px)] flex-col overflow-hidden bg-[#0c3d49] text-white">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=2200&q=90"
            alt="Hospital interior"
            className="h-full w-full object-cover"
          />

          {/* Main overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,38,46,.95)_0%,rgba(7,38,46,.84)_48%,rgba(7,38,46,.62)_100%)]" />

          {/* Bottom fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#082f39]/95 via-transparent to-[#082f39]/30" />
        </div>

        {/* Hero content */}
        <div className="container-shell relative flex flex-1 flex-col justify-center py-10 sm:py-12 lg:py-14">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <div className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#d8bd7a]">
              ABC General Hospital
            </div>

            {/* Main heading */}
            <h1 className="max-w-2xl text-5xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4rem]">
              Expert care.
              <br />
              <span className="text-[#e3bd76]">
                Advanced medicine.
              </span>
            </h1>

            {/* Concise description */}
            <p className="mt-5 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
              Specialist services, modern diagnostics, and 24/7
              emergency care.
            </p>

            {/* Main actions */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/appointment"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#d09a43] px-6 py-3.5 text-sm font-bold text-[#17373c] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ddb05f]"
              >
                <CalendarCheck size={17} />

                Book an appointment

                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <a
                href="tel:16333"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold backdrop-blur-md transition-all duration-200 hover:bg-white/15"
              >
                <PhoneCall size={17} />

                Emergency 16333
              </a>
            </div>

            {/* Supporting information */}
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-200">
              <span className="flex items-center gap-2">
                <Clock3 size={14} className="text-[#d8bd7a]" />
                Sat–Thu outpatient
              </span>

              <span className="flex items-center gap-2">
                <Ambulance size={14} className="text-[#d8bd7a]" />
                Emergency 24/7
              </span>

              <span className="flex items-center gap-2">
                <MapPin size={14} className="text-[#d8bd7a]" />
                Dhanmondi
              </span>
            </div>
          </div>

          {/* =====================================================
              COMPACT HOSPITAL METRICS
          ===================================================== */}
          <div className="mt-8 max-w-3xl">
            <div className="grid grid-cols-3 overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md">
              {/* Emergency */}
              <div className="px-3 py-3.5 text-center sm:px-5">
                <div className="text-xl font-black sm:text-2xl">
                  24/7
                </div>

                <div className="mt-0.5 text-[10px] text-slate-300 sm:text-xs">
                  Emergency
                </div>
              </div>

              {/* Departments */}
              <div className="border-x border-white/15 px-3 py-3.5 text-center sm:px-5">
                <div className="text-xl font-black sm:text-2xl">
                  8
                </div>

                <div className="mt-0.5 text-[10px] text-slate-300 sm:text-xs">
                  Departments
                </div>
              </div>

              {/* Specialists */}
              <div className="px-3 py-3.5 text-center sm:px-5">
                <div className="text-xl font-black sm:text-2xl">
                  6+
                </div>

                <div className="mt-0.5 text-[10px] text-slate-300 sm:text-xs">
                  Specialists
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =======================================================
            QUICK ACTIONS
        ======================================================= */}
        <div className="container-shell relative pb-6 sm:pb-7">
          <div className="grid overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl sm:grid-cols-2 lg:grid-cols-4">
            {quickActions.map(
              ({ title, text, href, icon: Icon }, index) => (
                <Link
                  key={href}
                  href={href}
                  className={`group flex min-h-[74px] items-center gap-3 px-4 py-3.5 text-[#17373c] transition-all duration-200 hover:bg-[#f2f8f6] ${
                    index < 3
                      ? "border-b sm:border-r lg:border-b-0"
                      : ""
                  }`}
                >
                  {/* Icon */}
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eaf7f5] text-[#0e6b62] transition-all duration-200 group-hover:bg-[#0e6b62] group-hover:text-white">
                    <Icon size={19} />
                  </span>

                  {/* Text */}
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-black sm:text-sm">
                      {title}
                    </span>

                    <span className="mt-0.5 block text-[11px] text-slate-500">
                      {text}
                    </span>
                  </span>

                  {/* Arrow */}
                  <ArrowRight
                    size={15}
                    className="ml-auto shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#0e6b62]"
                  />
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* =========================================================
          CARE PATHWAYS
      ========================================================= */}
      <section className="container-shell py-16 sm:py-20">
        <SectionHeading
          eyebrow="Care, connected"
          title="One hospital. Multiple pathways to better care."
          text="From your first consultation to diagnostics and follow-up, our service model is designed to reduce friction and keep clinical decisions connected."
        />

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {/* Card 1 */}
          <div className="card p-7 transition duration-200 hover:-translate-y-1">
            <CalendarCheck className="text-[#0e6b62]" />

            <h3 className="mt-5 text-xl font-black">
              Book with confidence
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Choose a specialty, physician and preferred visit time
              from one simple booking flow.
            </p>
          </div>

          {/* Card 2 */}
          <div className="card p-7 transition duration-200 hover:-translate-y-1">
            <Stethoscope className="text-[#0e6b62]" />

            <h3 className="mt-5 text-xl font-black">
              Specialist-led care
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Find physicians by clinical department and review their
              consultation information.
            </p>
          </div>

          {/* Card 3 */}
          <div className="card p-7 transition duration-200 hover:-translate-y-1">
            <UsersRound className="text-[#0e6b62]" />

            <h3 className="mt-5 text-xl font-black">
              Patient-centered support
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Our coordination team helps patients understand
              appointments, diagnostics and next steps.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          DEPARTMENTS
      ========================================================= */}
      <section className="bg-[#f4f8f6] py-16 sm:py-20">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Centers of excellence"
            title="Find the right department"
            text="Explore focused clinical services across common and complex health needs."
          />

          <div className="mt-8">
            <DepartmentGrid />
          </div>
        </div>
      </section>

      {/* =========================================================
          DOCTORS
      ========================================================= */}
      <section className="container-shell py-16 sm:py-20">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Specialist directory"
            title="Meet our specialists"
            text="Illustrative directory data is used in this demo; clinical credentials should be verified before production."
          />

          <Link
            href="/doctors"
            className="flex items-center gap-2 font-bold text-[#0e6b62] transition hover:gap-3"
          >
            View all doctors
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {doctors.slice(0, 3).map((doctor) => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
            />
          ))}
        </div>
      </section>

      {/* =========================================================
          EMERGENCY CTA
      ========================================================= */}
      <section className="container-shell pb-16 sm:pb-20">
        <div className="overflow-hidden rounded-[2rem] bg-[#123b43] p-7 text-white sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            {/* Text */}
            <div>
              <div className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-[#d8bd7a]">
                Emergency support
              </div>

              <h2 className="text-3xl font-black">
                Need urgent medical attention?
              </h2>

              <p className="mt-3 max-w-2xl leading-7 text-slate-300">
                For serious or rapidly worsening symptoms, call the
                hospital hotline or proceed directly to the Emergency
                Department. Do not wait for an online appointment.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href="tel:16333"
                className="flex items-center justify-center gap-2 rounded-full bg-[#d09a43] px-6 py-3.5 font-black text-[#17373c] transition hover:bg-[#ddb05f]"
              >
                <PhoneCall size={18} />
                Call 16333
              </a>

              <Link
                href="/emergency"
                className="flex items-center justify-center rounded-full border border-white/20 px-6 py-3.5 font-bold transition hover:bg-white/10"
              >
                Emergency information
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}