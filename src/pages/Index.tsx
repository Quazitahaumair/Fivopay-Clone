import React from "react";
import { TrendingUp, Users, Clock, Shield, Activity, Sparkles, CreditCard, Briefcase, Check, ArrowRight, Lock, ShieldCheck, Award, KeyRound } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { CleoHero } from "@/components/CleoHero";
import { BankingServiceCards } from "@/components/BankingServiceCards";
import { ScrollProgress, BackToTop } from "@/components/ScrollProgress";
import { Stats3DObject } from "@/components/Stats3DObject";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { Security3DObject } from "@/components/Security3DObject";

// Section-specific unique animations

const stats = [
  { label: "Total Transactions", value: "₹12.5Cr", delta: "+12.5%", up: true, icon: TrendingUp },
  { label: "Active Accounts", value: "24,580", delta: "+8.2%", up: true, icon: Users },
  { label: "Processing Time", value: "0.3s", delta: "-15%", up: false, icon: Clock },
  { label: "PCI DSS", value: "Level 1", delta: "Certified", up: true, icon: Shield },
  { label: "Daily Transactions", value: "500k+", delta: "Processed", up: true, icon: Activity },
];

const products = [
  {
    icon: Users,
    title: "Cooperative Management",
    desc: "Complete financial cooperative society management with member services, share management, and dividend distribution.",
    items: ["Member Management", "Share Tracking", "Dividend Automation", "Loan Processing"],
  },
  {
    icon: Sparkles,
    title: "Ethical Banking",
    desc: "Sharia-compliant banking solutions with profit-sharing, Qard Hasan loans, and automated Zakat calculations.",
    items: ["Profit Sharing", "Qard Hasan", "Zakat Automation", "Compliance Tools"],
  },
  {
    icon: CreditCard,
    title: "Core Banking Platform",
    desc: "Complete banking solution with payments, lending, multi-branch support, and real-time transaction processing.",
    items: ["Payment Gateway", "Multi-Branch", "Real-time Processing", "Lending Module"],
  },
  {
    icon: Briefcase,
    title: "Employee Credit Cooperatives",
    desc: "Specialized banking for manufacturing, defence, and government employees with flexible loan options.",
    items: ["Sector-specific Loans", "Medical & Emergency", "Share Purchase", "Benefit Automation"],
  },
];

const trustStats = [
  { v: "99.9%", l: "Uptime SLA", s: "Guaranteed reliability" },
  { v: "500k", l: "Transactions/day", s: "Processed daily" },
  { v: "98%", l: "Client Retention", s: "Customer satisfaction" },
  { v: "200+", l: "Institutions", s: "Trust our platform" },
];

const securityBadges = [
  { icon: Award, tag: "Certified", title: "PCI DSS", sub: "Level 1 Certified" },
  { icon: ShieldCheck, tag: "Verified", title: "ISO 27001", sub: "Information Security" },
  { icon: Lock, tag: "Protected", title: "SOC 2 Type II", sub: "Audited & Compliant" },
  { icon: KeyRound, tag: "Active", title: "AES-256", sub: "Military-grade Encryption" },
];

const securityFeatures = [
  "Multi-factor Authentication",
  "Real-time Fraud Detection",
  "End-to-end Encryption",
  "Regular Security Audits",
  "Compliance Monitoring",
  "24/7 Security Operations",
];

export default function Index() {
  return (
    <div className="bg-background text-foreground">
      <ScrollProgress />
      <h1 className="sr-only">FivoPay — Complete Financial Solutions for Modern Banking</h1>
      <CleoHero />

      {/* Stats strip */}
      <section className="bg-background py-16 px-6 relative overflow-hidden">
        <div className="mx-auto max-w-7xl grid gap-4 sm:grid-cols-2 lg:grid-cols-5 relative z-10">
          {stats.map((s, i) => (
            <div key={s.label} className="group rounded-2xl bg-card border p-5 shadow-card hover-lift hover-glow cursor-pointer h-full">
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 group-hover:scale-110 transition-transform duration-300">
                  <s.icon className="h-5 w-5 text-primary" />
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${s.up ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>{s.delta}</span>
              </div>
              <div className="mt-3 text-2xl font-bold tracking-tight text-gradient-teal">
                {s.value}
              </div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      
      {/* How FivoPay Works Section */}
      <HowItWorksSection />

      
      {/* Banking Service Cards */}
      <section id="banking-services" className="py-20 px-6 relative overflow-hidden">
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif-display font-bold text-3xl md:text-4xl text-gray-900">
              Everything You Need in <span className="text-[hsl(var(--brand-blue))]">One Platform</span>
            </h2>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
              Comprehensive banking solutions tailored to your specific requirements
            </p>
          </div>
          
          <BankingServiceCards />
        </div>
      </section>

      {/* 3D Security Visualization */}
      <Security3DObject />

      {/* Trusted by Industry Leaders */}
      <section className="py-20 px-6 relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif-display font-bold text-4xl sm:text-5xl text-gray-900">Trusted by <span className="text-[hsl(var(--brand-blue))]">Industry Leaders</span></h2>
            <p className="mt-4 text-lg text-muted-foreground">Join hundreds of financial institutions that rely on our platform</p>
          </div>
          
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {trustStats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[hsl(var(--brand-blue))] mb-2">
                  {stat.v}
                </div>
                <div className="text-xl font-semibold text-gray-900 mb-1">
                  {stat.l}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.s}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Official Partners Marquee */}
      <section className="py-20 px-6 relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif-display font-bold text-4xl sm:text-5xl text-gray-900">Official <span className="text-[hsl(var(--brand-blue))]">Partners</span></h2>
            <p className="mt-4 text-lg text-muted-foreground">Trusted payment and KYC solutions integrated with our platform</p>
          </div>
          
          {/* Clean Marquee */}
          <div className="relative overflow-hidden">
            <div className="flex animate-marquee">
              {[
                { name: "Razorpay", logo: "/Razorpay.png" },
                { name: "Cashfree", logo: "/Cash-free.jpg" },
                { name: "Easebuzz", logo: "/Easebuzz.png" },
                { name: "Digitap.ai", logo: "/Digitap.png" },
                { name: "Zoop KYC", logo: "/zoop-kyc.png" }
              ].map((partner, i) => (
                <div key={i} className="flex-shrink-0 mx-12">
                  <img 
                    src={partner.logo} 
                    alt={partner.name}
                    className="h-16 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              ))}
              
              {/* Duplicate for seamless loop */}
              {[
                { name: "Razorpay", logo: "/Razorpay.png" },
                { name: "Cashfree", logo: "/Cash-free.jpg" },
                { name: "Easebuzz", logo: "/Easebuzz.png" },
                { name: "Digitap.ai", logo: "/Digitap.png" },
                { name: "Zoop KYC", logo: "/zoop-kyc.png" }
              ].map((partner, i) => (
                <div key={`duplicate-${i}`} className="flex-shrink-0 mx-12">
                  <img 
                    src={partner.logo} 
                    alt={partner.name}
                    className="h-16 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bank-Level Security & Compliance */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif-display font-bold text-4xl sm:text-5xl text-gray-900">Bank-Level <span className="text-[hsl(var(--brand-blue))]">Security & Compliance</span></h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Your data and transactions are protected by industry-leading security measures and certifications. 
              We implement multiple layers of security to ensure your financial data remains safe and compliant with global standards.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Security Features */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Advanced Security Features</h3>
              <div className="grid gap-3">
                {securityFeatures.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-[hsl(var(--brand-blue))]"></div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => {
                  console.log('Learn More About Security clicked');
                  // Navigate to security section
                  const securitySection = document.getElementById('security');
                  if (securitySection) {
                    securitySection.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    // Fallback to security page
                    window.location.href = '#security';
                  }
                }}
                className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-[hsl(var(--brand-blue))] text-white rounded-lg hover:bg-[hsl(var(--brand-blue))]/90 transition-colors cursor-pointer"
              >
                Learn More About Security
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Security Badges */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Certifications & Standards</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {securityBadges.map((badge, i) => (
                  <div key={badge.title} className="group rounded-xl bg-card border p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg bg-[hsl(var(--brand-blue))]/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <badge.icon className="h-6 w-6 text-[hsl(var(--brand-blue))]" />
                      </div>
                      <div className="flex-1">
                        <div className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-[hsl(var(--brand-blue))]/10 text-[hsl(var(--brand-blue))] mb-2">
                          {badge.tag}
                        </div>
                        <h4 className="font-bold text-gray-900">{badge.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{badge.sub}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6 relative overflow-hidden bg-gradient-to-br from-[hsl(var(--brand-blue))] to-blue-600">
        <div className="mx-auto max-w-4xl text-center relative z-10">
          <h2 className="font-serif-display font-bold text-4xl sm:text-5xl text-white mb-6">
            Ready to Transform Your Financial Operations?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Join 200+ institutions that trust FivoPay for their complete banking and financial management needs. 
            Get started today with a personalized demo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => {
                console.log('Schedule Demo clicked');
                // Navigate to contact page
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                } else {
                  // Fallback to contact page
                  window.location.href = '#contact';
                }
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[hsl(var(--brand-blue))] rounded-lg hover:bg-gray-50 transition-colors font-semibold cursor-pointer"
            >
              Schedule a Demo
              <ArrowRight className="h-5 w-5" />
            </button>
            <button 
              onClick={() => {
                console.log('Contact Sales clicked');
                // Navigate to contact section
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                } else {
                  // Fallback to contact page
                  window.location.href = '#contact';
                }
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors font-semibold cursor-pointer"
            >
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      <SiteFooter />
      <BackToTop />
    </div>
  );

}
