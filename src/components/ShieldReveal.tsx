import { useEffect, useState, ReactNode } from "react";

// Shield reveal animation - content appears behind a shield shape
interface ShieldRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ShieldReveal({ children, delay = 0, className = "" }: ShieldRevealProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="transition-all duration-1000"
        style={{
          clipPath: isVisible
            ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
            : "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)",
          opacity: isVisible ? 1 : 0,
        }}
      >
        {children}
      </div>
    </div>
  );
}

// Expand from center animation
interface ExpandCenterProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ExpandCenter({ children, delay = 0, className = "" }: ExpandCenterProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-all duration-700 ${className}`}
      style={{
        transform: isVisible ? "scale(1)" : "scale(0)",
        opacity: isVisible ? 1 : 0,
      }}
    >
      {children}
    </div>
  );
}

// Radial reveal from center
interface RadialRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function RadialReveal({ children, delay = 0, className = "" }: RadialRevealProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-all duration-1000 ${className}`}
      style={{
        clipPath: isVisible
          ? "circle(100% at 50% 50%)"
          : "circle(0% at 50% 50%)",
        opacity: isVisible ? 1 : 0,
      }}
    >
      {children}
    </div>
  );
}
