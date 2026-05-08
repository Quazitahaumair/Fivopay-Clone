import { PageShell } from "@/components/PageShell";
import { ShieldCheck, Sparkles, Heart, Users, Lightbulb } from "lucide-react";

const values = [
  { i: Lightbulb, t: "Innovation First", d: "We constantly push boundaries to deliver cutting-edge financial technology solutions." },
  { i: Heart, t: "Customer Centric", d: "Every decision we make is guided by how it benefits our customers and their end-users." },
  { i: ShieldCheck, t: "Transparency", d: "We believe in open communication, honest pricing, and clear documentation." },
  { i: Users, t: "Collaboration", d: "We work closely with our clients to understand their unique needs and challenges." },
];

const timeline = [
  { y: "2025", t: "Company Founded", d: "SAIKHLEARN & SCHOLAR NEXUS PRIVATE LIMITED established by CEO Amin Shaikh with a vision to transform banking." },
  { y: "2025", t: "First Product Launch", d: "Cooperative Management platform launched to serve financial cooperatives." },
  { y: "2025", t: "100+ Institutions", d: "Crossed milestone of 100 financial institutions trusting our platform." },
  { y: "2025", t: "Global Expansion", d: "Expanding services across multiple regions with localized solutions." },
];

export default function About() {
  return (
    <PageShell>
      <section className="px-6 py-16 max-w-6xl mx-auto text-center">
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary">Enterprise Security · Technology & Compliance</span>
        <h1 className="mt-4 font-serif-display text-5xl sm:text-6xl">About FivoPay</h1>
        <p className="mt-5 max-w-3xl mx-auto text-muted-foreground">
          FivoPay is a product of SAIKHLEARN & SCHOLAR NEXUS PRIVATE LIMITED. Making Banking Easier.
          We're on a mission to transform financial services with innovative technology solutions.
        </p>
        <blockquote className="mt-10 mx-auto max-w-3xl rounded-2xl bg-card border p-8 shadow-card font-serif-display text-2xl text-foreground/90 italic">
          "We specialize in secure, payment-driven business solutions—designing websites and mobile applications with banking-grade architecture."
        </blockquote>
      </section>

      <section className="px-6 py-12 max-w-7xl mx-auto grid gap-6 md:grid-cols-3">
        {[
          { t: "Software Infrastructure", d: "FivoPay is a mission-critical technology provider. We build and maintain the robust digital pipelines that power modern financial institutions with 99.9% availability." },
          { t: "Seamless Integration", d: "Our solutions are designed to integrate perfectly with global banking standards while providing local-first excellence in regulatory compliance." },
          { t: "Operational Model", d: "Infrastructure Only — Our platform provides the specialized technical frameworks and cloud-native software. We do not hold or manage customer funds directly. * Licensed Aggregators Only · Global Standard · PCI-DSS Ready Infrastructure" },
        ].map((c, i) => (
          <div key={c.t} className="rounded-2xl bg-card border p-6 shadow-card animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
            <Sparkles className="h-6 w-6 text-primary" />
            <h3 className="mt-3 text-lg font-semibold">{c.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
          </div>
        ))}
      </section>

      <section className="px-6 py-20 bg-soft-gradient">
        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl bg-card border p-8 shadow-card">
            <h3 className="font-serif-display text-3xl">Our Mission</h3>
            <p className="mt-4 text-muted-foreground">To empower financial institutions with cutting-edge technology that simplifies complex banking operations, enhances customer experience, and drives sustainable growth across all types of financial services.</p>
          </div>
          <div className="rounded-3xl bg-brand-gradient text-primary-foreground p-8 shadow-glow">
            <h3 className="font-serif-display text-3xl">Our Vision</h3>
            <p className="mt-4 text-white/90">To become the leading financial technology partner for institutions worldwide, setting new standards in banking innovation while maintaining the highest levels of security, compliance, and customer satisfaction.</p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif-display text-4xl sm:text-5xl">Our Values</h2>
          <p className="mt-3 text-muted-foreground">The principles that guide everything we do</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <div key={v.t} className="rounded-2xl bg-card border p-6 shadow-card hover:-translate-y-1 transition-transform animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
              <v.i className="h-6 w-6 text-primary" />
              <div className="mt-3 font-semibold">{v.t}</div>
              <p className="text-xs text-muted-foreground mt-1">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 bg-soft-gradient">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <h2 className="font-serif-display text-4xl sm:text-5xl">Our Journey</h2>
            <p className="mt-3 text-muted-foreground">Key milestones in our growth story</p>
          </div>
          <div className="mt-12 relative border-l-2 border-primary/30 pl-8 space-y-10">
            {timeline.map((m, i) => (
              <div key={i} className="relative animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
                <div className="absolute -left-[42px] top-1 h-5 w-5 rounded-full bg-brand-gradient ring-4 ring-background" />
                <span className="text-xs font-bold text-primary">{m.y}</span>
                <h4 className="mt-1 text-lg font-semibold">{m.t}</h4>
                <p className="text-sm text-muted-foreground mt-1">{m.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif-display text-4xl sm:text-5xl">Our Team</h2>
          <p className="mt-3 text-muted-foreground">The people behind FivoPay's success</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[
            { t: "Technology Team", s: "Engineering", d: "50+ engineers building the future of banking" },
            { t: "Customer Success", s: "Support", d: "24/7 dedicated support for all clients" },
          ].map((c) => (
            <div key={c.t} className="rounded-2xl bg-card border p-8 shadow-card">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">{c.s}</span>
              <h4 className="mt-2 text-xl font-bold">{c.t}</h4>
              <p className="text-sm text-muted-foreground mt-2">{c.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[["200+", "Institutions Served"], ["50+", "Team Members"], ["5+", "Countries"], ["24/7", "Support Available"]].map(([v, l]) => (
            <div key={l} className="rounded-2xl bg-brand-gradient text-primary-foreground p-6 text-center shadow-card">
              <div className="text-3xl font-bold">{v}</div>
              <div className="text-xs mt-1 text-white/80">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-4xl mx-auto rounded-3xl bg-card border p-12 text-center shadow-card">
          <h2 className="font-serif-display text-4xl">Join Our Journey</h2>
          <p className="mt-3 text-muted-foreground">Partner with us to transform your financial operations</p>
          <a href="/contact" className="mt-6 inline-flex rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold hover:opacity-90">Get in Touch</a>
        </div>
      </section>
    </PageShell>
  );
}
