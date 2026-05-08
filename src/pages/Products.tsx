import { PageShell } from "@/components/PageShell";
import { Check, ArrowRight, Layers, BarChart3, Bell, Globe, Smartphone, Code2, ShieldCheck, Zap } from "lucide-react";

const productList = [
  {
    title: "Cooperative Management",
    sub: "Complete society operations and member management",
    desc: "Comprehensive financial cooperative society management with member services, share management, dividend distribution, and complete loan processing capabilities.",
    items: [
      "Member registration & KYC management",
      "Share capital tracking & management",
      "Automated dividend calculation",
      "Loan origination & processing",
      "Multi-tier approval workflows",
      "Document management system",
      "SMS & email notifications",
      "Financial reporting & analytics",
    ],
  },
  {
    title: "Ethical Banking",
    sub: "Sharia-compliant banking solutions",
    desc: "Complete Islamic banking solution with profit-sharing accounts, Qard Hasan loans, automated Zakat calculations, and full Sharia compliance monitoring.",
    items: [
      "Mudarabah & Musharakah accounts",
      "Qard Hasan loan management",
      "Automated Zakat calculations",
      "Profit & loss sharing automation",
      "Sharia compliance monitoring",
      "Investment products",
      "Halal portfolio management",
      "Fatwa management system",
    ],
  },
  {
    title: "Core Banking Platform",
    sub: "Enterprise-grade banking infrastructure",
    desc: "Full-featured core banking system with payments, lending, multi-branch support, real-time transaction processing, and comprehensive reporting.",
    items: [
      "Real-time transaction processing",
      "Multi-branch & multi-currency",
      "Payment gateway integration",
      "Lending & credit management",
      "Interest calculation engine",
      "Regulatory reporting",
      "ATM & card management",
      "Mobile & internet banking",
    ],
  },
  {
    title: "Employee Credit Cooperatives",
    sub: "Specialized financial societies for workplace banking",
    desc: "Comprehensive banking solutions tailored for employee credit societies across manufacturing, defence, and government sectors. Easy access to diversified loan products and member benefits.",
    items: [
      "Emergency & Medical Loans",
      "Short & Long Term Lending",
      "Share Purchase Facilities",
      "Manufacturing Sector Solutions",
      "Defence Personnel Benefits",
      "Government Employee Schemes",
    ],
  },
];

const capabilities = [
  { i: Layers, t: "Multi-Tenant", d: "Serve multiple institutions from a single platform" },
  { i: BarChart3, t: "Advanced Analytics", d: "Real-time dashboards and custom reports" },
  { i: Bell, t: "Smart Notifications", d: "Automated alerts via SMS, email, and push" },
  { i: Globe, t: "Multi-Language", d: "Support for regional languages and currencies" },
  { i: Smartphone, t: "Mobile-First", d: "Native mobile apps for iOS and Android" },
  { i: Code2, t: "API Integration", d: "RESTful APIs for third-party integration" },
  { i: ShieldCheck, t: "Compliance Ready", d: "Built-in regulatory compliance tools" },
  { i: Zap, t: "Payment Rails", d: "UPI, IMPS, NEFT, RTGS integration" },
];

const packages = [
  {
    name: "Starter",
    desc: "Perfect for small cooperative societies looking to digitize their operations.",
    items: ["Up to 100 members", "Basic loan processing", "Email support", "Standard reporting", "Digital Passbook", "SMS Alerts", "Basic KYC Verification"],
    popular: false,
  },
  {
    name: "Professional",
    desc: "Ideal for growing institutions requiring advanced automation and analytics.",
    items: ["Unlimited members", "Advanced analytics", "Priority support", "API access", "Mobile App for Members", "Bulk Payment Processing", "Automated Dividend Distribution", "Audit Trail & Logs"],
    popular: true,
  },
  {
    name: "Enterprise",
    desc: "For large scale banking operations needing full customization and security.",
    items: ["Multi-branch support", "Dedicated account manager", "Custom integrations", "24/7 priority support", "White-label Solution", "AI-powered Risk Assessment", "On-premise Deployment", "Compliance Automation"],
    popular: false,
  },
];

export default function Products() {
  return (
    <PageShell>
      <section className="px-6 py-16 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto animate-fade-in-up">
          <h1 className="font-serif-display text-5xl sm:text-6xl">Our Products</h1>
          <p className="mt-4 text-muted-foreground">Comprehensive financial solutions designed for modern banking institutions. Choose the platform that fits your needs.</p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {productList.map((p, i) => (
            <article key={p.title} className="rounded-3xl bg-card border p-8 shadow-card animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
              <h2 className="text-2xl font-bold">{p.title}</h2>
              <p className="text-sm text-primary mt-1">{p.sub}</p>
              <p className="mt-4 text-sm text-muted-foreground">{p.desc}</p>
              <a href="/contact" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">Request Demo <ArrowRight className="h-4 w-4" /></a>
              <div className="mt-6 border-t pt-5">
                <h4 className="text-sm font-semibold mb-3">Key Features</h4>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-start gap-2 text-sm"><Check className="h-4 w-4 text-primary mt-0.5" /> {it}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 bg-soft-gradient">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif-display text-4xl sm:text-5xl">Platform Capabilities</h2>
            <p className="mt-3 text-muted-foreground">All products come with enterprise-grade features built-in</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c, i) => (
              <div key={c.t} className="rounded-2xl bg-card border p-6 shadow-card hover:-translate-y-1 transition-transform animate-fade-in-up" style={{ animationDelay: `${i * 50}ms` }}>
                <c.i className="h-6 w-6 text-primary" />
                <div className="mt-3 font-semibold">{c.t}</div>
                <div className="text-xs text-muted-foreground mt-1">{c.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif-display text-4xl sm:text-5xl">Our Packages</h2>
          <p className="mt-3 text-muted-foreground">Choose the plan that's right for your business. Contact us for detailed pricing.</p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {packages.map((p, i) => (
            <div
              key={p.name}
              className={`relative rounded-3xl border p-8 shadow-card animate-fade-in-up transition-transform hover:-translate-y-1 ${p.popular ? "bg-brand-gradient text-primary-foreground border-transparent shadow-glow scale-[1.02]" : "bg-card"}`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {p.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">Most Popular</span>}
              <h3 className="text-2xl font-bold">{p.name}</h3>
              <p className={`mt-2 text-sm ${p.popular ? "text-white/85" : "text-muted-foreground"}`}>{p.desc}</p>
              <ul className="mt-6 space-y-2">
                {p.items.map((it) => (
                  <li key={it} className="flex items-start gap-2 text-sm"><Check className={`h-4 w-4 mt-0.5 ${p.popular ? "text-white" : "text-primary"}`} /> {it}</li>
                ))}
              </ul>
              <a href="/contact" className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold ${p.popular ? "bg-white text-primary" : "bg-primary text-primary-foreground hover:opacity-90"}`}>Get Started</a>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-muted-foreground mt-6">Enterprise plans are customized based on specific requirements.</p>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-5xl mx-auto rounded-3xl bg-brand-gradient text-primary-foreground p-12 text-center shadow-glow">
          <h2 className="font-serif-display text-4xl">Ready to Get Started?</h2>
          <p className="mt-3 text-white/85">Schedule a personalized demo to see how our products can transform your operations.</p>
          <a href="/contact" className="mt-6 inline-flex rounded-full bg-white text-primary px-6 py-3 text-sm font-semibold">Schedule Demo</a>
        </div>
      </section>
    </PageShell>
  );
}
