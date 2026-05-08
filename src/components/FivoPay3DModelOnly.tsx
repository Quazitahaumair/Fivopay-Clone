import { useEffect, useRef, useState } from "react";
import {
  Building2,
  Code2,
  CreditCard,
  Landmark,
  ShieldCheck,
  Users,
} from "lucide-react";

interface ModuleNode {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  accent: string;
  position: { x: number; y: number; z: number };
}

const MODEL_SIZE = 560;
const CENTER = MODEL_SIZE / 2;

const MODULES: ModuleNode[] = [
  {
    id: "cooperative",
    icon: <Users className="h-6 w-6 text-white" strokeWidth={2.2} />,
    title: "Cooperative Societies",
    description: "Member-first finance",
    color: "from-orange-500 to-amber-500",
    accent: "#f97316",
    position: { x: -190, y: -138, z: 52 },
  },
  {
    id: "banking",
    icon: <Landmark className="h-6 w-6 text-white" strokeWidth={2.2} />,
    title: "Banking",
    description: "Core operations",
    color: "from-purple-600 to-indigo-600",
    accent: "#8b5cf6",
    position: { x: 190, y: -138, z: 52 },
  },
  {
    id: "api",
    icon: <Code2 className="h-6 w-6 text-white" strokeWidth={2.2} />,
    title: "API",
    description: "Connected ecosystem",
    color: "from-indigo-600 to-blue-600",
    accent: "#6366f1",
    position: { x: -208, y: 0, z: 44 },
  },
  {
    id: "payments",
    icon: <CreditCard className="h-6 w-6 text-white" strokeWidth={2.2} />,
    title: "Payments",
    description: "Gateway and rails",
    color: "from-emerald-500 to-teal-500",
    accent: "#10b981",
    position: { x: 208, y: 0, z: 44 },
  },
  {
    id: "security",
    icon: <ShieldCheck className="h-6 w-6 text-white" strokeWidth={2.2} />,
    title: "Security",
    description: "Policy and audit",
    color: "from-rose-500 to-red-600",
    accent: "#ef4444",
    position: { x: -170, y: 152, z: 36 },
  },
  {
    id: "institutions",
    icon: <Building2 className="h-6 w-6 text-white" strokeWidth={2.2} />,
    title: "Institutions",
    description: "200+ partners",
    color: "from-cyan-500 to-sky-600",
    accent: "#06b6d4",
    position: { x: 170, y: 152, z: 36 },
  },
];

function getLinePath(module: ModuleNode) {
  const startX = CENTER;
  const startY = CENTER;
  const endX = CENTER + module.position.x;
  const endY = CENTER + module.position.y;

  return `M ${startX} ${startY} C ${startX + module.position.x * 0.35} ${startY}, ${endX - module.position.x * 0.22} ${endY}, ${endX} ${endY}`;
}

export function FivoPay3DModelOnly() {
  const [rotation, setRotation] = useState({ x: -10, y: 8 });
  const [hoveredModule, setHoveredModule] = useState<string | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, strength: 0 });

  const targetRotation = useRef({ x: -10, y: 8 });
  const currentRotation = useRef({ x: -10, y: 8 });
  const targetCursor = useRef({ x: 0, y: 0, strength: 0 });
  const currentCursor = useRef({ x: 0, y: 0, strength: 0 });

  useEffect(() => {
    let frameId = 0;

    const animate = () => {
      currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * 0.08;
      currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * 0.08;
      currentCursor.current.x += (targetCursor.current.x - currentCursor.current.x) * 0.1;
      currentCursor.current.y += (targetCursor.current.y - currentCursor.current.y) * 0.1;
      currentCursor.current.strength += (targetCursor.current.strength - currentCursor.current.strength) * 0.08;

      setRotation({
        x: currentRotation.current.x,
        y: currentRotation.current.y,
      });
      setCursor({
        x: currentCursor.current.x,
        y: currentCursor.current.y,
        strength: currentCursor.current.strength,
      });

      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    targetRotation.current = {
      x: -10 - py * 10,
      y: 8 + px * 14,
    };
    targetCursor.current = {
      x: px * 72,
      y: py * 72,
      strength: Math.min(1, Math.abs(px) + Math.abs(py)),
    };
  };

  const handleMouseLeave = () => {
    targetRotation.current = { x: -10, y: 8 };
    targetCursor.current = { x: 0, y: 0, strength: 0 };
  };

  return (
    <div
      className="flex h-full w-full items-center justify-center overflow-visible"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "1600px" }}
    >
      <div
        className="relative aspect-square w-full max-w-[560px] transform-gpu"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        <div
          className="absolute left-1/2 top-1/2 h-40 w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-200/45 bg-white/35 shadow-[0_34px_110px_rgba(37,99,235,0.18)] backdrop-blur-sm"
          style={{ transform: "translate(-50%, -50%) rotateX(74deg) translateZ(-82px)" }}
        />
        <div
          className="absolute left-1/2 top-1/2 h-28 w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-cyan-300/40"
          style={{
            transform: "translate(-50%, -50%) rotateX(74deg) translateZ(-58px)",
            animation: "heroModelOrbit 24s linear infinite",
          }}
        />

        <svg className="absolute inset-0 h-full w-full overflow-visible pointer-events-none" viewBox={`0 0 ${MODEL_SIZE} ${MODEL_SIZE}`}>
          <defs>
            <linearGradient id="heroModelLine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.08" />
              <stop offset="52%" stopColor="#06b6d4" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.08" />
            </linearGradient>
            <filter id="heroModelGlow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {MODULES.map((module, index) => {
            const path = getLinePath(module);
            return (
              <g key={module.id}>
                <path
                  d={path}
                  fill="none"
                  stroke="url(#heroModelLine)"
                  strokeWidth={hoveredModule === module.id ? 3 : 2}
                  strokeDasharray="8 8"
                  opacity={hoveredModule && hoveredModule !== module.id ? 0.24 : 0.64}
                  filter="url(#heroModelGlow)"
                />
                <circle r="3.5" fill={module.accent} opacity="0.82">
                  <animateMotion
                    dur={`${4.8 + index * 0.28}s`}
                    repeatCount="indefinite"
                    path={path}
                  />
                </circle>
              </g>
            );
          })}
        </svg>

        <div
          className="absolute left-1/2 top-1/2"
          style={{ transform: "translate(-50%, -50%) translateZ(86px)" }}
          onMouseEnter={() => setHoveredModule("core")}
          onMouseLeave={() => setHoveredModule(null)}
        >
          <div className={`relative transition-transform duration-500 ease-out ${hoveredModule === "core" ? "scale-[1.04]" : ""}`}>
            <div className="relative flex h-36 w-36 flex-col items-center justify-center overflow-hidden rounded-[1.75rem] border border-white/35 bg-gradient-to-br from-blue-600 via-indigo-700 to-slate-950 p-5 shadow-[0_26px_70px_rgba(37,99,235,0.38)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_32%_18%,rgba(255,255,255,0.24),transparent_36%)]" />
              <div className="absolute inset-x-5 top-3 h-px bg-gradient-to-r from-transparent via-white/65 to-transparent" />
              <div className="relative mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-lg">
                <img src="/fivopay-logo.png" alt="FivoPay" className="h-8 w-auto object-contain" />
              </div>
              <div className="relative text-base font-bold tracking-wide text-white">FivoPay</div>
              <div className="relative mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-100">
                Platform
              </div>
              <div className="relative mt-4 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.9)]" />
                <div className="h-1.5 w-14 rounded-full bg-gradient-to-r from-cyan-300 via-yellow-300 to-emerald-300" />
                <span className="h-1.5 w-1.5 rounded-full bg-yellow-300 shadow-[0_0_12px_rgba(253,224,71,0.9)]" />
              </div>
            </div>
            <div
              className="absolute -inset-8 rounded-[2rem] bg-blue-500/20 blur-3xl"
              style={{ opacity: 0.45 + cursor.strength * 0.18 }}
            />
          </div>
        </div>

        {MODULES.map((module, index) => (
          <div
            key={module.id}
            className="absolute transition-[filter] duration-500"
            style={{
              left: `calc(50% + ${module.position.x}px)`,
              top: `calc(50% + ${module.position.y}px)`,
              transform: `translate(-50%, -50%) translateZ(${module.position.z}px)`,
              zIndex: hoveredModule === module.id ? 100 : 40 - index,
              filter: hoveredModule && hoveredModule !== module.id ? "saturate(0.75) opacity(0.74)" : "none",
            }}
            onMouseEnter={() => setHoveredModule(module.id)}
            onMouseLeave={() => setHoveredModule(null)}
          >
            <div className={`relative transition-transform duration-500 ease-out ${hoveredModule === module.id ? "scale-[1.045] -translate-y-1.5" : ""}`}>
              <div className="relative flex h-[118px] w-[118px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/70 bg-white/94 p-3 text-center shadow-[0_22px_62px_rgba(15,23,42,0.16)] backdrop-blur-xl">
                <div className="absolute inset-x-3 top-2 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_26%_18%,rgba(255,255,255,0.95),transparent_35%)]" />
                <div
                  className={`relative mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${module.color} shadow-lg transition-transform duration-500`}
                  style={{
                    boxShadow: hoveredModule === module.id ? `0 0 26px ${module.accent}77` : `0 12px 28px ${module.accent}33`,
                  }}
                >
                  {module.icon}
                </div>
                <h3 className="relative text-[12px] font-bold leading-tight text-slate-950">
                  {module.title}
                </h3>
                <p className="relative mt-1 text-[10px] leading-snug text-slate-500">
                  {module.description}
                </p>
              </div>
              <div
                className="absolute -inset-3 rounded-2xl opacity-0 blur-xl transition-opacity duration-500"
                style={{
                  backgroundColor: module.accent,
                  opacity: hoveredModule === module.id ? 0.22 : 0,
                }}
              />
            </div>
          </div>
        ))}

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.08),transparent_54%)]" />
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-3 w-3 rounded-full bg-white shadow-[0_0_22px_rgba(255,255,255,0.8)]"
          style={{
            transform: `translate(calc(-50% + ${cursor.x}px), calc(-50% + ${cursor.y}px)) translateZ(120px)`,
            opacity: 0.18 + cursor.strength * 0.28,
          }}
        />

        <style>{`
          @keyframes heroModelOrbit {
            from {
              transform: translate(-50%, -50%) rotateX(74deg) translateZ(-58px) rotateZ(0deg);
            }
            to {
              transform: translate(-50%, -50%) rotateX(74deg) translateZ(-58px) rotateZ(360deg);
            }
          }
        `}</style>
      </div>
    </div>
  );
}
