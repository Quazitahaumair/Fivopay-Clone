import { Mail, Phone, MapPin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-[oklch(0.18_0.01_270)] text-white/80">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-10 md:grid-cols-4">
        <div className="animate-fade-in-up">
          <a href="/" className="inline-block group cursor-pointer">
            <img 
              src="/fivopay-logo.png" 
              alt="FivoPay" 
              className="h-10 w-auto object-contain brightness-0 invert group-hover:opacity-90 transition-opacity bg-transparent"
            />
          </a>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            Making Banking Easier. Complete financial solutions for cooperative
            societies, core banking, and ethical finance.
          </p>
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: "100ms" }}>
          <h4 className="text-sm font-semibold text-white">Products</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="/products" className="hover:text-white underline-hover transition-colors inline-block">Cooperative Management</a></li>
            <li><a href="/products" className="hover:text-white underline-hover transition-colors inline-block">Ethical Banking</a></li>
            <li><a href="/products" className="hover:text-white underline-hover transition-colors inline-block">Core Banking Platform</a></li>
            <li><a href="/products" className="hover:text-white underline-hover transition-colors inline-block">Payment Solutions</a></li>
          </ul>
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: "200ms" }}>
          <h4 className="text-sm font-semibold text-white">Company</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="/about" className="hover:text-white underline-hover transition-colors inline-block">About Us</a></li>
            <li><a href="/security" className="hover:text-white underline-hover transition-colors inline-block">Security</a></li>
            <li><a href="/contact" className="hover:text-white underline-hover transition-colors inline-block">Contact</a></li>
            <li><a href="/contact" className="hover:text-white underline-hover transition-colors inline-block">Careers</a></li>
          </ul>
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: "300ms" }}>
          <h4 className="text-sm font-semibold text-white">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2 group cursor-pointer hover:text-white transition-colors">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 group-hover:scale-110 transition-transform" /> info@fivopay.com
            </li>
            <li className="flex items-start gap-2 group cursor-pointer hover:text-white transition-colors">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 group-hover:scale-110 transition-transform" /> +91 9096081885
            </li>
            <li className="flex items-start gap-2 group cursor-pointer hover:text-white transition-colors">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 group-hover:scale-110 transition-transform" /> 10 Biz Park, Viman Nagar, Pune, Maharashtra, India
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between text-xs text-white/60">
          <p>© 2026 SAIKHLEARN & SCHOLAR NEXUS PRIVATE LIMITED. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <a href="#" className="hover:text-white underline-hover transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white underline-hover transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-white underline-hover transition-colors">Refund Policy</a>
            <a href="#" className="hover:text-white underline-hover transition-colors">Fulfillment Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
