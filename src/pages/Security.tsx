import { PageShell } from "@/components/PageShell";
import { Award, ShieldCheck, FileCheck, Globe, Lock, KeyRound, Activity, Server, UserCog, Wifi, Check } from "lucide-react";

const certs = [
  { i: Award, t: "PCI DSS Level 1", d: "Highest level of payment card security certification" },
  { i: ShieldCheck, t: "ISO 27001", d: "International standard for information security management" },
  { i: FileCheck, t: "SOC 2 Type II", d: "Comprehensive audit of security, availability & confidentiality" },
  { i: Globe, t: "GDPR Compliant", d: "Full compliance with EU data protection regulations" },
];

const features = [
  { i: Lock, t: "AES-256 Encryption", d: "Military-grade encryption for all data at rest and in transit. Your sensitive information is protected with the strongest encryption standards." },
  { i: KeyRound, t: "Multi-Factor Authentication", d: "Advanced MFA options including biometrics, OTP, and hardware tokens to ensure only authorized access to your systems." },
  { i: Activity, t: "Real-Time Fraud Detection", d: "AI-powered monitoring systems detect and prevent fraudulent activities in real-time, protecting your institution and customers." },
  { i: Server, t: "Secure Data Centers", d: "Tier-4 data centers with physical security, redundant power, and climate control. Geographic distribution for disaster recovery." },
  { i: UserCog, t: "Access Control", d: "Role-based access control with granular permissions. Complete audit trails for all user activities and system changes." },
  { i: Wifi, t: "Infrastructure Security", d: "Regular penetration testing, vulnerability assessments, and continuous monitoring. DDoS protection and WAF included." },
];

const compliance = [
  "Regular third-party security audits",
  "Automated compliance monitoring",
  "Data residency options",
  "Privacy by design principles",
  "Incident response protocols",
  "Security awareness training",
  "Vendor security assessments",
  "Business continuity planning",
];

export default function Security() {
  return (
    <PageShell>
      <section className="px-6 py-16 max-w-5xl mx-auto text-center">
        <h1 className="font-serif-display text-5xl sm:text-6xl">Enterprise-Grade Security</h1>
        <p className="mt-5 text-muted-foreground">Your data protection is our top priority. We implement multiple layers of security to ensure your financial data remains safe and compliant.</p>
      </section>

      <section className="px-6 py-12 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif-display text-4xl">Industry Certifications</h2>
          <p className="mt-3 text-muted-foreground">We maintain the highest security certifications in the industry</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certs.map((c, i) => (
            <div key={c.t} className="rounded-2xl bg-card border p-6 shadow-card hover:-translate-y-1 transition-transform animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
              <c.i className="h-7 w-7 text-primary" />
              <div className="mt-3 font-semibold">{c.t}</div>
              <p className="text-xs text-muted-foreground mt-1">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 bg-soft-gradient">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif-display text-4xl sm:text-5xl">Security Features</h2>
            <p className="mt-3 text-muted-foreground">Comprehensive security measures to protect your institution</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <div key={f.t} className="rounded-2xl bg-card border p-7 shadow-card animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient text-primary-foreground"><f.i className="h-6 w-6" /></div>
                <h3 className="mt-4 text-lg font-semibold">{f.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 max-w-7xl mx-auto grid gap-12 lg:grid-cols-2 items-center">
        <div>
          <h2 className="font-serif-display text-4xl sm:text-5xl">Compliance & Governance</h2>
          <p className="mt-4 text-muted-foreground">We maintain rigorous compliance standards and governance practices to ensure your institution meets all regulatory requirements. Our platform is designed with compliance built-in, not bolted-on.</p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {compliance.map((c) => (
              <li key={c} className="flex items-start gap-2 text-sm"><Check className="h-4 w-4 text-primary mt-0.5" /> {c}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-brand-gradient text-primary-foreground p-8 shadow-glow">
          <h3 className="font-serif-display text-2xl">24/7 Security Operations</h3>
          <p className="text-white/80 text-sm mt-1">Continuous monitoring</p>
          <ul className="mt-6 space-y-3 text-sm">
            {[["Threat Detection", "Active"], ["DDoS Protection", "Active"], ["Encryption Status", "AES-256"], ["Last Audit", "Jan 2025"]].map(([k, v]) => (
              <li key={k} className="flex items-center justify-between border-b border-white/15 pb-2">
                <span>{k}</span>
                <span className="rounded-full bg-white/15 px-3 py-0.5 text-xs font-semibold">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-4xl mx-auto rounded-3xl bg-card border p-12 text-center shadow-card">
          <h2 className="font-serif-display text-4xl">Questions About Security?</h2>
          <p className="mt-3 text-muted-foreground">Our security team is ready to discuss your specific requirements</p>
          <a href="/contact" className="mt-6 inline-flex rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold">Contact Security Team</a>
        </div>
      </section>
    </PageShell>
  );
}
