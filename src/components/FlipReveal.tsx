import { useEffect, useState, ReactNode } from "react";

// Flip card animation wrapper
interface FlipCardProps {
  children: ReactNode;
  delay?: number;
  axis?: "x" | "y";
  className?: string;
}

export function FlipCard({ children, delay = 0, axis = "y", className = "" }: FlipCardProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-all duration-700 ${className}`}
      style={{
        transform: isVisible
          ? "rotateX(0) rotateY(0)"
          : axis === "x"
          ? "rotateX(90deg)"
          : "rotateY(90deg)",
        opacity: isVisible ? 1 : 0,
      }}
    >
      {children}
    </div>
  );
}

// Cascade reveal - items appear one by one
interface CascadeRevealProps {
  children: ReactNode;
  staggerDelay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
}

export function CascadeReveal({
  children,
  staggerDelay = 100,
  direction = "up",
  className = "",
}: CascadeRevealProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const transforms = {
    up: "translateY(20px)",
    down: "translateY(-20px)",
    left: "translateX(20px)",
    right: "translateX(-20px)",
  };

  return (
    <div
      className={`transition-all duration-500 ${className}`}
      style={{
        transform: isVisible ? "translate(0)" : transforms[direction],
        opacity: isVisible ? 1 : 0,
      }}
    >
      {children}
    </div>
  );
}

// Scale and rotate entrance
interface ScaleRotateProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ScaleRotate({ children, delay = 0, className = "" }: ScaleRotateProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-all duration-700 ${className}`}
      style={{
        transform: isVisible ? "scale(1) rotate(0deg)" : "scale(0.8) rotate(-5deg)",
        opacity: isVisible ? 1 : 0,
      }}
    >
      {children}
    </div>
  );
}

// Blur in animation
interface BlurInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function BlurIn({ children, delay = 0, className = "" }: BlurInProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-all duration-1000 ${className}`}
      style={{
        filter: isVisible ? "blur(0)" : "blur(10px)",
        opacity: isVisible ? 1 : 0,
      }}
    >
      {children}
    </div>
  );
}
