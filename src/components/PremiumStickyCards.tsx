import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CreditCard, Shield, Zap, Users, TrendingUp, ArrowRight } from "lucide-react";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

interface PremiumCard {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  delay: number;
  color: string;
  href: string;
}

const premiumCards: PremiumCard[] = [
  {
    id: "card1",
    icon: <CreditCard className="h-6 w-6" />,
    title: "Smart Transactions",
    description: "Process payments instantly with AI-powered fraud detection and real-time monitoring.",
    features: ["Instant Processing", "AI Security", "Real-time Tracking", "Multi-currency"],
    delay: 0,
    color: "from-[hsl(var(--brand-blue))] to-[hsl(var(--brand-cyan))]",
    href: "/transactions"
  },
  {
    id: "card2",
    icon: <Shield className="h-6 w-6" />,
    title: "Bank-level Security",
    description: "Military-grade encryption with biometric authentication and zero-knowledge proof protocols.",
    features: ["256-bit Encryption", "Biometric Auth", "Zero-knowledge Proof", "Compliance Ready"],
    delay: 0,
    color: "from-[hsl(var(--brand-purple))] to-[hsl(var(--brand-magenta))]",
    href: "/security"
  },
  {
    id: "card3",
    icon: <Zap className="h-6 w-6" />,
    title: "Lightning Fast",
    description: "Process thousands of transactions per second with our optimized blockchain infrastructure.",
    features: ["10k+ TPS", "Low Latency", "Auto-scaling", "Global Network"],
    delay: 0,
    color: "from-[hsl(var(--brand-orange))] to-[hsl(38, 92%, 50%))]",
    href: "/performance"
  },
  {
    id: "card4",
    icon: <Users className="h-6 w-6" />,
    title: "Global Community",
    description: "Join millions of users worldwide in our decentralized financial ecosystem.",
    features: ["2M+ Users", "180+ Countries", "24/7 Support", "Multi-language"],
    delay: 0,
    color: "from-[hsl(var(--brand-cyan))] to-[hsl(var(--brand-teal))]",
    href: "/community"
  }
];

export function PremiumStickyCards() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current;

    if (!section || !cards.length) return;

    // Set initial positions
    gsap.set(cards, {
      y: (index) => index * 100, // Stack cards vertically
      scale: 0.8,
      opacity: 0.5,
      rotationY: 15
    });

    // Create ScrollTrigger for sticky section
    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      pin: true, // Pin the section
      scrub: 1, // Smooth scrubbing
      onUpdate: (self) => {
        const progress = self.progress;
        
        // Animate each card based on scroll progress
        cards.forEach((card, index) => {
          if (!card) return;
          
          const cardProgress = Math.max(0, Math.min(1, (progress - index * 0.25) * 4));
          
          // Card entrance animation
          if (cardProgress < 0.5) {
            gsap.to(card, {
              y: -200 + (index * 50), // Move up and stack
              scale: 0.9 + (cardProgress * 0.2),
              opacity: 0.7 + (cardProgress * 0.6),
              rotationY: 15 - (cardProgress * 15),
              duration: 0.3,
              ease: "power2.out"
            });
          } else {
            // Card reveal animation
            gsap.to(card, {
              y: index * 30, // Spread out horizontally
              scale: 1,
              opacity: 1,
              rotationY: 0,
              duration: 0.5,
              ease: "back.out(1.7)"
            });
          }
        });
      }
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div ref={sectionRef} className="premium-sticky-section">
      <div className="premium-cards-container">
        <div className="premium-background">
          {/* Animated background elements */}
          <div className="floating-shapes">
            <div className="shape shape-1" />
            <div className="shape shape-2" />
            <div className="shape shape-3" />
          </div>
        </div>

        {/* Cards */}
        {premiumCards.map((card, index) => (
          <div
            key={card.id}
            ref={el => cardsRef.current[index] = el}
            className="premium-card"
            style={{
              zIndex: premiumCards.length - index
            }}
          >
            <div className="card-content">
              {/* Icon */}
              <div className="card-icon">
                <div className={`icon-wrapper ${card.color}`}>
                  {card.icon}
                </div>
              </div>

              {/* Content */}
              <div className="card-text">
                <h3 className="card-title">{card.title}</h3>
                <p className="card-description">{card.description}</p>
                
                {/* Features */}
                <div className="card-features">
                  {card.features.map((feature, idx) => (
                    <div key={idx} className="feature-item">
                      <TrendingUp className="feature-icon" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="card-cta">
                  <a href={card.href} className="cta-button">
                    Learn More
                    <ArrowRight className="cta-arrow" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CSS */}
      <style>{`
        .premium-sticky-section {
          height: 400vh;
          position: relative;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
          overflow: hidden;
        }

        .premium-cards-container {
          position: relative;
          width: 100%;
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .premium-background {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 70%);
        }

        .floating-shapes {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .shape {
          position: absolute;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1));
          filter: blur(40px);
        }

        .shape-1 {
          width: 300px;
          height: 300px;
          top: 10%;
          left: 10%;
          animation: float 6s ease-in-out infinite;
        }

        .shape-2 {
          width: 200px;
          height: 200px;
          top: 60%;
          right: 15%;
          animation: float 8s ease-in-out infinite reverse;
        }

        .shape-3 {
          width: 150px;
          height: 150px;
          bottom: 20%;
          left: 20%;
          animation: float 10s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }

        .premium-card {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 320px;
          height: 400px;
          transform: translate(-50%, -50%);
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          overflow: hidden;
        }

        .card-content {
          padding: 24px;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .card-icon {
          margin-bottom: 16px;
        }

        .icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .card-text {
          flex: 1;
        }

        .card-title {
          font-size: 18px;
          font-weight: 700;
          color: white;
          margin-bottom: 8px;
          line-height: 1.2;
        }

        .card-description {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.7);
          line-height: 1.5;
          margin-bottom: 16px;
        }

        .card-features {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 20px;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.6);
        }

        .feature-icon {
          width: 16px;
          height: 16px;
          color: #3b82f6;
        }

        .card-cta {
          margin-top: auto;
        }

        .cta-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          color: white;
          padding: 12px 20px;
          border-radius: 12px;
          text-decoration: none;
          font-weight: 600;
          font-size: 14px;
          transition: all 0.3s ease;
        }

        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(59, 130, 246, 0.3);
        }

        .cta-arrow {
          width: 16px;
          height: 16px;
          transition: transform 0.3s ease;
        }

        .cta-button:hover .cta-arrow {
          transform: translateX(4px);
        }
      `}</style>
    </div>
  );
}
