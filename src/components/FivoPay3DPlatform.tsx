import { useState } from "react";
import { 
  ArrowRight,
  TrendingUp,
  Users,
  Clock,
  Shield,
  Zap,
  Headphones,
  Activity,
  CreditCard
} from "lucide-react";
import { BankingStats3D } from "./BankingStats3D";

interface ModuleNode {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  position: { x: number; y: number; z: number };
}

const MODULES: ModuleNode[] = [
  {
    id: "transactions",
    icon: <TrendingUp className="h-6 w-6" />,
    title: "Total Transactions",
    description: "₹12.5Cr (+12.5% growth)",
    color: "from-blue-500 to-indigo-500",
    position: { x: 0, y: 0, z: 50 }
  },
  {
    id: "accounts",
    icon: <Users className="h-6 w-6" />,
    title: "Active Accounts",
    description: "24,580 (+8.2% monthly)",
    color: "from-emerald-500 to-teal-500",
    position: { x: -120, y: -80, z: 30 }
  },
  {
    id: "processing",
    icon: <Clock className="h-6 w-6" />,
    title: "Processing Time",
    description: "0.3s (-15% latency)",
    color: "from-orange-500 to-amber-500",
    position: { x: 120, y: -80, z: 30 }
  },
  {
    id: "daily",
    icon: <Activity className="h-6 w-6" />,
    title: "Daily Transactions",
    description: "500k+ volume",
    color: "from-purple-500 to-violet-500",
    position: { x: -120, y: 80, z: 30 }
  },
  {
    id: "security",
    icon: <Shield className="h-6 w-6" />,
    title: "PCI DSS Level 1",
    description: "Bank-level security certified",
    color: "from-red-500 to-rose-500",
    position: { x: 120, y: 80, z: 30 }
  },
  {
    id: "uptime",
    icon: <Zap className="h-6 w-6" />,
    title: "Service Reliability",
    description: "99.9% uptime SLA guaranteed",
    color: "from-cyan-500 to-blue-500",
    position: { x: 0, y: -140, z: 20 }
  },
  {
    id: "support",
    icon: <Headphones className="h-6 w-6" />,
    title: "24/7 Support",
    description: "Expert assistance available",
    color: "from-indigo-500 to-purple-500",
    position: { x: 0, y: 140, z: 20 }
  }
];

export function FivoPay3DPlatform() {
  const [hoveredModule, setHoveredModule] = useState<string | null>(null);
  const [rotation, setRotation] = useState({ x: -15, y: 25 });

  // Handle mouse movement for 3D rotation
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate rotation based on cursor position relative to center
    const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * 25; // -25 to 25 degrees
    const rotateX = -15 + ((e.clientY - centerY) / (rect.height / 2)) * -15; // -30 to 0 degrees
    
    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    // Reset to default position when mouse leaves
    setRotation({ x: -15, y: 25 });
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[hsl(var(--brand-blue)/0.1)] via-background to-[hsl(var(--brand-cyan)/0.05)] px-6 py-24">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-3 h-3 rounded-full bg-gradient-to-br from-[hsl(var(--brand-blue))] to-[hsl(var(--brand-cyan))] opacity-20 animate-float"
            style={{
              left: `${10 + i * 12}%`,
              top: `${15 + (i % 4) * 20}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${4 + i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50/80 backdrop-blur-md border border-blue-100 shadow-sm mb-8 animate-fade-in">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Real-Time Banking Intelligence</span>
          </div>

          <h2 className="font-serif-display text-4xl sm:text-6xl md:text-7xl font-bold leading-tight mb-8 tracking-tight">
            <span className="block text-slate-900 mb-2">Banking Performance</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-300% animate-gradient">
              Metrics & Analytics
            </span>
          </h2>

          <div className="max-w-3xl mx-auto space-y-4">
            <p className="text-xl md:text-2xl text-slate-600 font-medium leading-relaxed">
              Track real-time banking performance with comprehensive analytics.
            </p>
            <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
              Monitor key metrics including transaction volumes, processing times, and security compliance across our unified banking platform.
            </p>
          </div>
        </div>

        {/* 3D Banking Stats Visualization */}
        <div className="relative h-[700px]">
          <BankingStats3D />
        </div>

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Transactions Processed", value: "₹500Cr+", icon: <CreditCard className="h-5 w-5" /> },
            { label: "Active Users", value: "50,000+", icon: <Users className="h-5 w-5" /> },
            { label: "Uptime SLA", value: "99.99%", icon: <Zap className="h-5 w-5" /> },
            { label: "Security Standard", value: "PCI DSS L1", icon: <Shield className="h-5 w-5" /> },
          ].map((stat, i) => (
            <div 
              key={stat.label} 
              className="text-center p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-white/20 hover:bg-white/80 transition-all hover:scale-105"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-[hsl(var(--brand-blue)/0.1)] to-[hsl(var(--brand-cyan)/0.1)] text-[hsl(var(--brand-blue))] mb-3">
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-gradient mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a 
            href="/products" 
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground hover-lift hover-glow ripple group"
          >
            Explore All Features
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      {/* CSS for 3D effects */}
      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
      `}</style>
    </section>
  );
}
