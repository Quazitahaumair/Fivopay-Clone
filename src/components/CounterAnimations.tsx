import { useEffect, useState, useRef, ReactNode } from "react";

// Rolling counter effect - numbers roll like a slot machine
interface RollingCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  duration?: number;
}

export function RollingCounter({
  value,
  prefix = "",
  suffix = "",
  className = "",
  duration = 2000,
}: RollingCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isAnimating) {
            setIsAnimating(true);
            const startTime = Date.now();

            const animate = () => {
              const elapsed = Date.now() - startTime;
              const progress = Math.min(elapsed / duration, 1);

              // Add some randomness for slot machine effect
              if (progress < 0.8) {
                const randomValue = Math.floor(Math.random() * value * 1.5);
                setDisplayValue(randomValue);
              } else {
                // Smooth to final value
                const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                setDisplayValue(Math.floor(value * easeOutQuart));
              }

              if (progress < 1) {
                requestAnimationFrame(animate);
              } else {
                setDisplayValue(value);
              }
            };

            requestAnimationFrame(animate);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, duration, isAnimating]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

// Odometer style counter - digits flip individually
interface OdometerProps {
  value: string;
  className?: string;
}

export function Odometer({ value, className = "" }: OdometerProps) {
  const [displayValue, setDisplayValue] = useState("0".repeat(value.length));
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            const digits = value.split("");
            const result = Array(digits.length).fill("0");

            digits.forEach((targetDigit, index) => {
              if (/[0-9]/.test(targetDigit)) {
                let current = 0;
                const target = parseInt(targetDigit);
                const interval = setInterval(() => {
                  if (current < target) {
                    current++;
                    result[index] = current.toString();
                    setDisplayValue([...result].join(""));
                  } else {
                    clearInterval(interval);
                  }
                }, 100 + index * 50);
              } else {
                result[index] = targetDigit;
                setDisplayValue([...result].join(""));
              }
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={ref} className={`flex ${className}`}>
      {displayValue.split("").map((char, index) => (
        <span
          key={index}
          className="inline-block transition-transform duration-300"
          style={{
            transform: "translateZ(0)",
          }}
        >
          {char}
        </span>
      ))}
    </div>
  );
}

// Count up with spring physics
interface SpringCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function SpringCounter({
  value,
  prefix = "",
  suffix = "",
  className = "",
}: SpringCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);

            // Spring physics simulation
            let velocity = 0;
            let position = 0;
            const target = value;
            const tension = 0.1;
            const friction = 0.85;

            const animate = () => {
              const force = (target - position) * tension;
              velocity += force;
              velocity *= friction;
              position += velocity;

              setDisplayValue(Math.round(position));

              if (Math.abs(target - position) > 0.5 || Math.abs(velocity) > 0.5) {
                requestAnimationFrame(animate);
              } else {
                setDisplayValue(target);
              }
            };

            requestAnimationFrame(animate);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

// Wave counter - numbers animate with wave motion
interface WaveCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function WaveCounter({
  value,
  prefix = "",
  suffix = "",
  className = "",
}: WaveCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            const startTime = Date.now();
            const duration = 2000;

            const animate = () => {
              const elapsed = Date.now() - startTime;
              const progress = Math.min(elapsed / duration, 1);

              // Wave function: sin wave that decreases in amplitude
              const wave = Math.sin(progress * Math.PI * 3) * (1 - progress) * 0.1;
              const eased = 1 - Math.pow(1 - progress, 3);

              setDisplayValue(Math.floor(value * (eased + wave)));

              if (progress < 1) {
                requestAnimationFrame(animate);
              } else {
                setDisplayValue(value);
              }
            };

            requestAnimationFrame(animate);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

// Digital counter - binary/decode effect
interface DigitalCounterProps {
  value: string;
  className?: string;
}

export function DigitalCounter({ value, className = "" }: DigitalCounterProps) {
  const [displayValue, setDisplayValue] = useState(
    Array(value.length).fill("0").join("")
  );
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);

            const chars = value.split("");
            const displayChars = Array(chars.length).fill("0");

            chars.forEach((char, index) => {
              let iterations = 0;
              const maxIterations = 10 + index * 3;

              const interval = setInterval(() => {
                if (iterations < maxIterations) {
                  displayChars[index] =
                    Math.random() > 0.5
                      ? "1"
                      : Math.floor(Math.random() * 10).toString();
                  setDisplayValue([...displayChars].join(""));
                  iterations++;
                } else {
                  displayChars[index] = char;
                  setDisplayValue([...displayChars].join(""));
                  clearInterval(interval);
                }
              }, 50 + index * 20);
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={ref} className={`font-mono ${className}`}>
      {displayValue}
    </div>
  );
}
