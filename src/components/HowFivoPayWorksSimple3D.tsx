import React, { useState, useRef, useEffect } from "react";
import { 
  Puzzle, 
  Globe, 
  Shield, 
  Layers, 
  Zap, 
  Lock,
  Building2,
  Network
} from "lucide-react";

interface FeatureNode {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  position: { x: number; y: number; z: number };
}

const FEATURE_NODES: FeatureNode[] = [
  {
    id: "modular",
    icon: <Puzzle className="h-6 w-6" />,
    title: "Modular Design",
    description: "Flexible components that adapt to your specific needs",
    color: "from-blue-500 to-cyan-500",
    position: { x: -200, y: -100, z: 60 }
  },
  {
    id: "unified",
    icon: <Globe className="h-6 w-6" />,
    title: "Unified Platform",
    description: "Single ecosystem for all financial operations",
    color: "from-purple-500 to-indigo-500",
    position: { x: 200, y: -100, z: 60 }
  },
  {
    id: "security",
    icon: <Shield className="h-6 w-6" />,
    title: "Enterprise Security",
    description: "Bank-level protection for all transactions",
    color: "from-green-500 to-emerald-500",
    position: { x: 0, y: 150, z: 60 }
  }
];

export function HowFivoPayWorksSimple3D() {
  const [rotation, setRotation] = useState({ x: -5, y: 15 });
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => prev + 0.01);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * 15;
    const rotateX = -5 + ((e.clientY - centerY) / (rect.height / 2)) * -5;
    
    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: -5, y: 15 });
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center cursor-move"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "1200px" }}
    >
      <div 
        className="relative w-full h-full transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transformStyle: "preserve-3d"
        }}
      >
        {/* Background Circles */}
        <div 
          className="absolute inset-0 flex items-center justify-center opacity-10"
          style={{ transform: "translateZ(-200px)" }}
        >
          <div className="w-[600px] h-[600px] border-2 border-blue-500/20 rounded-full" />
          <div className="absolute w-[400px] h-[400px] border border-cyan-500/10 rounded-full" />
        </div>

        {/* Central Platform Hub */}
        <div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ transform: "translateZ(80px)" }}
        >
          <div className={`relative transition-all duration-500 ${hoveredNode === "center" ? "scale-105" : ""}`}>
            {/* Rotating Ring */}
            <div className="absolute -inset-20 border-2 border-blue-400/20 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
            
            {/* Main Platform Circle */}
            <div className="relative w-40 h-40 rounded-full bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-600 shadow-2xl shadow-blue-500/40 flex flex-col items-center justify-center p-6 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent" />
              <div className="relative z-10 text-center">
                <div className="p-3 bg-white/20 rounded-2xl mb-3 backdrop-blur-sm">
                  <Layers className="h-10 w-10 text-white" />
                </div>
                <div className="text-lg font-black text-white mb-1">FivoPay</div>
                <div className="text-[10px] font-bold text-white/80 uppercase tracking-wider">Platform</div>
              </div>
            </div>

            {/* Ambient Glow */}
            <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 blur-2xl animate-pulse" />
          </div>
        </div>

        {/* Feature Nodes */}
        {FEATURE_NODES.map((node, index) => {
          const floatY = Math.sin(time + index * 2) * 8;
          
          return (
            <div
              key={node.id}
              className="absolute transition-all duration-500"
              style={{
                left: `calc(50% + ${node.position.x}px)`,
                top: `calc(50% + ${node.position.y + floatY}px)`,
                transform: `translate(-50%, -50%) translateZ(${node.position.z}px)`,
                zIndex: hoveredNode === node.id ? 1000 : 100 - index,
              }}
            >
              <div 
                className={`relative group cursor-pointer transition-all duration-300 ${hoveredNode === node.id ? "scale-110" : ""}`}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
              >
                {/* Feature Card */}
                <div className="w-48 p-5 rounded-2xl bg-white/95 backdrop-blur-lg shadow-xl border border-white/60 hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${node.color} text-white shadow-lg group-hover:scale-110 transition-transform`}>
                      {node.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base font-bold text-slate-900">
                        {node.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-3">
                    {node.description}
                  </p>
                  <div className={`h-0.5 bg-gradient-to-r ${node.color} transition-all duration-300 w-0 group-hover:w-full rounded-full`} />
                </div>

                {/* Glow Effect */}
                <div className={`absolute -inset-3 rounded-2xl bg-gradient-to-br ${node.color} opacity-0 blur-xl transition-opacity duration-300 ${hoveredNode === node.id ? "opacity-25" : ""}`} />
                
                {/* Hover Particles */}
                <div className={`absolute -inset-2 pointer-events-none opacity-0 transition-opacity duration-300 ${hoveredNode === node.id ? "opacity-100" : ""}`}>
                  <div className="absolute top-0 left-1/2 w-2 h-2 bg-white rounded-full animate-ping" />
                  <div className="absolute bottom-0 right-1/3 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" style={{ animationDelay: '0.2s' }} />
                </div>
              </div>
            </div>
          );
        })}

        {/* Connection Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
              <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
          </defs>
          {FEATURE_NODES.map((node, i) => (
            <g key={`conn-${node.id}`}>
              <line
                x1="50%"
                y1="50%"
                x2={`${50 + (node.position.x / 300) * 100}%`}
                y2={`${50 + (node.position.y / 300) * 100}%`}
                stroke="url(#lineGradient)"
                strokeWidth="2"
                strokeDasharray="8 4"
                className="animate-pulse"
                style={{ animationDelay: `${i * 0.3}s` }}
                filter="url(#glow)"
              />
              <circle
                cx={`${50 + (node.position.x / 300) * 100}%`}
                cy={`${50 + (node.position.y / 300) * 100}%`}
                r="4"
                fill="#06b6d4"
                className="animate-ping"
                style={{ animationDelay: `${i * 0.3}s` }}
              />
            </g>
          ))}
        </svg>

        {/* Floating Particles */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `translateZ(${Math.random() * 200 - 100}px)`,
              animation: `float ${5 + Math.random() * 3}s ease-in-out infinite alternate`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes float {
          from { 
            transform: translateY(0px) translateZ(-100px);
          }
          to { 
            transform: translateY(-20px) translateZ(100px);
          }
        }
      `}</style>
    </div>
  );
}
