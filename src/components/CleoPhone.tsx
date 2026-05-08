import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowDownLeft, DollarSign, AudioLines } from "lucide-react";

interface FivopayPhoneProps {
  progress?: number;
  clarity?: number;
  className?: string;
}

const MESSAGES: { from: "user" | "bot"; text: string; start: number; end: number }[] = [
  { from: "user", text: "My finances are hot garbage 🗑️🔥", start: 0.0, end: 0.18 },
  { from: "bot", text: "Oof. Let's fix that together — quick check, ok?", start: 0.32, end: 0.62 },
  { from: "user", text: "Send me the damage 📊", start: 0.72, end: 1.0 },
];

export function CleoPhone({ progress = 1, clarity = 1, className = "" }: FivopayPhoneProps) {
  return (
    <div className={`relative mx-auto aspect-[10/20] w-[280px] sm:w-[320px] md:w-[340px] ${className}`}>
      <div className="absolute inset-0 rounded-[44px] bg-[oklch(0.22_0.01_270)] phone-shadow p-[10px]">
        <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-peach-gradient">
          <div className="flex items-center justify-between px-6 pt-3 text-[11px] font-semibold text-[oklch(0.2_0.01_270)]">
            <span>9:41</span>
            <span className="flex items-center gap-1"><span>•••</span><span>📶</span><span>🔋</span></span>
          </div>
          <div className="absolute left-1/2 top-2 h-7 w-24 -translate-x-1/2 rounded-full bg-[oklch(0.15_0.01_270)]" />
          <div
            className="px-5 pt-12"
            style={{
              opacity: 0.72 + clarity * 0.28,
              transform: `scale(${0.985 + clarity * 0.015})`,
              transformOrigin: "center top",
            }}
          >
            <h3 className="font-serif-display text-3xl text-[oklch(0.18_0.01_270)]">Hey you</h3>
            <div className="mt-5 flex flex-col gap-2.5">
              {MESSAGES.map((m, i) => {
                const local = clamp01((progress - m.start) / (m.end - m.start));
                if (local <= 0) return null;
                const typed = i === 0 ? m.text.length : Math.floor(local * 1.35 * m.text.length);
                const shown = m.text.slice(0, Math.min(typed, m.text.length));
                const isTyping = typed < m.text.length;
                const align = m.from === "user" ? "justify-end" : "justify-start";
                const bubble =
                  m.from === "user"
                    ? "bg-white/85 text-[oklch(0.2_0.01_270)]"
                    : "bg-[oklch(0.18_0.01_270)] text-white";
                return (
                  <div key={i} className={`flex ${align} animate-fade-in`}>
                    <div className={`max-w-[78%] rounded-2xl ${bubble} px-3.5 py-2 text-[13px] font-medium shadow-sm backdrop-blur`}>
                      <span>{shown}</span>
                      {isTyping && <span className="caret" aria-hidden />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 px-4 pb-5">
            <div className="mb-3 flex items-center gap-2 rounded-full bg-white/85 px-4 py-2.5 shadow-sm backdrop-blur">
              <span className="flex-1 text-[13px] text-[oklch(0.55_0.01_270)]">Ask me anything…</span>
              <AudioLines className="h-4 w-4 text-[oklch(0.4_0.01_270)]" />
            </div>
            <div className="grid grid-cols-4 gap-1 text-[10px] font-medium text-[oklch(0.3_0.01_270)]">
              <ActionIcon icon={<ArrowUpRight className="h-4 w-4" />} label="Spend" />
              <ActionIcon icon={
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[oklch(0.18_0.01_270)] text-[11px] font-bold text-[oklch(0.86_0.07_55)]">f</span>
              } label="Ask Fivo" active />
              <ActionIcon icon={<ArrowDownLeft className="h-4 w-4" />} label="Save" />
              <ActionIcon icon={<DollarSign className="h-4 w-4" />} label="Request" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionIcon({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`grid h-9 w-9 place-items-center rounded-full ${active ? "" : "bg-white/70"} backdrop-blur`}>{icon}</div>
      <span>{label}</span>
    </div>
  );
}

function clamp01(x: number) { return Math.min(1, Math.max(0, x)); }

export function CleoPhoneAuto({ className = "" }: { className?: string }) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const elapsed = (t - start) / 1000;
      setP(Math.min(1, elapsed / 7));
      if (elapsed < 7.2) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <CleoPhone progress={p} className={className} />;
}
