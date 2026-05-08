import React, { useEffect, useRef, useState } from "react";
import { TrendingUp, Users, Clock, Shield, Activity } from "lucide-react";

const stats = [
  { label: "Total Transactions", value: "₹12.5Cr", delta: "+12.5%", up: true, icon: TrendingUp },
  { label: "Active Accounts", value: "24,580", delta: "+8.2%", up: true, icon: Users },
  { label: "Processing Time", value: "0.3s", delta: "-15%", up: false, icon: Clock },
  { label: "PCI DSS", value: "Level 1", delta: "Certified", up: true, icon: Shield },
  { label: "Daily Transactions", value: "500k+", delta: "Processed", up: true, icon: Activity },
];

export function Stats3DObject() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(prev => ({ 
        x: 0, 
        y: prev.y + 0.1 
      }));
    }, 100);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center"
      style={{ perspective: '1200px' }}
    >
      {/* Static Central Circle with FivoPay text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0" style={{ transform: 'translateY(40px)' }}>
        {/* Combined circle and text container */}
        <div className="relative w-56 h-56 flex items-center justify-center">
          {/* Static glowing core circles */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[hsl(var(--primary)/20)] via-[hsl(var(--accent)/15)] to-[hsl(var(--brand-cyan)/10)] opacity-60 blur-xl animate-pulse"></div>
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-[hsl(var(--primary)/30)] via-[hsl(var(--accent)/25)] to-[hsl(var(--brand-cyan)/20)] opacity-70"></div>
          <div className="absolute inset-8 rounded-full bg-gradient-to-br from-white to-[hsl(var(--secondary))] opacity-90"></div>
          
          {/* FivoPay text centered in circle */}
          <div className="text-center relative z-0">
            <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--accent))] mb-1">
              FivoPay
            </div>
            <div className="text-xs text-[hsl(var(--primary))] font-medium">
              Banking Intelligence
            </div>
          </div>
        </div>
      </div>

          {/* Rotating container for orbiting stats only */}
          <div 
            className="relative w-80 h-80 transform-gpu transition-transform duration-100 ease-out"
            style={{
              transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
              transformStyle: 'preserve-3d'
            }}
          >

            {/* Orbiting Stats */}
            {stats.map((stat, index) => {
              const angle = (index * 72) * (Math.PI / 180); // 360/5 = 72 degrees
              const radius = 200;
              const x = Math.cos(angle) * radius;
              const z = Math.sin(angle) * radius;
              const y = (index % 2 === 0 ? -30 : 70); // Alternate up/down, moved further down

              return (
                <div
                  key={stat.label}
                  className="absolute w-48 h-32"
                  style={{
                    transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${-rotation.y}deg) rotateX(${-rotation.x}deg)`,
                    transformStyle: 'preserve-3d'
                  }}
                >
                  <div className="relative w-full h-full">
                    {/* Stat Card */}
                    <div className="absolute inset-0 rounded-2xl bg-white/95 backdrop-blur-md border border-[hsl(var(--primary))/20] shadow-lg p-4 hover:bg-white transition-all duration-300 hover:scale-105">
                      <div className="flex items-center justify-between mb-2">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--accent))] flex items-center justify-center">
                          <stat.icon className="h-4 w-4 text-white" />
                        </div>
                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                          stat.up ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                        }`}>
                          {stat.delta}
                        </span>
                      </div>
                      <div className="text-xl font-bold text-foreground mb-1">
                        {stat.value}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Rotating rings */}
            <div 
              className="absolute inset-0 rounded-full border-2 border-[hsl(var(--primary))]/20"
              style={{
                transform: 'rotateX(60deg)',
                animation: 'spin-3d 20s linear infinite'
              }}
            ></div>
            <div 
              className="absolute inset-0 rounded-full border-2 border-[hsl(var(--accent))]/15"
              style={{
                transform: 'rotateY(60deg)',
                animation: 'spin-3d 15s linear infinite reverse'
              }}
            ></div>
            <div 
              className="absolute inset-0 rounded-full border-2 border-[hsl(var(--secondary))]/25"
              style={{
                transform: 'rotateZ(60deg)',
                animation: 'spin-3d 25s linear infinite'
              }}
            ></div>
          </div>

            </div>
  );
}
