import { useEffect, useState, ReactNode } from "react";

interface HeroRevealProps {
  children: ReactNode;
  className?: string;
}

// Hero section: Dramatic cinematic reveal with blur and scale
export function HeroReveal({ children, className = "" }: HeroRevealProps) {
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsRevealed(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`transition-all duration-1000 ease-out ${className}`}
      style={{
        opacity: isRevealed ? 1 : 0,
        transform: isRevealed ? "scale(1) translateY(0)" : "scale(1.1) translateY(-20px)",
        filter: isRevealed ? "blur(0px)" : "blur(10px)",
      }}
    >
      {children}
    </div>
  );
}

// Hero text: Character by character reveal
interface HeroTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export function HeroTextReveal({ text, className = "", delay = 50 }: HeroTextRevealProps) {
  const [visibleChars, setVisibleChars] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleChars((prev) => {
        if (prev >= text.length) {
          clearInterval(interval);
          return text.length;
        }
        return prev + 1;
      });
    }, delay);

    return () => clearInterval(interval);
  }, [text, delay]);

  return (
    <span className={className}>
      {text.split("").map((char, index) => (
        <span
          key={index}
          className="inline-block transition-all duration-300"
          style={{
            opacity: index < visibleChars ? 1 : 0,
            transform: index < visibleChars ? "translateY(0) rotate(0)" : "translateY(20px) rotate(10deg)",
            transitionDelay: `${index * 30}ms`,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

// Hero image: Parallax floating effect
interface HeroFloatProps {
  children: ReactNode;
  className?: string;
}

export function HeroFloat({ children, className = "" }: HeroFloatProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setOffset({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      className={`transition-transform duration-200 ease-out ${className}`}
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
      }}
    >
      {children}
    </div>
  );
}

// Beam/light sweep effect
interface BeamSweepProps {
  children: ReactNode;
  className?: string;
}

export function BeamSweep({ children, className = "" }: BeamSweepProps) {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsActive(true), 500);
    const resetTimer = setTimeout(() => setIsActive(false), 2500);
    return () => {
      clearTimeout(timer);
      clearTimeout(resetTimer);
    };
  }, []);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {children}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
          transform: isActive ? "translateX(200%)" : "translateX(-100%)",
          transition: "transform 1.5s ease-in-out",
        }}
      />
    </div>
  );
}
