import React, { useEffect, useRef, useState } from "react";
import { Award, ShieldCheck, Lock, KeyRound } from "lucide-react";

const securityBadges = [
  { icon: Award, tag: "Certified", title: "PCI DSS", sub: "Level 1 Certified" },
  { icon: ShieldCheck, tag: "Verified", title: "ISO 27001", sub: "Information Security" },
  { icon: Lock, tag: "Protected", title: "SOC 2 Type II", sub: "Audited & Compliant" },
  { icon: KeyRound, tag: "Active", title: "AES-256", sub: "Military-grade Encryption" },
];

export function Security3DObject() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
    
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const mouseX = (e.clientX - centerX) / rect.width;
      const mouseY = (e.clientY - centerY) / rect.height;
      
      setMousePosition({ x: mouseX * 20, y: mouseY * 20 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="py-20 px-6 relative overflow-hidden bg-gradient-to-br from-[hsl(var(--secondary))] via-[hsl(var(--background))] to-[hsl(var(--secondary))]">
      <div className="mx-auto max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-serif-display font-bold text-4xl sm:text-5xl text-foreground mb-6">
            Enterprise-Grade <span className="text-[hsl(var(--primary))]">Security</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Bank-level protection with advanced threat detection and compliance monitoring
          </p>
        </div>

        <div 
          ref={containerRef}
          className="max-w-5xl mx-auto"
          style={{
            perspective: '1000px'
          }}
        >
          {/* Central Security Shield with 3D */}
          <div className="flex justify-center mb-16">
            <div 
              className="relative transition-transform duration-200 ease-out"
              style={{
                transform: `rotateY(${mousePosition.x}deg) rotateX(${-mousePosition.y}deg)`,
                transformStyle: 'preserve-3d'
              }}
            >
              {/* Glowing background orb */}
              <div 
                className="absolute inset-0 rounded-full blur-2xl opacity-60"
                style={{
                  background: 'radial-gradient(circle, rgba(59, 130, 246, 0.4), rgba(147, 51, 234, 0.2), transparent)',
                  transform: 'scale(1.5)',
                  animation: 'glow-pulse 3s ease-in-out infinite'
                }}
              ></div>
              
              {/* Main shield */}
              <div className="w-36 h-36 bg-gradient-to-br from-[hsl(var(--primary))] via-[hsl(var(--accent))] to-[hsl(var(--brand-purple))] rounded-full flex items-center justify-center shadow-2xl relative overflow-hidden">
                {/* Inner shine effect */}
                <div 
                  className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent"
                  style={{
                    transform: 'rotate(45deg) translateX(-50%)'
                  }}
                ></div>
                <ShieldCheck className="h-18 w-18 text-white relative z-10" />
              </div>
              
              {/* Animated rings */}
              <div 
                className="absolute inset-0 rounded-full border-2 border-[hsl(var(--primary))]/40"
                style={{
                  transform: 'rotateX(60deg) translateZ(25px)',
                  animation: 'security-ring-3d 4s linear infinite'
                }}
              ></div>
              <div 
                className="absolute inset-0 rounded-full border border-[hsl(var(--accent))]/35"
                style={{
                  transform: 'rotateY(60deg) translateZ(20px)',
                  animation: 'security-ring-3d 3s linear infinite reverse'
                }}
              ></div>
              <div 
                className="absolute inset-0 rounded-full border-2 border-[hsl(var(--brand-purple))]/25"
                style={{
                  transform: 'rotateZ(45deg) translateZ(15px)',
                  animation: 'security-ring-3d 5s linear infinite'
                }}
              ></div>
            </div>
          </div>

          {/* Security Certificates Grid with 3D */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {securityBadges.map((badge, index) => (
              <div
                key={badge.title}
                className="group bg-gradient-to-br from-white via-white to-[hsl(var(--secondary))/50] rounded-3xl border border-[hsl(var(--primary))/30 shadow-xl p-7 transition-all duration-500 hover:shadow-2xl relative overflow-hidden"
                style={{
                  transform: `rotateY(${mousePosition.x * 0.5}deg) rotateX(${-mousePosition.y * 0.5}deg) translateZ(${mousePosition.y * 2}px)`,
                  transformStyle: 'preserve-3d'
                }}
              >
                {/* Background decoration */}
                <div 
                  className="absolute inset-0 opacity-10"
                  style={{
                    background: `linear-gradient(135deg, ${index % 2 === 0 ? 'rgba(59, 130, 246, 0.1)' : 'rgba(147, 51, 234, 0.1)'}, transparent)`,
                    transform: 'rotate(45deg) scale(1.5)'
                  }}
                ></div>
                
                <div className="flex flex-col items-center text-center relative z-10">
                  <div 
                    className="w-20 h-20 bg-gradient-to-br from-[hsl(var(--primary))] via-[hsl(var(--accent))] to-[hsl(var(--brand-purple))] rounded-2xl flex items-center justify-center mb-5 transition-all duration-500 group-hover:scale-110 relative overflow-hidden"
                    style={{
                      transform: 'translateZ(15px)',
                      boxShadow: '0 15px 35px rgba(59, 130, 246, 0.4), 0 5px 15px rgba(0, 0, 0, 0.1)'
                    }}
                  >
                    {/* Icon shine */}
                    <div 
                      className="absolute inset-0 bg-gradient-to-tr from-white/30 to-transparent"
                      style={{
                        transform: 'rotate(45deg) translateX(-100%)',
                        animation: `icon-shine ${3 + index * 0.5}s ease-in-out infinite`
                      }}
                    ></div>
                    <badge.icon className="h-10 w-10 text-white relative z-10" />
                  </div>
                  
                  <div className="inline-block px-4 py-2 bg-gradient-to-r from-[hsl(var(--primary))/10] to-[hsl(var(--accent))/10] text-[hsl(var(--primary))] text-xs font-bold rounded-full mb-4 border border-[hsl(var(--primary))/20">
                    {badge.tag}
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-3 bg-gradient-to-r from-[hsl(var(--foreground))] to-[hsl(var(--primary))] bg-clip-text text-transparent">
                    {badge.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {badge.sub}
                  </p>
                </div>
                
                {/* 3D card depth effect */}
                <div 
                  className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--primary))]/8 via-transparent to-[hsl(var(--accent))]/5 rounded-3xl pointer-events-none"
                  style={{
                    transform: 'translateZ(-2px)'
                  }}
                ></div>
                
                {/* Hover glow effect */}
                <div 
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at center, rgba(59, 130, 246, 0.1), transparent)',
                    boxShadow: 'inset 0 0 30px rgba(59, 130, 246, 0.1)'
                  }}
                ></div>
              </div>
            ))}
          </div>

          {/* Security Features with 3D button */}
          <div className="mt-20 text-center">
            <button 
              className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[hsl(var(--primary))] via-[hsl(var(--accent))] to-[hsl(var(--brand-purple))] text-white rounded-2xl font-bold text-lg shadow-2xl transition-all duration-500 hover:shadow-3xl hover:scale-105 relative overflow-hidden group"
              style={{
                transform: `rotateY(${mousePosition.x * 0.3}deg) rotateX(${-mousePosition.y * 0.3}deg) translateZ(${mousePosition.y * 3}px)`,
                transformStyle: 'preserve-3d'
              }}
            >
              {/* Button shine effect */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(105deg, transparent 40%, rgba(255, 255, 255, 0.3) 50%, transparent 60%)',
                  transform: 'translateX(-100%)',
                  animation: 'button-shine 2s ease-in-out infinite'
                }}
              ></div>
              
              <ShieldCheck className="h-6 w-6 relative z-10" />
              <span className="relative z-10">Enterprise Security Verified</span>
              
              {/* Button glow */}
              <div 
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'radial-gradient(circle at center, rgba(59, 130, 246, 0.2), transparent)',
                  boxShadow: 'inset 0 0 40px rgba(59, 130, 246, 0.2)'
                }}
              ></div>
            </button>
          </div>
        </div>

        {/* Floating security particles background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-[hsl(var(--primary))] rounded-full opacity-30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float-particle ${15 + Math.random() * 25}s linear infinite`,
                animationDelay: `${Math.random() * 10}s`
              }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
