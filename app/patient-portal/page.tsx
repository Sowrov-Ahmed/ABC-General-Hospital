import Link from "next/link";
import { ArrowRight, FileText, LockKeyhole, ReceiptText } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { packages } from "@/lib/data";

export default function PatientPortal() {
  return (
    <div className="container-shell py-16">
      <SectionHeading
        eyebrow="Patient portal & diagnostics"
        title="Your care information, organized."
        text="A secure portal can help patients access appointments, reports and billing information. This demo shows the experience without storing personal health information."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <div className="card p-7">
          <LockKeyhole className="text-[#0e6b62]" />
          <h2 className="mt-5 text-xl font-black">Secure access</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Use your verified patient credentials to access protected information.</p>
        </div>
        <div className="card p-7">
          <FileText className="text-[#0e6b62]" />
          <h2 className="mt-5 text-xl font-black">Diagnostic reports</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">View finalized laboratory and imaging reports when released by the care team.</p>
        </div>
        <div className="card p-7">
          <ReceiptText className="text-[#0e6b62]" />
          <h2 className="mt-5 text-xl font-black">Appointments & billing</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Review upcoming visits and available billing information.</p>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-black">Preventive health packages</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {packages.map((pkg) => (
            <div key={pkg.name} className="card flex flex-col justify-between p-7">
              <div>
                <h3 className="text-xl font-black">{pkg.name}</h3>
                <div className="mt-2 text-2xl font-black text-[#0e6b62]">৳{pkg.price.toLocaleString()}</div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{pkg.details}</p>
              </div>
              <Link href="/appointment" className="mt-6 flex items-center gap-2 text-sm font-black text-[#0e6b62]">
                Book this package <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
