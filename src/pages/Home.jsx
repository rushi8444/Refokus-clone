import { useEffect, useRef, useState } from "react";
import IntroSection from "../components/IntroSection";
import ManifestoSection from "../components/ManifestoSection";
import LogoMarquee from "../components/Logomarquee";
import CreatMomentum from "../components/CreatMomentum";
import Footer from "../components/Footer";
import RefokusFooter from "../components/Refokusfooter";

const NUM_LINES = 42;

export default function Home() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const frameRef = useRef(null);
  const tRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const manifestoSectionRef = useRef(null);
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const [isManifestoActive, setIsManifestoActive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };
    window.addEventListener("mousemove", handleMouseMove);

    const draw = () => {
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const t = tRef.current;

      ctx.clearRect(0, 0, W, H);

      // Background gradient
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#08061a");
      bg.addColorStop(0.5, "#0d0a22");
      bg.addColorStop(1, "#060415");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Vertical animated lines
      for (let i = 0; i < NUM_LINES; i++) {
        const baseX = (i / (NUM_LINES - 1)) * W;
        const dist = Math.abs(mx - i / (NUM_LINES - 1));
        const prox = Math.max(0, 1 - dist * 3.8);
        const phase = (i / NUM_LINES) * Math.PI * 2;
        const wave = Math.sin(t * 0.85 + phase) * 10 * prox;
        const x = baseX + wave;
        const alpha = Math.min(1, 0.09 + prox * 0.6 + Math.sin(t * 1.6 + phase * 2.5) * 0.03);
        const r = Math.round(60 + prox * 130);
        const g = Math.round(10 + prox * 20);
        const b = Math.round(185 + prox * 65);

        const grad = ctx.createLinearGradient(x, 0, x, H);
        grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
        grad.addColorStop(0.12, `rgba(${r},${g},${b},${alpha})`);
        grad.addColorStop(0.88, `rgba(${r},${g},${b},${alpha})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 0.65 + prox * 1.4;
        ctx.stroke();
      }

      // Mouse glow
      const gx = mx * W;
      const gy = my * H;
      const radial = ctx.createRadialGradient(gx, gy, 0, gx, gy, W * 0.42);
      radial.addColorStop(0, "rgba(120, 50, 240, 0.15)");
      radial.addColorStop(1, "rgba(120, 50, 240, 0)");
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, W, H);

      // Bottom vignette
      const vignette = ctx.createLinearGradient(0, H * 0.6, 0, H);
      vignette.addColorStop(0, "rgba(8,6,26,0)");
      vignette.addColorStop(1, "rgba(8,6,26,0.7)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, W, H);

      tRef.current += 0.016;
      frameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollYRef.current;

      if (Math.abs(currentScrollY - lastScrollYRef.current) > 4) {
        setIsNavbarVisible(!scrollingDown);
      }

      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const section = manifestoSectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsManifestoActive(entry.isIntersecting);
      },
      {
        threshold: 0.25,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const navbarButtonClassName = `border text-[11px] tracking-[0.14em] font-semibold px-5 py-2 rounded-full transition-colors duration-200 uppercase ${
    isManifestoActive
      ? "border-black/30 text-black hover:bg-black/5"
      : "border-white/30 text-white hover:bg-white/10"
  }`;

  return (
    <>
      <div className="relative w-full h-screen overflow-hidden bg-[#08061a] font-sans">
      {/* Animated Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
      />

      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-20 flex items-center justify-between px-8 py-5 transition-transform duration-300 ease-out ${
          isNavbarVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <button className={navbarButtonClassName}>
          Menu
        </button>

        {/* Center Logo */}
        <div className="flex items-center justify-center">
          <img src="https://cdn.prod.website-files.com/64fecceda7b376ccd0b96a90/64fecceda7b376ccd0b96b2d_favicon.png" alt="logo" className="w-8 h-8" />
        </div>

        <button className={navbarButtonClassName}>
          Contact
        </button>
      </nav>

      {/* Center Hero Logo */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        <div
          className="animate-pulse-slow"
          style={{
            filter:
              "drop-shadow(0 0 80px rgba(160, 80, 255, 0.7)) drop-shadow(0 0 30px rgba(120, 50, 220, 0.5))",
          }}
        >
          <HeroLogo />
        </div>
      </div>

      {/* Grid overlay on logo area */}
      <div
        className="absolute inset-0 z-9 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(120,60,200,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(120,60,200,0.07) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse 50% 50% at 50% 50%, black 0%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 50% 50% at 50% 50%, black 0%, transparent 70%)",
        }}
      />

      {/* Bottom Hero Text */}
      <div className="absolute bottom-0 left-0 right-0 z-20 px-10 pb-12">
        {/* Tagline */}
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 block" />
          <p className="text-[11px] tracking-[0.22em] uppercase text-violet-300/70 font-medium">
            Brand &amp; Web Agency /
          </p>
        </div>

        {/* Main Headline */}
        <h1
          className="text-white font-black leading-[1.03] tracking-tight max-w-[60%]"
          style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.8rem)" }}
        >
          Make your brand look &amp; feel as amazing as your vision.
        </h1>
      </div>

      

      {/* Scroll indicator */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className="block w-px bg-white/20"
            style={{ height: i === 2 ? "24px" : "12px" }}
          />
        ))}
      </div>

      {/* Inline keyframes for pulse-slow */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.82; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
      </div>
      <IntroSection id="work-section" />
      <ManifestoSection sectionRef={manifestoSectionRef} />
      <LogoMarquee />
      <CreatMomentum />
      <Footer/>
      <RefokusFooter/>
    </>
  );
}

function NavLogo() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 8 8"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="navGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e9d5ff" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      {/* Top horizontal pill */}
      <rect x="2" y="0.5" width="4.6" height="1.2" rx="0.6" fill="url(#navGrad)" />
      {/* Left vertical bar */}
      <rect x="2" y="0.5" width="1.2" height="4.1" rx="0.4" fill="url(#navGrad)" />
      {/* Diagonal arrow */}
      <g transform="translate(3.15, 3.3) rotate(-45)">
        <rect x="-0.58" y="-2.1" width="1.16" height="3.1" rx="0.4" fill="url(#navGrad)" />
      </g>
    </svg>
  );
}

function HeroLogo() {
  return (
    <svg
      width="260"
      height="260"
      viewBox="0 0 8 8"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="heroGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f0abfc" />
          <stop offset="40%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#6d28d9" />
        </linearGradient>
        <linearGradient id="heroGrad2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e879f9" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      {/* Top horizontal pill */}
      <rect x="2" y="0.5" width="4.6" height="1.2" rx="0.6" fill="url(#heroGrad)" />
      {/* Left vertical bar */}
      <rect x="2" y="0.5" width="1.2" height="4.1" rx="0.4" fill="url(#heroGrad2)" />
      {/* Diagonal arrow pointing top-left */}
      <g transform="translate(3.15, 3.3) rotate(-45)">
        <rect x="-0.58" y="-2.1" width="1.16" height="3.1" rx="0.4" fill="url(#heroGrad)" />
      </g>
    </svg>
  );
}