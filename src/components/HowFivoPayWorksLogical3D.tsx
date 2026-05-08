import { useEffect, useState, type ReactNode } from "react";
import {
  Building2,
  Cable,
  CreditCard,
  FileCheck2,
  Layers3,
  ShieldCheck,
  Users,
} from "lucide-react";

interface WorkNode {
  id: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  x: number;
  y: number;
  accent: string;
  tone: string;
}

const NODES: WorkNode[] = [
  {
    id: "coops",
    title: "Cooperatives",
    subtitle: "members, branches",
    icon: <Users className="h-5 w-5" />,
    x: 84,
    y: 120,
    accent: "#f97316",
    tone: "from-orange-500 to-amber-500",
  },
  {
    id: "channels",
    title: "Channels",
    subtitle: "web, mobile, API",
    icon: <Cable className="h-5 w-5" />,
    x: 84,
    y: 300,
    accent: "#6366f1",
    tone: "from-indigo-500 to-violet-500",
  },
  {
    id: "modules",
    title: "Modules",
    subtitle: "accounts, loans, KYC",
    icon: <Layers3 className="h-5 w-5" />,
    x: 280,
    y: 58,
    accent: "#2563eb",
    tone: "from-blue-600 to-cyan-500",
  },
  {
    id: "security",
    title: "Security",
    subtitle: "policy, audit, risk",
    icon: <ShieldCheck className="h-5 w-5" />,
    x: 476,
    y: 120,
    accent: "#10b981",
    tone: "from-emerald-500 to-teal-500",
  },
  {
    id: "banking",
    title: "Banking Core",
    subtitle: "ledger, limits, rules",
    icon: <Building2 className="h-5 w-5" />,
    x: 476,
    y: 230,
    accent: "#8b5cf6",
    tone: "from-purple-500 to-fuchsia-500",
  },
  {
    id: "payments",
    title: "Payments",
    subtitle: "gateway, settlement",
    icon: <CreditCard className="h-5 w-5" />,
    x: 476,
    y: 340,
    accent: "#06b6d4",
    tone: "from-cyan-500 to-sky-500",
  },
  {
    id: "reports",
    title: "Reports",
    subtitle: "compliance, insights",
    icon: <FileCheck2 className="h-5 w-5" />,
    x: 280,
    y: 360,
    accent: "#0ea5e9",
    tone: "from-sky-500 to-blue-600",
  },
];

const CENTER = { x: 280, y: 210 };
const NODE_HALF_WIDTH = 66;
const NODE_HALF_HEIGHT = 46;
const HUB_HALF = 80;

function getConnectionPath(node: WorkNode) {
  if (node.x < CENTER.x - 20) {
    return `M ${node.x + NODE_HALF_WIDTH} ${node.y} C ${node.x + 108} ${node.y}, ${CENTER.x - 132} ${CENTER.y}, ${CENTER.x - HUB_HALF} ${CENTER.y}`;
  }

  if (node.x > CENTER.x + 20) {
    return `M ${node.x - NODE_HALF_WIDTH} ${node.y} C ${node.x - 108} ${node.y}, ${CENTER.x + 132} ${CENTER.y}, ${CENTER.x + HUB_HALF} ${CENTER.y}`;
  }

  if (node.y < CENTER.y) {
    return `M ${node.x} ${node.y + NODE_HALF_HEIGHT} C ${node.x} ${node.y + 86}, ${CENTER.x} ${CENTER.y - 132}, ${CENTER.x} ${CENTER.y - HUB_HALF}`;
  }

  return `M ${node.x} ${node.y - NODE_HALF_HEIGHT} C ${node.x} ${node.y - 86}, ${CENTER.x} ${CENTER.y + 132}, ${CENTER.x} ${CENTER.y + HUB_HALF}`;
}

export function HowFivoPayWorksLogical3D() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setPulse((value) => value + 1);
    }, 900);

    return () => window.clearInterval(interval);
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      x: -py * 3,
      y: px * 5,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      className="relative h-full w-full overflow-visible"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "1200px" }}
    >
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 280ms ease-out",
        }}
      >
        <div
          className="relative h-[420px] w-[560px]"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border border-blue-100/80 bg-blue-50/30 shadow-[0_28px_90px_rgba(37,99,235,0.12)]" />
          <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-[2.5rem] border border-dashed border-cyan-200/70" />

          <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 560 420">
            <defs>
              <linearGradient id="workFlowLine" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.04" />
                <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.08" />
              </linearGradient>
              <filter id="workGlow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {NODES.map((node, index) => {
              const path = getConnectionPath(node);

              return (
                <g key={node.id}>
                  <path
                    d={path}
                    fill="none"
                    stroke="url(#workFlowLine)"
                    strokeWidth="2"
                    strokeDasharray="7 7"
                    filter="url(#workGlow)"
                  />
                  <circle r="4" fill={node.accent} opacity="0.82">
                    <animateMotion
                      dur={`${2.8 + index * 0.22}s`}
                      repeatCount="indefinite"
                      path={path}
                    />
                  </circle>
                </g>
              );
            })}
          </svg>

          <div
            className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border border-white/70 bg-gradient-to-br from-blue-600 via-indigo-600 to-slate-950 p-4 text-white shadow-[0_28px_70px_rgba(37,99,235,0.42)]"
            style={{ transform: "translate(-50%, -50%) translateZ(70px)" }}
          >
            <div className="absolute inset-x-5 top-3 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-lg">
                <img src="/fivopay-logo.png" alt="FivoPay" className="h-8 w-auto object-contain" />
              </div>
              <div className="text-base font-bold">FivoPay</div>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-100">
                Unified Platform
              </div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                {[0, 1, 2].map((item) => (
                  <span
                    key={item}
                    className="h-1.5 w-6 rounded-full bg-cyan-300"
                    style={{ opacity: pulse % 3 === item ? 1 : 0.45 }}
                  />
                ))}
              </div>
            </div>
          </div>

          {NODES.map((node, index) => (
            <div
              key={node.id}
              className="absolute"
              style={{
                left: node.x,
                top: node.y,
                transform: `translate(-50%, -50%) translateZ(${index % 2 === 0 ? 44 : 34}px)`,
                transformStyle: "preserve-3d",
              }}
            >
              <div className="group relative h-[92px] w-[132px] rounded-2xl border border-white/70 bg-white/95 p-3 text-center shadow-[0_18px_44px_rgba(15,23,42,0.14)] backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1">
                <div
                  className={`mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${node.tone} text-white shadow-lg`}
                  style={{ boxShadow: `0 12px 28px ${node.accent}44` }}
                >
                  {node.icon}
                </div>
                <div className="text-[12px] font-bold leading-tight text-slate-900">{node.title}</div>
                <div className="mt-1 text-[10px] leading-tight text-slate-500">{node.subtitle}</div>
              </div>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
}
