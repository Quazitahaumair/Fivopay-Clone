import React from "react";
import { HowFivoPayWorksLogical3D } from "./HowFivoPayWorksLogical3D";

export function HowItWorksSection() {
  return (
    <section className="py-20 px-6 relative overflow-hidden bg-gradient-to-br from-gray-50 to-white">
      <div className="mx-auto max-w-7xl relative z-10">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Left Side - Text Content */}
          <div className="order-2 lg:order-1">
            <div className="max-w-xl">
              <h2 className="font-serif-display font-bold text-4xl sm:text-5xl text-gray-900 mb-6">
                How FivoPay <span className="text-[hsl(var(--brand-blue))]">Works</span>
              </h2>
              <p className="text-xl text-gray-600 mb-4">
                One Platform, Infinite Possibilities
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Our modular architecture connects every aspect of your financial ecosystem into a unified, secure platform.
              </p>

              {/* Feature List */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-[hsl(var(--brand-blue))]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-[hsl(var(--brand-blue))]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Modular Design</h3>
                    <p className="text-sm text-muted-foreground">Flexible components that adapt to your specific needs</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-[hsl(var(--brand-blue))]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-[hsl(var(--brand-blue))]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Unified Platform</h3>
                    <p className="text-sm text-muted-foreground">Single ecosystem for all financial operations</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-[hsl(var(--brand-blue))]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-[hsl(var(--brand-blue))]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Enterprise Security</h3>
                    <p className="text-sm text-muted-foreground">Bank-level protection for all transactions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - 3D Object */}
          <div className="order-1 lg:order-2">
            <div className="relative h-[500px] lg:h-[600px] overflow-visible">
              <HowFivoPayWorksLogical3D />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
