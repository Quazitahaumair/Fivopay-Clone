import React, { useEffect, useRef, useState } from "react";
import {
  Activity,
  Clock,
  Headphones,
  Shield,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

interface StatNode {
  id: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  delta: string;
  color: string;
  accent: string;
  position: { x: number; y: number; z: number };
}

const BANKING_STATS: StatNode[] = [
  {
    id: "transactions",
    icon: <TrendingUp className="h-6 w-6" />,
    label: "Total Transactions",
    value: "INR 12.5Cr",
    delta: "+12.5%",
    color: "from-blue-600 to-indigo-600",
    accent: "#2563eb",
    position: { x: 0, y: -205, z: 70 },
  },
  {
    id: "accounts",
    icon: <Users className="h-6 w-6" />,
    label: "Active Accounts",
    value: "24,580",
    delta: "+8.2%",
    color: "from-emerald-600 to-teal-600",
    accent: "#10b981",
    position: { x: -260, y: -80, z: 46 },
  },
  {
    id: "processing",
    icon: <Clock className="h-6 w-6" />,
    label: "Processing Time",
    value: "0.3s",
    delta: "-15%",
    color: "from-purple-600 to-violet-600",
    accent: "#8b5cf6",
    position: { x: 260, y: -80, z: 46 },
  },
  {
    id: "daily",
    icon: <Activity className="h-6 w-6" />,
    label: "Daily Transactions",
    value: "500k+",
    delta: "Volume",
    color: "from-orange-600 to-red-600",
    accent: "#f97316",
    position: { x: 0, y: 205, z: 46 },
  },
  {
    id: "security",
    icon: <Shield className="h-6 w-6" />,
    label: "PCI DSS Level 1",
    value: "Certified",
    delta: "Bank-Level",
    color: "from-rose-600 to-pink-600",
    accent: "#e11d48",
    position: { x: -250, y: 110, z: 34 },
  },
  {
    id: "uptime",
    icon: <Zap className="h-6 w-6" />,
    label: "Service Reliability",
    value: "99.9%",
    delta: "Uptime",
    color: "from-cyan-600 to-blue-600",
    accent: "#06b6d4",
    position: { x: 250, y: 110, z: 34 },
  },
  {
    id: "support",
    icon: <Headphones className="h-6 w-6" />,
    label: "24/7 Support",
    value: "Active",
    delta: "Expert",
    color: "from-indigo-600 to-purple-600",
    accent: "#6366f1",
    position: { x: 0, y: 0, z: 28 },
  },
];

export function BankingStats3D() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [rotation, setRotation] = useState({ x: -10, y: 16 });
  const [tick, setTick] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTick((value) => value + 1);
    }, 750);

    return () => window.clearInterval(interval);
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    setRotation({
      x: -10 - py * 8,
      y: 16 + px * 12,
    });
  };

  const handleMouseLeave = () => {
    setRotation({ x: -10, y: 16 });
  };

  return (
    <div
      ref={containerRef}
      className="relative flex h-full w-full items-center justify-center overflow-visible"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "1400px" }}
    >
      <div
        className="relative h-[560px] w-[760px] transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ transform: "translateZ(-180px)" }}
        >
          <div className="h-[430px] w-[660px] rounded-[3rem] border border-blue-100/80 bg-white/50 shadow-[0_40px_120px_rgba(37,99,235,0.14)]" />
          <div className="absolute h-[330px] w-[520px] rounded-[2.5rem] border border-dashed border-cyan-200/80" />
          <div className="absolute h-[210px] w-[360px] rounded-[2rem] border border-indigo-100/80" />
        </div>

        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 760 560">
          <defs>
            <linearGradient id="bankingMetricLine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.08" />
              <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.1" />
            </linearGradient>
            <filter id="metricGlow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {BANKING_STATS.filter((stat) => stat.id !== "support").map((stat, index) => {
            const startX = 380;
            const startY = 280;
            const endX = 380 + stat.position.x;
            const endY = 280 + stat.position.y;
            const path = `M ${startX} ${startY} C ${startX + stat.position.x * 0.36} ${startY}, ${endX - stat.position.x * 0.28} ${endY}, ${endX} ${endY}`;

            return (
              <g key={`metric-line-${stat.id}`}>
                <path
                  d={path}
                  fill="none"
                  stroke="url(#bankingMetricLine)"
                  strokeWidth="2"
                  strokeDasharray="8 8"
                  filter="url(#metricGlow)"
                  opacity="0.68"
                />
                <circle r="4" fill={stat.accent} opacity="0.78">
                  <animateMotion
                    dur={`${3 + index * 0.18}s`}
                    repeatCount="indefinite"
                    path={path}
                  />
                </circle>
              </g>
            );
          })}
        </svg>

        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ transform: "translateZ(100px)" }}
        >
          <div className={`relative transition-transform duration-300 ${hoveredNode === "center" ? "scale-105" : ""}`}>
            <div className="absolute -inset-20 animate-spin rounded-full border border-blue-400/25" style={{ animationDuration: "26s" }} />
            <div className="absolute -inset-28 animate-spin rounded-full border-2 border-dashed border-cyan-400/15" style={{ animationDuration: "36s", animationDirection: "reverse" }} />

            <div className="relative flex h-44 w-44 flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-white/30 bg-gradient-to-br from-blue-600 via-indigo-600 to-slate-950 p-5 shadow-2xl shadow-blue-500/40">
              <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent" />
              <div className="absolute inset-x-6 top-4 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
              <div className="relative z-10 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                  <TrendingUp className="h-7 w-7 text-white" />
                </div>
                <div className="mb-1 text-xl font-black text-white">INR 12.5Cr</div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-white/80">Total Volume</div>
                <div className="mt-4 flex h-8 items-end justify-center gap-1.5">
                  {[16, 24, 14, 30, 20, 34].map((height, index) => (
                    <span
                      key={index}
                      className="w-2 rounded-full bg-cyan-300"
                      style={{
                        height: `${tick % 2 === index % 2 ? height + 5 : height}px`,
                        opacity: tick % 3 === index % 3 ? 1 : 0.58,
                        transition: "height 500ms ease, opacity 500ms ease",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-blue-500/30 to-cyan-500/30 blur-3xl" />
          </div>
        </div>

        {BANKING_STATS.map((stat, index) => (
          <div
            key={stat.id}
            className="absolute transition-all duration-500"
            style={{
              left: `calc(50% + ${stat.position.x}px)`,
              top: `calc(50% + ${stat.position.y}px)`,
              transform: `translate(-50%, -50%) translateZ(${stat.position.z}px)`,
              zIndex: hoveredNode === stat.id ? 2000 : 1000 - index,
            }}
          >
            <div
              className={`group relative cursor-pointer transition-all duration-300 ${hoveredNode === stat.id ? "scale-105" : ""}`}
              onMouseEnter={() => setHoveredNode(stat.id)}
              onMouseLeave={() => setHoveredNode(null)}
            >
              <div className="w-40 rounded-2xl border border-white/70 bg-white/95 p-3.5 shadow-[0_18px_46px_rgba(15,23,42,0.15)] backdrop-blur-lg transition-all duration-300 hover:shadow-2xl">
                <div className="mb-2 flex items-start gap-2">
                  <div className={`shrink-0 rounded-xl bg-gradient-to-br ${stat.color} p-2 text-white shadow-md transition-transform group-hover:scale-110`}>
                    {stat.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 text-[9px] font-bold uppercase tracking-wider text-slate-500">
                      {stat.label}
                    </div>
                    <div className="text-lg font-black leading-none text-slate-900">
                      {stat.value}
                    </div>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="text-xs font-semibold text-emerald-600">
                    {stat.delta}
                  </div>
                  <div className="flex items-end gap-0.5">
                    {[10, 16, 12, 20].map((height, barIndex) => (
                      <span
                        key={barIndex}
                        className={`w-1 rounded-full bg-gradient-to-t ${stat.color}`}
                        style={{
                          height: `${tick % 2 === barIndex % 2 ? height + 4 : height}px`,
                          opacity: 0.45 + barIndex * 0.12,
                          transition: "height 500ms ease",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className={`absolute -inset-2 rounded-2xl bg-gradient-to-br ${stat.color} opacity-0 blur-lg transition-opacity duration-300 ${hoveredNode === stat.id ? "opacity-25" : ""}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
