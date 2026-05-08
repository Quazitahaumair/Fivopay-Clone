import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Award,
  Briefcase,
  Building2,
  Check,
  Heart,
  Layers3,
  Sparkles,
  Users,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface ServiceCard {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  color: string;
  accent: string;
}

const bankingServices: ServiceCard[] = [
  {
    id: "cooperative",
    icon: <Users className="h-9 w-9" />,
    title: "Cooperative Banking",
    description: "Complete financial cooperative society management with member services, share management, and dividend distribution.",
    features: ["Member Management", "Share Tracking", "Dividend Automation", "Loan Processing"],
    color: "from-blue-500 to-cyan-500",
    accent: "#2563eb",
  },
  {
    id: "ethical",
    icon: <Heart className="h-9 w-9" />,
    title: "Ethical Banking",
    description: "Sharia-compliant banking solutions with profit-sharing, Qard Hasan loans, and automated Zakat calculations.",
    features: ["Profit Sharing", "Qard Hasan", "Zakat Automation", "Compliance Tools"],
    color: "from-emerald-500 to-teal-500",
    accent: "#10b981",
  },
  {
    id: "core",
    icon: <Building2 className="h-9 w-9" />,
    title: "Core Banking",
    description: "Complete banking solution with payments, lending, multi-branch support, and real-time transaction processing.",
    features: ["Payment Gateway", "Multi-Branch", "Real-time Processing", "Lending Module"],
    color: "from-purple-500 to-pink-500",
    accent: "#9333ea",
  },
  {
    id: "employee",
    icon: <Briefcase className="h-9 w-9" />,
    title: "Employee Credit Cooperatives",
    description: "Specialized banking for manufacturing, defence, and government employees with flexible loan options.",
    features: ["Sector-specific Loans", "Medical & Emergency", "Share Purchase", "Benefit Automation"],
    color: "from-orange-500 to-amber-500",
    accent: "#f97316",
  },
];

export function BankingServiceCards() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<(HTMLDivElement | null)[]>([]);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const scene = sceneRef.current;
    const glow = glowRef.current;
    const progressDots = progressRef.current.filter(Boolean);
    const cards = cardsRef.current.filter(Boolean);

    if (!section || !stage || !scene || !cards.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const context = gsap.context(() => {
      if (reduceMotion || window.innerWidth < 768) {
        gsap.set(cards, { clearProps: "all", opacity: 1, scale: 1, y: 0 });
        return;
      }

      gsap.set(scene, {
        scale: 1,
        transformOrigin: "50% 50%",
      });

      if (glow) {
        gsap.to(glow, {
          xPercent: 8,
          yPercent: -5,
          scale: 1.08,
          duration: 6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      cards.forEach((card, index) => {
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          y: index === 0 ? 0 : "120vh",
          scale: index === 0 ? 1 : 0.98,
          opacity: 1,
          zIndex: index + 1,
          transformOrigin: "50% 75%",
          boxShadow: "0 34px 110px rgba(15,23,42,0.18)",
        });
      });

      gsap.set(progressDots, {
        scale: (index) => (index === 0 ? 1.18 : 1),
        opacity: (index) => (index === 0 ? 1 : 0.42),
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${bankingServices.length * 95}%`,
          pin: stage,
          scrub: 2,
          anticipatePin: 1,
          onUpdate: (self) => {
            const activeIndex = Math.min(
              bankingServices.length - 1,
              Math.round(self.progress * (bankingServices.length - 1))
            );

            progressDots.forEach((dot, dotIndex) => {
              gsap.to(dot, {
                scale: dotIndex === activeIndex ? 1.18 : 1,
                opacity: dotIndex === activeIndex ? 1 : 0.42,
                duration: 0.25,
                ease: "power2.out",
              });
            });
          },
        },
      });

      bankingServices.slice(1).forEach((_, index) => {
        const incomingIndex = index + 1;

        timeline.to(
          cards[incomingIndex],
          {
            y: 0,
            scale: 1,
            ease: "power3.out",
            duration: 1,
          },
          incomingIndex - 1
        );

        for (let previousIndex = 0; previousIndex < incomingIndex; previousIndex += 1) {
          const distance = incomingIndex - previousIndex;

          timeline.to(
            cards[previousIndex],
            {
              scale: Math.max(0.88, 1 - distance * 0.04),
              y: -distance * 22,
              opacity: Math.max(0.72, 1 - distance * 0.08),
              boxShadow: `0 ${Math.max(18, 34 - distance * 5)}px ${Math.max(70, 110 - distance * 12)}px rgba(15,23,42,${Math.max(0.12, 0.18 - distance * 0.018)})`,
              ease: "power3.out",
              duration: 1,
            },
            incomingIndex - 1
          );
        }

        timeline.to(
          scene,
          {
            scale: 1 + incomingIndex * 0.01,
            ease: "power3.out",
            duration: 1,
          },
          incomingIndex - 1
        );
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <div ref={sectionRef} className="relative min-h-[380vh]">
      <div ref={stageRef} className="relative flex h-screen items-center justify-center overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(37,99,235,0.13),transparent_42%),radial-gradient(circle_at_18%_72%,rgba(6,182,212,0.12),transparent_30%)]" />
        <div ref={glowRef} className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.14),rgba(6,182,212,0.06)_48%,transparent_72%)] blur-2xl" />
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-blue-200/70 to-transparent" />
        <div className="pointer-events-none absolute bottom-10 left-1/2 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-white/70 bg-white/70 px-4 py-2 shadow-lg backdrop-blur-xl md:flex">
          {bankingServices.map((service, index) => (
            <div
              key={service.id}
              ref={(element) => {
                progressRef.current[index] = element;
              }}
              className="h-2.5 w-9 rounded-full"
              style={{ backgroundColor: service.accent }}
            />
          ))}
        </div>

        <div ref={sceneRef} className="relative h-screen w-full">
          {bankingServices.map((service, index) => (
            <div
              key={service.id}
              ref={(element) => {
                cardsRef.current[index] = element;
              }}
              className="absolute left-1/2 top-1/2 isolate h-[75vh] max-h-[720px] min-h-[520px] w-[75vw] max-w-[1200px] overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_34px_110px_rgba(15,23,42,0.18)]"
            >
              <div className={`absolute inset-x-0 top-0 h-2 bg-gradient-to-r ${service.color}`} />
              <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-15 blur-3xl" style={{ backgroundColor: service.accent }} />
              <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
              <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.72)_46%,transparent_58%)] opacity-40" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_18%,rgba(15,23,42,0.05),transparent_28%)]" />
              <div className="absolute bottom-0 left-8 right-8 h-8 rounded-t-[2rem] border-x border-t border-slate-200/70 bg-white/40" />
              <div className="absolute bottom-0 left-16 right-16 h-4 rounded-t-[1.5rem] border-x border-t border-slate-200/60 bg-white/45" />

              <div className="relative z-10 grid h-full gap-8 p-8 md:grid-cols-[0.95fr_1.05fr] md:p-12 lg:p-14">
                <div className="flex min-w-0 flex-col justify-between">
                  <div>
                    <div className="mb-8 flex items-center justify-between gap-4">
                      <div
                        className={`flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${service.color} text-white shadow-xl`}
                        style={{ boxShadow: `0 24px 55px ${service.accent}4d` }}
                      >
                        {service.icon}
                      </div>
                      <div className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-500">
                        0{index + 1}
                      </div>
                    </div>

                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 shadow-sm">
                      <Sparkles className="h-3.5 w-3.5" style={{ color: service.accent }} />
                      Platform Module
                    </div>

                    <h3 className="max-w-xl text-4xl font-bold leading-tight text-slate-950 lg:text-5xl">
                      {service.title}
                    </h3>
                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>

                  <button className="mt-8 inline-flex w-fit items-center justify-center gap-2 rounded-full bg-[hsl(var(--brand-blue))] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:bg-[hsl(var(--brand-cyan))]">
                    Learn More
                    <Award className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center">
                  <div className="w-full">
                    <div className="mb-5 flex items-center justify-between rounded-2xl border border-slate-100 bg-white/75 px-4 py-3 shadow-sm">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-white">
                          <Layers3 className="h-4.5 w-4.5" />
                        </span>
                        <div>
                          <div className="text-sm font-bold text-slate-950">Implementation Stack</div>
                          <div className="text-xs text-slate-500">Configured for banking operations</div>
                        </div>
                      </div>
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">Ready</span>
                    </div>

                    <div className="grid w-full gap-4 sm:grid-cols-2">
                    {service.features.map((feature, featureIndex) => (
                      <div
                        key={feature}
                        className="min-h-28 rounded-2xl border border-slate-100 bg-slate-50/85 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md"
                      >
                        <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[hsl(var(--brand-blue))] shadow-sm">
                          <Check className="h-5 w-5" />
                        </span>
                        <div className="text-base font-bold text-slate-900">{feature}</div>
                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${service.color}`}
                            style={{ width: `${62 + featureIndex * 10}%` }}
                          />
                        </div>
                      </div>
                    ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
