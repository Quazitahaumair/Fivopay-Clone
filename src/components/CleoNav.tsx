interface FivopayNavProps {
  variant?: "light" | "dark";
}

export function CleoNav({ variant = "light" }: FivopayNavProps) {
  const pill = variant === "light" ? "pill-light" : "pill-dark";
  const linkColor = variant === "light" ? "text-[oklch(0.2_0.01_270)]" : "text-white";
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex items-center justify-between px-4 sm:px-8">
      <a
        href="/"
        className="pointer-events-auto flex items-center justify-center transition-colors duration-500"
        style={{ 
          width: '220px', 
          height: '80px',
          transform: 'translateY(-20px)'
        }}
      >
        <img 
          src="/fivopay-logo.png" 
          alt="FivoPay" 
          className="w-full h-full object-contain"
          style={{
            filter: "none"
          }}
        />
      </a>

      <nav
        className={`pointer-events-auto hidden rounded-full ${pill} px-2 py-1.5 transition-colors duration-500 sm:flex sm:items-center sm:gap-1`}
      >
        {[
          ["Home", "/"],
          ["Products", "/products"],
          ["About", "/about"],
          ["Security", "/security"],
          ["Contact", "/contact"],
        ].map(([l, h]) => (
          <a
            key={l}
            href={h}
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${linkColor} transition-colors hover:bg-white/30`}
          >
            {l}
          </a>
        ))}
      </nav>

      <a
        href="/contact"
        className={`pointer-events-auto rounded-full ${pill} px-5 py-2.5 text-sm font-medium transition-colors duration-500`}
      >
        Get Started
      </a>
    </header>
  );
}
