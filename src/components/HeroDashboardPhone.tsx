import { 
  ArrowRight, 
  Shield, 
  Zap, 
  Headphones, 
  TrendingUp, 
  Users, 
  Clock, 
  CreditCard,
  Activity,
  Check
} from "lucide-react";

interface HeroDashboardPhoneProps {
  scrollProgress?: number;
}

export function HeroDashboardPhone({ scrollProgress = 0 }: HeroDashboardPhoneProps) {
  // Calculate opacity and transform based on scroll progress
  // When scrollProgress is 0 (top), phone is fully visible
  // When scrollProgress increases, phone fades out and moves up
  const opacity = Math.max(0, 1 - scrollProgress * 2);
  const translateY = scrollProgress * -100; // Move up as user scrolls
  const scale = Math.max(0.8, 1 - scrollProgress * 0.3);

  return (
    <div 
      className="relative mx-auto aspect-[10/20] w-[280px] sm:w-[320px] md:w-[340px] transition-all duration-300"
      style={{
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
      }}
    >
      <div className="absolute inset-0 rounded-[44px] bg-gradient-to-b from-gray-900 to-black phone-shadow p-[10px]">
        <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-gradient-to-b from-white via-gray-50 to-white">
          {/* Status Bar */}
          <div className="flex items-center justify-between px-6 pt-3 text-[11px] font-semibold text-gray-800">
            <span>9:41</span>
            <span className="flex items-center gap-1"><span>•••</span><span>📶</span><span>🔋</span></span>
          </div>
          <div className="absolute left-1/2 top-2 h-7 w-24 -translate-x-1/2 rounded-full bg-gray-900" />
          
          {/* Dashboard Content */}
          <div className="px-5 pt-10 pb-5 h-full overflow-y-auto">
            {/* Header */}
            <div className="text-center mb-4">
              <h3 className="font-serif-display text-xl text-gray-900 leading-tight">
                Complete Financial Solutions
              </h3>
              <p className="text-sm font-semibold text-[hsl(var(--brand-blue))] mt-1">
                For Modern Banking
              </p>
            </div>

            {/* Description */}
            <p className="text-[10px] text-gray-600 text-center leading-relaxed mb-4 px-1">
              From Cooperative Societies to Core Banking and Ethical Finance—comprehensive SaaS solutions for all financial institutions. Making Banking Easier.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2 mb-4">
              <button className="w-full bg-[hsl(var(--brand-blue))] text-white text-xs font-semibold py-2.5 px-4 rounded-full flex items-center justify-center gap-1 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-shadow">
                Explore Products <ArrowRight className="h-3 w-3" />
              </button>
              <button className="w-full bg-white border border-gray-200 text-gray-700 text-xs font-semibold py-2.5 px-4 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors">
                Schedule Demo
              </button>
            </div>

            {/* Feature Badges */}
            <div className="flex flex-wrap justify-center gap-1.5 mb-4">
              <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[9px] font-medium border border-emerald-100">
                <Shield className="h-2.5 w-2.5" /> Bank-Level Security
              </span>
              <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-amber-50 text-amber-700 text-[9px] font-medium border border-amber-100">
                <Zap className="h-2.5 w-2.5" /> 99.9% Uptime SLA
              </span>
              <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-blue-50 text-blue-700 text-[9px] font-medium border border-blue-100">
                <Headphones className="h-2.5 w-2.5" /> 24/7 Support
              </span>
            </div>

            {/* Stats Cards - 2x2 Grid */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              {/* Total Transactions */}
              <div className="bg-gradient-to-br from-[hsl(var(--brand-blue))] to-[hsl(var(--brand-cyan))] rounded-xl p-2.5 text-white shadow-lg shadow-blue-500/20">
                <div className="flex items-center gap-1 mb-1">
                  <CreditCard className="h-3 w-3 opacity-80" />
                  <span className="text-[8px] opacity-90">Total Transactions</span>
                </div>
                <div className="text-lg font-bold">₹12.5Cr</div>
                <div className="flex items-center gap-0.5">
                  <TrendingUp className="h-2.5 w-2.5 text-emerald-300" />
                  <span className="text-[9px] text-emerald-300 font-medium">+12.5%</span>
                </div>
              </div>

              {/* Active Accounts */}
              <div className="bg-white rounded-xl p-2.5 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-1 mb-1">
                  <Users className="h-3 w-3 text-[hsl(var(--brand-purple))]" />
                  <span className="text-[8px] text-gray-500">Active Accounts</span>
                </div>
                <div className="text-lg font-bold text-gray-900">24,580</div>
                <div className="flex items-center gap-0.5">
                  <TrendingUp className="h-2.5 w-2.5 text-emerald-500" />
                  <span className="text-[9px] text-emerald-600 font-medium">+8.2%</span>
                </div>
              </div>

              {/* Processing Time */}
              <div className="bg-white rounded-xl p-2.5 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-1 mb-1">
                  <Clock className="h-3 w-3 text-[hsl(var(--brand-cyan))]" />
                  <span className="text-[8px] text-gray-500">Processing Time</span>
                </div>
                <div className="text-lg font-bold text-gray-900">0.3s</div>
                <div className="flex items-center gap-0.5">
                  <TrendingUp className="h-2.5 w-2.5 text-emerald-500 rotate-180" />
                  <span className="text-[9px] text-emerald-600 font-medium">-15%</span>
                </div>
              </div>

              {/* PCI DSS */}
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-2.5 text-white shadow-lg">
                <div className="flex items-center gap-1 mb-1">
                  <Shield className="h-3 w-3 text-emerald-400" />
                  <span className="text-[8px] opacity-90">PCI DSS</span>
                </div>
                <div className="text-sm font-bold">Level 1</div>
                <div className="text-[8px] text-emerald-400">Certified</div>
              </div>
            </div>

            {/* Daily Transactions Badge */}
            <div className="bg-gradient-to-r from-[hsl(var(--brand-purple)/0.1)] to-[hsl(var(--brand-magenta)/0.1)] rounded-xl p-3 border border-[hsl(var(--brand-purple)/0.2)]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[hsl(var(--brand-purple))] to-[hsl(var(--brand-magenta))] flex items-center justify-center text-white">
                    <Activity className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">500k+</div>
                    <div className="text-[9px] text-gray-500">Daily Transactions</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-emerald-600">
                  <Check className="h-3 w-3" />
                  <span className="text-[9px] font-medium">Live</span>
                </div>
              </div>
            </div>

            {/* Bottom Navigation */}
            <div className="mt-4 pt-2 border-t border-gray-100">
              <div className="flex items-center justify-around">
                <div className="flex flex-col items-center gap-0.5">
                  <div className="h-6 w-6 rounded-full bg-[hsl(var(--brand-blue))] flex items-center justify-center">
                    <span className="text-white text-[10px] font-bold">f</span>
                  </div>
                  <span className="text-[8px] text-gray-900 font-medium">Home</span>
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <TrendingUp className="h-4 w-4 text-gray-400" />
                  <span className="text-[8px] text-gray-400">Stats</span>
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <CreditCard className="h-4 w-4 text-gray-400" />
                  <span className="text-[8px] text-gray-400">Cards</span>
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <Users className="h-4 w-4 text-gray-400" />
                  <span className="text-[8px] text-gray-400">Profile</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
