import { useEffect, useRef, useState } from "react";

export default function IntroSection({ id }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [textVisible, setTextVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          setTimeout(() => setTextVisible(true), 300);
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#08061a] overflow-hidden flex flex-col justify-between"
      id="work-section"
    >
      {/* Top rule */}
      <div className="w-full h-px bg-white/10" />

      {/* Top label row */}
      <div className="relative z-10 flex items-center justify-between px-10 pt-10 pb-6">
        <div
          className="flex items-center gap-3"
          style={{
            opacity: textVisible ? 1 : 0,
            transform: textVisible ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <span className="text-[10px] tracking-[0.28em] uppercase text-white/30 font-medium">
            002
          </span>
          <span className="w-8 h-px bg-white/20 block" />
          <span className="text-[10px] tracking-[0.28em] uppercase text-violet-300/60 font-medium">
            Our Story
          </span>
        </div>

        <div
          style={{
            opacity: textVisible ? 1 : 0,
            transform: textVisible ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s",
          }}
        >
          <span className="text-[10px] tracking-[0.22em] uppercase text-white/25 font-medium">
            Est. 2019
          </span>
        </div>
      </div>

      {/* Main content: headline left + video right */}
      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center gap-12 lg:gap-0 px-10 flex-1">
        {/* Left: Large headline */}
        <div className="lg:w-1/2 lg:pr-16 flex-shrink-0">
          <div className="overflow-hidden mb-2">
            <p
              style={{
                opacity: textVisible ? 1 : 0,
                transform: textVisible ? "translateY(0)" : "translateY(100%)",
                transition: "opacity 0.8s ease 0.1s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s",
                fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
                fontWeight: 900,
                lineHeight: 1.0,
                letterSpacing: "-0.03em",
                color: "white",
              }}
            >
              We craft
            </p>
          </div>
          <div className="overflow-hidden mb-2">
            <p
              style={{
                opacity: textVisible ? 1 : 0,
                transform: textVisible ? "translateY(0)" : "translateY(100%)",
                transition: "opacity 0.8s ease 0.2s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s",
                fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
                fontWeight: 900,
                lineHeight: 1.0,
                letterSpacing: "-0.03em",
                color: "white",
              }}
            >
              digital worlds
            </p>
          </div>
          <div className="overflow-hidden mb-8">
            <p
              style={{
                opacity: textVisible ? 1 : 0,
                transform: textVisible ? "translateY(0)" : "translateY(100%)",
                transition: "opacity 0.8s ease 0.3s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.3s",
                fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
                fontWeight: 900,
                lineHeight: 1.0,
                letterSpacing: "-0.03em",
                background: "linear-gradient(135deg, #e879f9 0%, #c084fc 40%, #7c3aed 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              that convert.
            </p>
          </div>

          {/* Body copy */}
          <p
            className="text-white/45 leading-relaxed max-w-sm"
            style={{
              fontSize: "clamp(0.85rem, 1.2vw, 1rem)",
              opacity: textVisible ? 1 : 0,
              transform: textVisible ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 0.8s ease 0.45s, transform 0.8s ease 0.45s",
            }}
          >
            We're a brand and web studio obsessed with the intersection of
            emotion and performance. Every pixel, every word, every interaction
            — designed with purpose.
          </p>

          {/* CTA */}
          <div
            className="mt-10 flex items-center gap-6"
            style={{
              opacity: textVisible ? 1 : 0,
              transform: textVisible ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 0.8s ease 0.58s, transform 0.8s ease 0.58s",
            }}
          >
            <button
              onClick={() => document.getElementById('work-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center gap-3 text-white text-[11px] tracking-[0.18em] uppercase font-semibold"
            >
              <span
                className="flex items-center justify-center w-10 h-10 rounded-full border border-violet-500/50 group-hover:bg-violet-600/30 transition-colors duration-300"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7H12M8 3L12 7L8 11" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              Our Work
            </button>

            <div className="w-px h-4 bg-white/15" />

            <button className="text-[11px] tracking-[0.18em] uppercase text-white/35 font-medium hover:text-white/60 transition-colors duration-200">
              About Us
            </button>
          </div>
        </div>

        {/* Right: Video */}
        <div
          className="lg:w-1/2 relative"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0) scale(1)" : "translateY(40px) scale(0.97)",
            transition: "opacity 1s ease 0.2s, transform 1s cubic-bezier(0.16,1,0.3,1) 0.2s",
          }}
        >
          {/* Decorative corner marks */}
          <CornerMarks />

          {/* Video container */}
          <div
            className="relative overflow-hidden"
            style={{ borderRadius: "4px" }}
          >
            <video
              ref={videoRef}
              src="https://files.refokus.com/storage/v1/object/public/Website%20Assets/people-short.webm"
              autoPlay
              loop
              muted
              playsInline
              className="w-full object-cover"
              style={{ height: "clamp(320px, 45vw, 560px)" }}
            />

            {/* Violet overlay tint */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(8,6,26,0.25) 0%, rgba(60,20,120,0.15) 50%, rgba(8,6,26,0.55) 100%)",
              }}
            />

            {/* Bottom caption strip */}
            <div
              className="absolute bottom-0 left-0 right-0 px-5 py-4 flex items-center justify-between"
              style={{
                background:
                  "linear-gradient(0deg, rgba(8,6,26,0.8) 0%, transparent 100%)",
              }}
            >
              <span className="text-[10px] tracking-[0.22em] uppercase text-white/50">
                The team behind the vision
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400 block animate-pulse" />
                <span className="text-[10px] tracking-[0.16em] uppercase text-violet-300/70">
                  Live
                </span>
              </span>
            </div>
          </div>

          {/* Floating stat card */}
          <div
            className="absolute -left-6 bottom-12 backdrop-blur-sm border border-white/10 px-5 py-4"
            style={{
              background: "rgba(18, 12, 40, 0.85)",
              borderRadius: "6px",
              opacity: textVisible ? 1 : 0,
              transform: textVisible ? "translateX(0)" : "translateX(-20px)",
              transition: "opacity 0.8s ease 0.7s, transform 0.8s ease 0.7s",
            }}
          >
            <p className="text-[10px] tracking-[0.2em] uppercase text-white/35 mb-1">
              Projects shipped
            </p>
            <p
              className="font-black text-white"
              style={{ fontSize: "2rem", lineHeight: 1, letterSpacing: "-0.04em" }}
            >
              240<span className="text-violet-400">+</span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 px-10 pb-10 pt-8 flex items-end justify-between">
        <div
          className="flex items-center gap-8"
          style={{
            opacity: textVisible ? 1 : 0,
            transition: "opacity 0.8s ease 0.8s",
          }}
        >
          {["Strategy", "Design", "Development", "Growth"].map((s, i) => (
            <span
              key={s}
              className="text-[10px] tracking-[0.22em] uppercase text-white/25 font-medium hover:text-white/50 transition-colors duration-200 cursor-default"
            >
              {s}
            </span>
          ))}
        </div>

        {/* Scroll line */}
        <div className="flex flex-col items-center gap-1">
          {[...Array(4)].map((_, i) => (
            <span
              key={i}
              className="block w-px bg-white/15"
              style={{ height: i === 1 ? "20px" : "10px" }}
            />
          ))}
        </div>
      </div>

      {/* Subtle ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 70% 50%, rgba(109,40,217,0.08) 0%, transparent 70%)",
        }}
      />

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        .animate-pulse { animation: pulse 2s ease-in-out infinite; }
      `}</style>
    </section>
  );
}

function CornerMarks() {
  const corner = "absolute w-4 h-4 border-white/25";
  return (
    <>
      <span className={`${corner} top-0 left-0`}
        style={{ borderTop: "1px solid", borderLeft: "1px solid", borderColor: "rgba(255,255,255,0.2)" }} />
      <span className={`${corner} top-0 right-0`}
        style={{ borderTop: "1px solid", borderRight: "1px solid", borderColor: "rgba(255,255,255,0.2)" }} />
      <span className={`${corner} bottom-0 left-0`}
        style={{ borderBottom: "1px solid", borderLeft: "1px solid", borderColor: "rgba(255,255,255,0.2)" }} />
      <span className={`${corner} bottom-0 right-0`}
        style={{ borderBottom: "1px solid", borderRight: "1px solid", borderColor: "rgba(255,255,255,0.2)" }} />
    </>
  );
}