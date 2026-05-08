import { useRef, useState, ReactNode, MouseEvent } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  intensity?: "light" | "medium" | "heavy";
  hover?: boolean;
  glow?: boolean;
}

export function GlassCard({
  children,
  className = "",
  intensity = "medium",
  hover = true,
  glow = true,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const intensityStyles = {
    light: {
      background: "rgba(255, 255, 255, 0.4)",
      border: "1px solid rgba(255, 255, 255, 0.5)",
      backdropFilter: "blur(8px)",
    },
    medium: {
      background: "rgba(255, 255, 255, 0.25)",
      border: "1px solid rgba(255, 255, 255, 0.4)",
      backdropFilter: "blur(16px)",
    },
    heavy: {
      background: "rgba(255, 255, 255, 0.1)",
      border: "1px solid rgba(255, 255, 255, 0.3)",
      backdropFilter: "blur(24px)",
    },
  };

  return (
    <div
      ref={cardRef}
      className={`relative rounded-2xl overflow-hidden ${className}`}
      style={{
        ...intensityStyles[intensity],
        boxShadow: isHovered && glow
          ? `0 8px 32px -8px hsl(188 95% 22% / 0.3), inset 0 1px 0 rgba(255,255,255,0.6)`
          : `0 4px 24px -8px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255,255,255,0.4)`,
        transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        transform: isHovered && hover ? "translateY(-4px)" : "translateY(0)",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Spotlight gradient */}
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-300 pointer-events-none"
        style={{
          opacity: isHovered ? 0.15 : 0,
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, white, transparent 50%)`,
        }}
      />
      
      {/* Shine effect */}
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-500 pointer-events-none"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.3) 45%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0.3) 55%, transparent 60%)`,
          transform: isHovered ? "translateX(100%)" : "translateX(-100%)",
          transition: "transform 0.6s ease-out, opacity 0.3s ease",
        }}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

// Bento Grid Card - for modern grid layouts
interface BentoCardProps {
  children: ReactNode;
  className?: string;
  size?: "small" | "medium" | "large" | "full";
  color?: "default" | "primary" | "accent" | "dark";
}

export function BentoCard({
  children,
  className = "",
  size = "medium",
  color = "default",
}: BentoCardProps) {
  const colorStyles = {
    default: "bg-card border-border",
    primary: "bg-primary/10 border-primary/20",
    accent: "bg-amber-500/10 border-amber-500/20",
    dark: "bg-slate-900/90 border-slate-700/50 text-white",
  };

  const sizeStyles = {
    small: "col-span-1 row-span-1",
    medium: "col-span-1 md:col-span-2 row-span-1",
    large: "col-span-1 md:col-span-2 row-span-2",
    full: "col-span-1 md:col-span-4 row-span-1",
  };

  return (
    <div
      className={`relative rounded-2xl p-6 border overflow-hidden group transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${colorStyles[color]} ${sizeStyles[size]} ${className}`}
    >
      {/* Background gradient blob */}
      <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
      
      <div className="relative z-10">{children}</div>
    </div>
  );
}

// Modern Feature Card with icon
interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
}

export function FeatureCard({ icon, title, description, className = "" }: FeatureCardProps) {
  return (
    <GlassCard className={`p-6 h-full ${className}`}>
      <div className="flex flex-col h-full">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white mb-4 shadow-lg shadow-primary/25 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground flex-grow">{description}</p>
      </div>
    </GlassCard>
  );
}
