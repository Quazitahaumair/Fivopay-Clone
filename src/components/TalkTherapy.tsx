import { DashboardPhoneAuto } from "./DashboardPhone";

export function TalkTherapy() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[oklch(0.55_0.06_180)] via-[oklch(0.62_0.05_140)] to-[oklch(0.45_0.04_240)] px-6 py-24">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-radial from-white/5 to-transparent blob opacity-30" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-radial from-white/5 to-transparent blob opacity-30" style={{ animationDelay: "-4s" }} />
      </div>
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center relative z-10">
        <div className="text-white animate-fade-in-up">
          <p className="mb-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-white/85 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Registered Fintech Solutions Provider
          </p>
          <h2 className="font-serif-display text-5xl leading-[1.05] sm:text-6xl">
            Complete Financial Solutions
            <br />
            <span className="text-gradient">For Modern Banking.</span>
          </h2>
          <p className="mt-6 max-w-md text-base text-white/85">
            From Cooperative Societies to Core Banking and Ethical Finance —
            comprehensive SaaS solutions for all financial institutions.
            Making Banking Easier.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/products" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[oklch(0.18_0.01_270)] shadow-lg hover-lift hover-glow group">
              Explore Products <span className="inline-block ml-1 group-hover:translate-x-1 transition-transform">→</span>
            </a>
            <a href="/contact" className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 hover-lift transition-all group">
              Schedule Demo <span className="inline-block ml-1 group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/80">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm">
              <span className="text-emerald-400">🔒</span> Bank-Level Security
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm">
              <span className="text-amber-400">⚡</span> 99.9% Uptime SLA
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm">
              <span className="text-blue-400">🛟</span> 24/7 Support
            </span>
          </div>
        </div>

        <div className="flex justify-center md:justify-end animate-fade-in-up" style={{ animationDelay: "200ms" }}>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-radial from-white/20 to-transparent blur-3xl animate-glow-pulse" />
            <DashboardPhoneAuto />
          </div>
        </div>
      </div>
    </section>
  );
}
