import { useEffect, useState, useRef } from "react";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
  decimals?: number;
  separator?: string;
  startOnView?: boolean;
}

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  duration = 2000,
  className = "",
  decimals = 0,
  separator = ",",
  startOnView = true,
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!startOnView) {
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasStarted) {
            setHasStarted(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [startOnView, hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function (easeOutExpo)
      const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      const currentValue = value * easeOutExpo;
      setDisplayValue(currentValue);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration, hasStarted]);

  const formatNumber = (num: number) => {
    const fixed = num.toFixed(decimals);
    const parts = fixed.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, separator);
    return parts.join(".");
  };

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatNumber(displayValue)}
      {suffix}
    </span>
  );
}

// Counter for stats that extracts numbers from strings
interface SmartCounterProps {
  value: string;
  duration?: number;
  className?: string;
}

export function SmartCounter({ value, duration = 2000, className = "" }: SmartCounterProps) {
  // Extract numeric part
  const numericMatch = value.match(/[\d.,]+/);
  const numericValue = numericMatch ? parseFloat(numericMatch[0].replace(/,/g, "")) : 0;
  
  // Extract prefix (currency, etc)
  const prefix = value.substring(0, value.indexOf(numericMatch?.[0] || ""));
  
  // Extract suffix (units like Cr, k+, etc)
  const suffixMatch = value.match(/[^\d.,\s]+$/);
  const suffix = suffixMatch ? suffixMatch[0] : "";

  return (
    <AnimatedCounter
      value={numericValue}
      prefix={prefix}
      suffix={suffix}
      duration={duration}
      className={className}
      decimals={value.includes(".") ? 1 : 0}
    />
  );
}

// Stats card with animated counter
interface StatCardProps {
  label: string;
  value: string;
  delta?: string;
  up?: boolean;
  icon: React.ReactNode;
  delay?: number;
}

export function StatCard({ label, value, delta, up = true, icon, delay = 0 }: StatCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setIsVisible(true), delay);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`group rounded-2xl bg-card border p-5 shadow-card hover-lift hover-glow cursor-pointer transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
          {icon}
        </div>
        {delta && (
          <span
            className={`text-xs font-semibold px-2 py-1 rounded-full ${
              up ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
            }`}
          >
            {delta}
          </span>
        )}
      </div>
      <div className="text-2xl font-bold tracking-tight text-gradient-teal">
        <SmartCounter value={value} />
      </div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
