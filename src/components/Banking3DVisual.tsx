import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Building2,
  Database,
  Globe,
  Headphones,
  Landmark,
  Lock,
  Radio,
  Shield,
  Users,
  Wallet,
  Zap,
} from "lucide-react";

interface NodeData {
  id: string;
  icon: React.ElementType;
  label: string;
  value?: string;
  x: number;
  y: number;
}

const NODES: NodeData[] = [
  { id: "security", icon: Shield, label: "PCI DSS L1", value: "Certified", x: 20, y: 28 },
  { id: "database", icon: Database, label: "Uptime", value: "99.99%", x: 18, y: 52 },
  { id: "global", icon: Globe, label: "Global", value: "200+ Banks", x: 22, y: 76 },
  { id: "users", icon: Users, label: "Active Users", value: "50,000+", x: 38, y: 16 },
  { id: "wallet", icon: Wallet, label: "Processing", value: "0.3s", x: 62, y: 16 },
  { id: "analytics", icon: BarChart3, label: "Analytics", value: "Real-time", x: 80, y: 28 },
  { id: "banks", icon: Landmark, label: "Institutions", value: "200+", x: 82, y: 52 },
  { id: "support", icon: Headphones, label: "Support", value: "24/7", x: 78, y: 76 },
  { id: "instant", icon: Zap, label: "Transactions", value: "500k+/day", x: 38, y: 86 },
  { id: "network", icon: Radio, label: "Network", value: "Secure", x: 62, y: 86 },
];

export function Banking3DVisual() {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeNode, setActiveNode] = useState(0);
  const rafRef = useRef<number>(0);
  const targetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoaded(true), 260);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveNode((current) => (current + 1) % NODES.length);
    }, 1400);

    return () => window.clearInterval(interval);
  }, []);

  const handleMouseMove = useCallback((event: React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    targetRef.current = {
      x: -((event.clientY - cy) / (rect.height / 2)) * 5,
      y: ((event.clientX - cx) / (rect.width / 2)) * 6,
    };
  }, []);

  const handleMouseLeave = useCallback(() => {
    targetRef.current = { x: 0, y: 0 };
  }, []);

  useEffect(() => {
    const animate = () => {
      setRotateX((prev) => prev + (targetRef.current.x - prev) * 0.07);
      setRotateY((prev) => prev + (targetRef.current.y - prev) * 0.07);
      rafRef.current = window.requestAnimationFrame(animate);
    };

    rafRef.current = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div
      className="relative h-full w-full"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="relative h-full w-full"
        style={{
          transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.04] blur-3xl" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/[0.035] blur-2xl" />

        <div className="absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-200/30" style={{ animation: "bankingOrbit 28s linear infinite" }} />
        <div className="absolute left-1/2 top-1/2 h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-cyan-200/30" style={{ animation: "bankingOrbit 36s linear infinite reverse" }} />
        <div className="absolute left-1/2 top-1/2 h-[15rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-100/45" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[18rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-transparent bg-[conic-gradient(from_90deg,transparent_0deg,rgba(37,99,235,0.0)_70deg,rgba(56,189,248,0.18)_92deg,transparent_118deg,transparent_360deg)] opacity-80" style={{ animation: "networkSweep 7s linear infinite" }} />

        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{
            transform: "translateZ(-18px)",
            opacity: isLoaded ? 1 : 0,
            transition: "opacity 900ms ease-out 900ms",
          }}
        >
          <defs>
            <linearGradient id="bankingCardLine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.05" />
              <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="transactionRail" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
              <stop offset="45%" stopColor="#2563eb" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 22% 50% C 34% 28%, 66% 28%, 78% 50% C 66% 72%, 34% 72%, 22% 50%"
            fill="none"
            stroke="url(#transactionRail)"
            strokeWidth="2"
            strokeDasharray="10 12"
            opacity="0.75"
          />
          <path
            d="M 30% 18% C 44% 42%, 56% 58%, 70% 82%"
            fill="none"
            stroke="url(#transactionRail)"
            strokeWidth="1.5"
            strokeDasharray="7 11"
            opacity="0.55"
          />
          {[0, 1, 2].map((dot) => (
            <circle key={`rail-dot-${dot}`} r="4" fill={dot === 2 ? "#10b981" : "#38bdf8"} opacity="0.86">
              <animateMotion
                dur={`${4.8 + dot * 0.7}s`}
                begin={`${dot * 0.55}s`}
                repeatCount="indefinite"
                path="M 22% 50% C 34% 28%, 66% 28%, 78% 50% C 66% 72%, 34% 72%, 22% 50%"
              />
            </circle>
          ))}
          {NODES.map((node) => (
            <line
              key={`line-${node.id}`}
              x1="50%"
              y1="50%"
              x2={`${node.x}%`}
              y2={`${node.y}%`}
              stroke="url(#bankingCardLine)"
              strokeWidth="1.4"
              strokeDasharray="5 9"
              opacity="0.5"
            />
          ))}
        </svg>

        <div
          className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
          style={{
            transform: isLoaded
              ? "translate(-50%, -50%) translateZ(50px) scale(1)"
              : "translate(-50%, -50%) translateZ(50px) scale(0.88)",
            opacity: isLoaded ? 1 : 0,
            transition: "all 620ms cubic-bezier(0.22, 1, 0.36, 1) 120ms",
          }}
        >
          <div className="relative h-[14.5rem] w-[23rem] overflow-hidden rounded-[1.75rem] border border-white/70 shadow-[0_34px_80px_-18px_rgba(37,99,235,0.34),0_0_0_1px_rgba(255,255,255,0.7)_inset]">
            <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/90 to-blue-100/80" />
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-400/[0.08] blur-xl" />
            <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-cyan-400/[0.06] blur-xl" />
            <div className="absolute right-4 top-1/2 h-24 w-24 rounded-full bg-blue-300/[0.05]" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.035)_1px,transparent_1px)] bg-[size:20px_20px]" />
            <div className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-60" style={{ animation: "bankingCardShine 5s ease-in-out infinite" }} />
            <div className="absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-transparent via-cyan-200/35 to-transparent opacity-70" style={{ animation: "cardScanner 4.2s ease-in-out infinite" }} />
            <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-300/50 to-transparent" />

            <div className="relative z-10 flex h-full flex-col justify-between p-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 shadow-sm">
                    <Building2 className="h-5 w-5 text-white" strokeWidth={2} />
                  </div>
                  <div>
                    <span className="block text-[14px] font-bold uppercase leading-tight tracking-[0.2em] text-slate-800">FivoPay</span>
                    <span className="text-[9px] uppercase tracking-wider text-blue-500/70">Business Banking Card</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="hidden rounded-full border border-blue-100 bg-white/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-blue-600 sm:block">
                    Secure Rail
                  </div>
                  <div className="flex h-7 w-9 items-center justify-center rounded border border-amber-400/50 bg-gradient-to-br from-amber-200 via-amber-300 to-amber-400 shadow-sm">
                    <div className="grid h-4 w-6 grid-cols-2 grid-rows-2 rounded-sm border border-amber-600/40">
                      <div className="border-b border-r border-amber-600/30" />
                      <div className="border-b border-amber-600/30" />
                      <div className="border-r border-amber-600/30" />
                      <div />
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-[2px]">
                    <div className="h-[2px] w-3 rounded-full bg-blue-400/40 rotate-45" />
                    <div className="h-[2px] w-2.5 rounded-full bg-blue-400/30 rotate-45" />
                    <div className="h-[2px] w-2 rounded-full bg-blue-400/20 rotate-45" />
                  </div>
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
                    <Lock className="h-2.5 w-2.5 text-emerald-600" strokeWidth={2.5} />
                  </div>
                </div>
              </div>

              <div className="mt-4 text-[15px] font-mono tracking-[0.28em] text-slate-400">
                5421 8963 2741 4521
              </div>

              <div className="flex items-center gap-2">
                <div className="flex h-7 flex-1 items-end gap-1 rounded-full border border-blue-100 bg-white/70 px-3 py-1.5">
                  {[10, 16, 12, 20, 14, 18, 11, 22].map((height, index) => (
                    <span
                      key={index}
                      className="w-full rounded-full bg-blue-500/55"
                      style={{
                        height: `${height}px`,
                        animation: `cardMetricWave 1.8s ease-in-out ${index * 0.12}s infinite`,
                      }}
                    />
                  ))}
                </div>
                <div className="rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-emerald-600">
                  Live
                </div>
              </div>

              <div className="flex items-end justify-between">
                <div className="flex gap-6">
                  <div>
                    <div className="mb-0.5 text-[7px] uppercase tracking-wider text-slate-400">Card Holder</div>
                    <div className="text-[12px] font-semibold tracking-wide text-slate-700">RAMESH KUMAR</div>
                  </div>
                  <div>
                    <div className="mb-0.5 text-[7px] uppercase tracking-wider text-slate-400">Expires</div>
                    <div className="text-[12px] font-semibold tracking-wide text-slate-700">12/28</div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1.5">
                  <div className="flex items-center gap-1">
                    <div className="h-5 w-5 rounded-full bg-red-500/80" />
                    <div className="-ml-2.5 h-5 w-5 rounded-full bg-amber-500/80" />
                    <span className="ml-0.5 text-[10px] font-semibold text-slate-400">VISA</span>
                  </div>
                  <div className="flex items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50 px-2 py-0.5">
                    <ArrowUpRight className="h-2.5 w-2.5 text-emerald-600" />
                    <span className="text-[9px] font-bold text-emerald-600">INR 12.5Cr</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {NODES.map((node, index) => {
          const Icon = node.icon;
          const delay = index * 0.1;
          const isActive = activeNode === index;

          return (
            <div
              key={node.id}
              className="absolute z-10"
              style={{
                left: isLoaded ? `${node.x}%` : "50%",
                top: isLoaded ? `${node.y}%` : "50%",
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? "translate(-50%, -50%) translateZ(38px) scale(1)" : "translate(-50%, -50%) translateZ(38px) scale(0)",
                transition: `all 760ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
                WebkitFontSmoothing: "antialiased",
              }}
            >
              <div className="group flex cursor-default flex-col items-center gap-2">
                <div className={`relative flex h-14 w-14 items-center justify-center rounded-2xl border bg-white shadow-[0_8px_30px_-8px_rgba(59,130,246,0.25)] transition-all duration-500 group-hover:scale-110 ${isActive ? "scale-110 border-cyan-200 shadow-[0_16px_42px_-12px_rgba(6,182,212,0.55)]" : "border-blue-100 group-hover:border-blue-200 group-hover:shadow-[0_12px_40px_-8px_rgba(59,130,246,0.35)]"}`}>
                  <span className={`absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white shadow-[0_0_12px_rgba(52,211,153,0.75)] ${isActive ? "bg-cyan-400" : "bg-emerald-400"}`} style={{ animation: "nodeStatusPulse 1.8s ease-in-out infinite" }} />
                  <span className={`absolute inset-0 rounded-2xl border transition-opacity duration-500 ${isActive ? "opacity-100" : "opacity-0"}`} style={{ borderColor: "rgba(56,189,248,0.65)", animation: "nodeHalo 1.6s ease-out infinite" }} />
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-500 ${isActive ? "bg-gradient-to-br from-blue-600 to-cyan-500" : "bg-gradient-to-br from-blue-50 to-blue-100"}`}>
                    <Icon className={`h-5 w-5 ${isActive ? "text-white" : "text-blue-600"}`} strokeWidth={2} />
                  </div>
                </div>
                <div className={`rounded-xl border bg-white px-3.5 py-2 text-center shadow-[0_14px_30px_-20px_rgba(15,23,42,0.55)] transition-all duration-500 ${isActive ? "border-cyan-100 shadow-[0_18px_36px_-18px_rgba(6,182,212,0.65)]" : "border-blue-100"}`}>
                  <div className="whitespace-nowrap text-[11px] font-bold leading-none tracking-normal text-slate-700">{node.label}</div>
                  {node.value && <div className="mt-1 whitespace-nowrap text-[12px] font-black leading-none text-blue-600">{node.value}</div>}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes bankingOrbit {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        @keyframes bankingCardShine {
          0%, 45% { transform: translateX(-120%); }
          70%, 100% { transform: translateX(120%); }
        }

        @keyframes networkSweep {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        @keyframes cardScanner {
          0%, 30% { transform: translateX(-140%); }
          70%, 100% { transform: translateX(520%); }
        }

        @keyframes nodeStatusPulse {
          0%, 100% {
            transform: scale(0.86);
            opacity: 0.72;
          }
          50% {
            transform: scale(1.12);
            opacity: 1;
          }
        }

        @keyframes cardMetricWave {
          0%, 100% {
            transform: scaleY(0.68);
            opacity: 0.45;
          }
          50% {
            transform: scaleY(1.08);
            opacity: 0.9;
          }
        }

        @keyframes nodeHalo {
          0% {
            transform: scale(0.9);
            opacity: 0.55;
          }
          100% {
            transform: scale(1.45);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
