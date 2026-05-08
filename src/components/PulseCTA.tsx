import { useEffect, useState, ReactNode } from "react";

// Pulse heartbeat effect for CTA
interface HeartbeatPulseProps {
  children: ReactNode;
  className?: string;
  active?: boolean;
}

export function HeartbeatPulse({ children, className = "", active = true }: HeartbeatPulseProps) {
  const [isBeating, setIsBeating] = useState(false);

  useEffect(() => {
    if (!active) return;

    // Start beating after initial load
    const timer = setTimeout(() => setIsBeating(true), 1000);
    return () => clearTimeout(timer);
  }, [active]);

  return (
    <div
      className={`${className}`}
      style={{
        animation: isBeating ? "heartbeat-beat 1.5s ease-in-out infinite" : "none",
        transformOrigin: "center center",
      }}
    >
      {children}
      <style>{`
        @keyframes heartbeat-beat {
          0%, 100% { transform: scale(1); }
          14% { transform: scale(1.05); }
          28% { transform: scale(1); }
          42% { transform: scale(1.05); }
          70% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

// Glowing pulse ring
interface GlowPulseRingProps {
  children: ReactNode;
  className?: string;
  color?: string;
}

export function GlowPulseRing({
  children,
  className = "",
  color = "hsl(188 95% 22%)",
}: GlowPulseRingProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Animated glow ring */}
      <div
        className="absolute -inset-4 rounded-3xl pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${color}40 0%, transparent 70%)`,
          animation: "glow-pulse-ring 2s ease-in-out infinite",
        }}
      />
      <div
        className="absolute -inset-8 rounded-3xl pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${color}20 0%, transparent 60%)`,
          animation: "glow-pulse-ring 2s ease-in-out infinite 0.5s",
        }}
      />
      <div className="relative z-10">{children}</div>
      <style>{`
        @keyframes glow-pulse-ring {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
}

// Attention grabber - bounce and shake
interface AttentionGrabProps {
  children: ReactNode;
  className?: string;
  trigger?: boolean;
}

export function AttentionGrab({ children, className = "", trigger = true }: AttentionGrabProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (!trigger) return;

    // Start after delay
    const timer = setTimeout(() => setIsAnimating(true), 2000);
    return () => clearTimeout(timer);
  }, [trigger]);

  return (
    <div
      className={`${className}`}
      style={{
        animation: isAnimating ? "attention-tada 1s ease both" : "none",
      }}
    >
      {children}
      <style>{`
        @keyframes attention-tada {
          0% { transform: scale3d(1, 1, 1); }
          10%, 20% { transform: scale3d(0.9, 0.9, 0.9) rotate3d(0, 0, 1, -3deg); }
          30%, 50%, 70%, 90% { transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg); }
          40%, 60%, 80% { transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg); }
          100% { transform: scale3d(1, 1, 1); }
        }
      `}</style>
    </div>
  );
}

// Breathing expand - gentle pulse
interface BreathingExpandProps {
  children: ReactNode;
  className?: string;
  active?: boolean;
}

export function BreathingExpand({
  children,
  className = "",
  active = true,
}: BreathingExpandProps) {
  return (
    <div
      className={`${className}`}
      style={{
        animation: active ? "breathing 4s ease-in-out infinite" : "none",
      }}
    >
      {children}
      <style>{`
        @keyframes breathing {
          0%, 100% { transform: scale(1); box-shadow: 0 0 20px -5px hsl(188 95% 22% / 0.3); }
          50% { transform: scale(1.02); box-shadow: 0 0 40px -5px hsl(188 95% 22% / 0.5); }
        }
      `}</style>
    </div>
  );
}

// Shimmer border animation
interface ShimmerBorderProps {
  children: ReactNode;
  className?: string;
}

export function ShimmerBorder({ children, className = "" }: ShimmerBorderProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Shimmer border */}
      <div
        className="absolute -inset-[1px] rounded-inherit pointer-events-none overflow-hidden"
        style={{
          background: "linear-gradient(90deg, transparent, hsl(188 95% 22% / 0.5), transparent)",
          backgroundSize: "200% 100%",
          animation: "shimmer-border 2s linear infinite",
        }}
      />
      <div className="relative z-10 bg-card rounded-inherit">{children}</div>
      <style>{`
        @keyframes shimmer-border {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </div>
  );
}

// Pop in sequence - multiple items pop in
interface PopSequenceProps {
  children: ReactNode[];
  className?: string;
  staggerDelay?: number;
}

export function PopSequence({ children, className = "", staggerDelay = 150 }: PopSequenceProps) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];

    Array.isArray(children) &&
      children.forEach((_, index) => {
        const timer = setTimeout(() => {
          setVisibleCount((prev) => prev + 1);
        }, index * staggerDelay);
        timers.push(timer);
      });

    return () => timers.forEach(clearTimeout);
  }, [children, staggerDelay]);

  return (
    <div className={className}>
      {Array.isArray(children) &&
        children.map((child, index) => (
          <div
            key={index}
            className="transition-all duration-500"
            style={{
              opacity: index < visibleCount ? 1 : 0,
              transform:
                index < visibleCount
                  ? "scale(1) translateY(0)"
                  : "scale(0.5) translateY(20px)",
              transitionTimingFunction: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
            }}
          >
            {child}
          </div>
        ))}
    </div>
  );
}

// Neon flicker effect
interface NeonFlickerProps {
  children: ReactNode;
  className?: string;
  active?: boolean;
}

export function NeonFlicker({ children, className = "", active = true }: NeonFlickerProps) {
  const [isFlickering, setIsFlickering] = useState(false);

  useEffect(() => {
    if (!active) return;

    // Flicker on load
    setIsFlickering(true);
    const timer = setTimeout(() => setIsFlickering(false), 1000);
    return () => clearTimeout(timer);
  }, [active]);

  return (
    <div
      className={`${className}`}
      style={{
        animation: isFlickering ? "neon-flicker 0.5s ease-in-out" : "none",
        textShadow: active
          ? "0 0 10px hsl(188 95% 22%), 0 0 20px hsl(188 95% 22%), 0 0 40px hsl(188 95% 22%)"
          : "none",
      }}
    >
      {children}
      <style>{`
        @keyframes neon-flicker {
          0%, 100% { opacity: 1; }
          10% { opacity: 0.8; }
          20% { opacity: 1; }
          30% { opacity: 0.4; }
          40% { opacity: 1; }
          50% { opacity: 0.7; }
          60% { opacity: 1; }
          70% { opacity: 0.9; }
          80% { opacity: 1; }
          90% { opacity: 0.6; }
        }
      `}</style>
    </div>
  );
}

// Ripple expand effect
interface RippleExpandProps {
  children: ReactNode;
  className?: string;
  trigger?: boolean;
}

export function RippleExpand({ children, className = "", trigger = true }: RippleExpandProps) {
  const [ripples, setRipples] = useState<number[]>([]);

  useEffect(() => {
    if (!trigger) return;

    // Create ripples
    const interval = setInterval(() => {
      setRipples((prev) => [...prev, Date.now()]);
    }, 800);

    // Cleanup old ripples
    const cleanup = setInterval(() => {
      setRipples((prev) => prev.slice(-3));
    }, 2000);

    return () => {
      clearInterval(interval);
      clearInterval(cleanup);
    };
  }, [trigger]);

  return (
    <div className={`relative ${className}`}>
      {ripples.map((ripple) => (
        <div
          key={ripple}
          className="absolute inset-0 rounded-inherit pointer-events-none border-2 border-primary/30"
          style={{
            animation: "ripple-expand 1.5s ease-out forwards",
          }}
        />
      ))}
      <div className="relative z-10">{children}</div>
      <style>{`
        @keyframes ripple-expand {
          0% { transform: scale(0.95); opacity: 1; }
          100% { transform: scale(1.15); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
