import { PageShell } from "@/components/PageShell";
import { Mail, Phone, MapPin, Clock, Calendar, FileText, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <PageShell>
      <section className="px-6 py-16 max-w-5xl mx-auto text-center">
        <h1 className="font-serif-display text-5xl sm:text-6xl">Get in Touch</h1>
        <p className="mt-5 text-muted-foreground">Ready to transform your financial operations? Our team is here to help you find the perfect solution for your institution.</p>
      </section>

      <section className="px-6 pb-12 max-w-6xl mx-auto grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-3xl bg-card border p-8 shadow-card">
          <h2 className="text-2xl font-bold">Send us a Message</h2>
          <p className="text-sm text-muted-foreground mt-1">Fill out the form below and we'll get back to you as soon as possible.</p>
          <form
            className="mt-6 grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
          >
            <Field label="Full Name *" placeholder="Arjun Sharma" />
            <Field label="Email Address *" placeholder="arjun.sharma@enterprise.in" type="email" />
            <Field label="Company Name" placeholder="Global Fintech Solutions" />
            <Field label="Phone Number" placeholder="+91 98765 43210" />
            <div className="sm:col-span-2">
              <label className="text-sm font-medium">Message *</label>
              <textarea
                rows={5}
                className="mt-1 w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                placeholder="I'm interested in learning more about your core banking solutions for our cooperative society..."
              />
            </div>
            <div className="sm:col-span-2">
              <button className="rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold hover:opacity-90">{submitted ? "Thank you — we'll be in touch!" : "Send Message"}</button>
            </div>
          </form>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl bg-brand-gradient text-primary-foreground p-6 shadow-glow">
            <h3 className="text-base font-bold">SAIKHLEARN & SCHOLAR NEXUS PRIVATE LIMITED</h3>
            <p className="text-xs text-white/80 mt-1">Reach out through any of these channels</p>
          </div>
          {[
            { i: Mail, t: "Email Us", v: "info@fivopay.com", s: "We'll respond within 24 hours" },
            { i: Phone, t: "Call Us", v: "+91 9096081885", s: "Mon-Fri from 9am to 6pm IST" },
            { i: MapPin, t: "Visit Us", v: "10 Biz Park, Viman Nagar", s: "Pune, Maharashtra, India" },
            { i: Clock, t: "Support Hours", v: "24/7 Available", s: "For enterprise clients" },
          ].map((c) => (
            <div key={c.t} className="rounded-2xl bg-card border p-5 shadow-card flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-secondary text-primary"><c.i className="h-5 w-5" /></div>
              <div>
                <div className="text-sm font-semibold">{c.t}</div>
                <div className="text-sm text-foreground">{c.v}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{c.s}</div>
              </div>
            </div>
          ))}
        </aside>
      </section>

      <section className="px-6 py-12 max-w-6xl mx-auto">
        <h2 className="font-serif-display text-3xl">Quick Actions</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { i: Calendar, t: "Schedule a Demo", d: "See our platform in action" },
            { i: FileText, t: "Request Pricing", d: "Get a custom quote" },
            { i: MessageCircle, t: "Chat on WhatsApp", d: "Message us instantly" },
          ].map((c) => (
            <a key={c.t} href="#" className="rounded-2xl bg-card border p-6 shadow-card hover:-translate-y-1 transition-transform">
              <c.i className="h-6 w-6 text-primary" />
              <div className="mt-3 font-semibold">{c.t}</div>
              <div className="text-xs text-muted-foreground mt-1">{c.d}</div>
            </a>
          ))}
        </div>
      </section>

      <section className="px-6 pb-24 max-w-6xl mx-auto">
        <h2 className="font-serif-display text-3xl">Our Location</h2>
        <p className="text-sm text-muted-foreground mt-1">10 Biz Park, Viman Nagar, Pune, India — approx. 18.57° N, 73.91° E</p>
        <div className="mt-6 rounded-3xl overflow-hidden border shadow-card">
          <iframe
            title="FivoPay location"
            className="w-full h-[400px] border-0"
            loading="lazy"
            src="https://www.openstreetmap.org/export/embed.html?bbox=73.89%2C18.55%2C73.93%2C18.59&layer=mapnik&marker=18.57%2C73.91"
          />
        </div>
      </section>
    </PageShell>
  );
}

function Field({ label, placeholder, type = "text" }: { label: string; placeholder: string; type?: string }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-1 w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
      />
    </div>
  );
}
