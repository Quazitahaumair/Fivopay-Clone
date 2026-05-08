import { useEffect, useRef, useState } from "react";
import { CleoNav } from "./CleoNav";
import { Banking3DVisual } from "./Banking3DVisual";
import { FivoPay3DModelOnly } from "./FivoPay3DModelOnly";
import { ArrowRight, Shield, Zap, Headphones } from "lucide-react";

const HERO_MESSAGE = "Complete Financial Solutions For Modern Banking";

export function CleoHero() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = wrapRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const total = el.offsetHeight - window.innerHeight;
        const scrolled = Math.min(Math.max(-rect.top, 0), total);
        setProgress(total > 0 ? scrolled / total : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const messageExit = smoothstep(0.13, 0.31, progress);
  const messageOpacity = 1 - messageExit;
  const messageY = lerp(0, -34, messageExit);
  const messageScale = lerp(1, 0.82, messageExit);
  const headlineOpacity = smoothstep(0.06, 0.13, progress) * (1 - smoothstep(0.2, 0.34, progress));
  const headlineY = lerp(16, -18, smoothstep(0.06, 0.34, progress));

  const phoneArrival = smoothstep(0.16, 0.42, progress);
  const phoneClarity = smoothstep(0.32, 0.55, progress);
  const phoneShrink = smoothstep(0.5, 0.92, progress);
  const phoneScale = lerp(3.25, lerp(1.2, 0.86, phoneShrink), phoneArrival);
  const phoneY = lerp(72, lerp(2, -6, phoneShrink), phoneArrival);
  const phoneX = lerp(-4, 0, phoneArrival);
  const phoneOpacity = smoothstep(0.12, 0.24, progress);
  const phoneRotate = lerp(-2.5, 0, phoneArrival);

  const navVariant = progress < 0.22 ? "dark" : "light";

  return (
    <>
      <CleoNav variant={navVariant} />
      <section ref={wrapRef} className="relative h-[470vh] bg-gradient-to-b from-gray-50 via-white to-blue-50/30">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Professional Banking Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-blue-50/30" />
          
          {/* Subtle geometric pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(37,99,235,0.03)_0%,transparent_50%),radial-gradient(circle_at_75%_75%,rgba(56,189,248,0.03)_0%,transparent_50%)]" />
          
          {/* Financial grid pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
          
          {/* Currency/Financial symbols background */}
          <div className="absolute inset-0 opacity-5 text-[200px] leading-none font-bold text-gray-400 select-none pointer-events-none" style={{ fontFamily: 'serif' }}>
            <span className="absolute top-10 left-10">₹</span>
            <span className="absolute top-1/2 right-20">$</span>
            <span className="absolute bottom-20 left-1/3">€</span>
          </div>
          
          {/* Soft gradient overlays */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-cyan-200/20 to-transparent rounded-full blur-3xl" />
          
          {/* Desktop Layout - visible on load, fades on scroll */}
          <div className="absolute inset-0 flex items-center justify-center px-4" style={{ opacity: messageOpacity, transform: `translateY(${messageY}px) scale(${messageScale})`, willChange: "opacity, transform" }}>
            <div className="max-w-7xl mx-auto w-full">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Column - Text */}
                <div className="text-left">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-6 border border-blue-200">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    REGISTERED FINTECH SOLUTIONS PROVIDER
                  </div>
                  
                  {/* Headline */}
                  <h1 className="font-serif-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
                    <span className="text-[hsl(var(--brand-blue))]">
                      Complete Financial
                    </span>
                    <br />
                    <span className="text-[hsl(var(--brand-blue))]">
                      Solutions
                    </span>
                    <br />
                    <span className="text-gray-900">For Modern Banking</span>
                  </h1>
                  
                  {/* Description */}
                  <p className="text-gray-900/70 text-base md:text-lg leading-relaxed mb-8 max-w-lg font-medium">
                    From Cooperative Societies to Core Banking and Ethical Finance—comprehensive SaaS solutions for all financial institutions. <span className="text-[hsl(var(--brand-blue))] font-semibold">Making Banking Easier.</span>
                  </p>
                  
                  {/* Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => {
                        console.log('Explore Products clicked');
                        // Navigate to products section
                        const productsSection = document.getElementById('products');
                        if (productsSection) {
                          productsSection.scrollIntoView({ behavior: 'smooth' });
                        } else {
                          // Fallback to products page
                          window.location.href = '#products';
                        }
                      }}
                      className="inline-flex items-center gap-2 bg-[hsl(var(--brand-blue))] text-white font-semibold py-3 px-6 rounded-full shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 transition-all cursor-pointer"
                    >
                      Explore Products
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => {
                        console.log('Schedule Demo clicked');
                        // Navigate to contact section
                        const contactSection = document.getElementById('contact');
                        if (contactSection) {
                          contactSection.scrollIntoView({ behavior: 'smooth' });
                        } else {
                          // Fallback to contact page
                          window.location.href = '#contact';
                        }
                      }}
                      className="inline-flex items-center gap-2 border-2 border-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-full hover:border-[hsl(var(--brand-blue))] hover:text-[hsl(var(--brand-blue))] transition-all cursor-pointer"
                    >
                      Schedule Demo
                    </button>
                  </div>
                  
                  {/* Feature Badges */}
                  <div className="flex flex-wrap gap-2 mt-6">
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium border border-emerald-100">
                      <Shield className="h-3.5 w-3.5" /> Bank-Level Security
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 text-xs font-medium border border-amber-100">
                      <Zap className="h-3.5 w-3.5" /> 99.9% Uptime SLA
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-medium border border-blue-100">
                      <Headphones className="h-3.5 w-3.5" /> 24/7 Support
                    </span>
                  </div>
                </div>
                
                {/* Right Column - 3D Object (visible on load) */}
                <div className="hidden lg:flex justify-center items-center overflow-visible">
                  <div className="w-[560px] h-[500px] relative overflow-visible">
                    <FivoPay3DModelOnly />
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Scroll indicator - fades out */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500" style={{ opacity: messageOpacity }}>
            <span className="text-sm">Scroll to explore</span>
            <span className="inline-block animate-bounce text-lg">↓</span>
          </div>
          
          {/* Banking3DVisual - flies in on scroll */}
          <div className="absolute inset-0 flex items-center justify-center" style={{ opacity: phoneOpacity, transform: `translate3d(${phoneX}vw, ${phoneY}vh, 0) scale(${phoneScale}) rotate(${phoneRotate}deg)`, transformOrigin: "center center", willChange: "opacity, transform" }}>
            <div className="w-full h-full max-w-4xl max-h-[600px]">
              <Banking3DVisual />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
