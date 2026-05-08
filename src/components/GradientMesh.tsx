import { useEffect, useState } from "react";

interface GradientMeshProps {
  className?: string;
  variant?: "default" | "warm" | "cool" | "purple" | "dark";
  intensity?: "low" | "medium" | "high";
  animated?: boolean;
}

export function GradientMesh({
  className = "",
  variant = "default",
  intensity = "medium",
  animated = true,
}: GradientMeshProps) {
  const [time, setTime] = useState(0);

  useEffect(() => {
    if (!animated) return;

    let animationId: number;
    const animate = () => {
      setTime((prev) => prev + 0.005);
      animationId = requestAnimationFrame(animate);
    };
    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [animated]);

  const colorSets = {
    default: {
      colors: ["#0891b2", "#0d9488", "#d97706", "#0891b2"],
      opacity: intensity === "low" ? 0.3 : intensity === "high" ? 0.6 : 0.4,
    },
    warm: {
      colors: ["#ea580c", "#dc2626", "#f59e0b", "#ea580c"],
      opacity: intensity === "low" ? 0.3 : intensity === "high" ? 0.6 : 0.4,
    },
    cool: {
      colors: ["#0ea5e9", "#06b6d4", "#3b82f6", "#0ea5e9"],
      opacity: intensity === "low" ? 0.3 : intensity === "high" ? 0.6 : 0.4,
    },
    purple: {
      colors: ["#8b5cf6", "#a855f7", "#ec4899", "#8b5cf6"],
      opacity: intensity === "low" ? 0.3 : intensity === "high" ? 0.6 : 0.4,
    },
    dark: {
      colors: ["#1e293b", "#0f172a", "#334155", "#1e293b"],
      opacity: intensity === "low" ? 0.5 : intensity === "high" ? 0.9 : 0.7,
    },
  };

  const { colors, opacity } = colorSets[variant];

  // Calculate blob positions based on time
  const blob1 = {
    x: 50 + Math.sin(time) * 20,
    y: 50 + Math.cos(time * 0.8) * 20,
  };
  const blob2 = {
    x: 50 + Math.cos(time * 1.2) * 25,
    y: 50 + Math.sin(time * 0.6) * 25,
  };
  const blob3 = {
    x: 50 + Math.sin(time * 0.7) * 15,
    y: 50 + Math.cos(time * 1.1) * 15,
  };

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="blur1" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="100" />
          </filter>
          <filter id="blur2" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="80" />
          </filter>
          <filter id="blur3" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="120" />
          </filter>
        </defs>

        {/* Animated gradient blobs */}
        <circle
          cx={`${blob1.x}%`}
          cy={`${blob1.y}%`}
          r="35%"
          fill={colors[0]}
          filter="url(#blur1)"
          opacity={opacity}
          style={{ transition: animated ? "none" : "all 0.5s ease" }}
        />
        <circle
          cx={`${blob2.x}%`}
          cy={`${blob2.y}%`}
          r="30%"
          fill={colors[1]}
          filter="url(#blur2)"
          opacity={opacity * 0.8}
          style={{ transition: animated ? "none" : "all 0.5s ease" }}
        />
        <circle
          cx={`${blob3.x}%`}
          cy={`${blob3.y}%`}
          r="40%"
          fill={colors[2]}
          filter="url(#blur3)"
          opacity={opacity * 0.6}
          style={{ transition: animated ? "none" : "all 0.5s ease" }}
        />
      </svg>

      {/* Noise overlay for texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}

// Aurora background effect
interface AuroraProps {
  className?: string;
  colors?: string[];
}

export function Aurora({ className = "", colors = ["#0891b2", "#0d9488", "#d97706"] }: AuroraProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: `
            radial-gradient(ellipse at 20% 20%, ${colors[0]}40 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, ${colors[1]}40 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, ${colors[2]}30 0%, transparent 60%)
          `,
          filter: "blur(80px)",
          animation: "aurora 20s ease-in-out infinite",
        }}
      />
      <style>{`
        @keyframes aurora {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -30px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
      `}</style>
    </div>
  );
}

// Grid pattern overlay
interface GridPatternProps {
  className?: string;
  color?: string;
}

export function GridPattern({ className = "", color = "rgba(0,0,0,0.03)" }: GridPatternProps) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{
        backgroundImage: `
          linear-gradient(to right, ${color} 1px, transparent 1px),
          linear-gradient(to bottom, ${color} 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
      }}
    />
  );
}

// Dot pattern
interface DotPatternProps {
  className?: string;
  color?: string;
  size?: number;
}

export function DotPattern({ className = "", color = "rgba(0,0,0,0.1)", size = 20 }: DotPatternProps) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle, ${color} 1px, transparent 1px)`,
        backgroundSize: `${size}px ${size}px`,
      }}
    />
  );
}
