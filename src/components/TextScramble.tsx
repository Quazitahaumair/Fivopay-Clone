import { useEffect, useState, ReactNode } from "react";

// Text scramble animation effect
interface TextScrambleProps {
  text: string;
  duration?: number;
  className?: string;
}

export function TextScramble({ text, duration = 2000, className = "" }: TextScrambleProps) {
  const [displayText, setDisplayText] = useState(text);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  useEffect(() => {
    let iteration = 0;
    const totalIterations = text.length * 3;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration / 3) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );
      iteration += 1;
      if (iteration >= totalIterations) {
        clearInterval(interval);
        setDisplayText(text);
      }
    }, duration / totalIterations);

    return () => clearInterval(interval);
  }, [text, duration]);

  return <span className={className}>{displayText}</span>;
}

// Word by word reveal
interface WordByWordProps {
  text: string;
  className?: string;
  staggerDelay?: number;
}

export function WordByWord({ text, className = "", staggerDelay = 50 }: WordByWordProps) {
  const words = text.split(" ");
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    let count = 0;
    const interval = setInterval(() => {
      count += 1;
      setVisibleCount(count);
      if (count >= words.length) clearInterval(interval);
    }, staggerDelay);
    return () => clearInterval(interval);
  }, [text, staggerDelay]);

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block transition-opacity duration-300 mr-1"
          style={{ opacity: i < visibleCount ? 1 : 0 }}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

// Elastic bounce animation wrapper
interface ElasticBounceProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ElasticBounce({ children, delay = 0, className = "" }: ElasticBounceProps) {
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
