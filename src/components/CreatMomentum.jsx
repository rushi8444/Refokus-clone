import { useState, useRef, useCallback } from "react";
import project1_1 from "../assets/project1.1.png";
import project1_2 from "../assets/project1.2.png";
import project1_3 from "../assets/project1.3.png";
import project2_1 from "../assets/project2.1.png";
import project2_2 from "../assets/project2.2.png";
import project2_3 from "../assets/project2.3.png";

const projects = [
  {
    id: 1,
    name: "Meridian",
    description: "AEO tool to see what AI is saying about your brand, discover improvement opportunities, and take action before anyone else.",
    services: ["BRANDING", "WEB DESIGN", "WEBFLOW DEVELOPMENT", "STRATEGY"],
    country: "US",
    bgColor: "#E8622A",
    textColor: "#fff",
    screenshots: [
      { bg: "#f5f0eb", content: (<img src={project1_1} alt="Meridian 1" className="w-full h-full object-cover" />) },
      { bg: "#1a1a2e", content: (<img src={project1_2} alt="Meridian 2" className="w-full h-full object-cover" />) },
      { bg: "#f5f0eb", content: (<img src={project1_3} alt="Meridian 3" className="w-full h-full object-cover" />) },
    ],
  },
  {
    id: 2,
    name: "Heimdall Power",
    description: "Blending Scandinavian design, 3D visuals, and subtle interactions to showcase Heimdall Power energy tech.",
    services: ["3D ANIMATIONS", "BRANDING", "CREATIVE DEVELOPMENT", "WEB DESIGN", "WEBFLOW DEVELOPMENT"],
    country: "NORWAY",
    bgColor: "#D94F3A",
    textColor: "#fff",
    screenshots: [
      { bg: "#1a1a1a", content: (<img src={project2_1} alt="Heimdall 1" className="w-full h-full object-cover" />) },
      { bg: "#2a3a4a", content: (<img src={project2_2} alt="Heimdall 2" className="w-full h-full object-cover" />) },
      { bg: "#e8e8e0", content: (<img src={project2_3} alt="Heimdall 3" className="w-full h-full object-cover" />) },
    ],
  },
];

function ProjectRow({ project }) {
  const rowRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [scale, setScale] = useState(1);
  const rafRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (!rowRef.current) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = rowRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const dx = x - 0.5;
      const dy = y - 0.5;
      const dist = Math.sqrt(dx * dx + dy * dy);
      // At center (dist=0): scale=1.03, at edge (dist~0.7): scale=0.97
      const newScale = 1.03 - dist * 0.085;
      setScale(Math.max(0.96, newScale));
    });
  }, []);

  const handleMouseEnter = () => {
    setHovered(true);
    setScale(1.03);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setScale(1);
  };

  return (
    <div
      ref={rowRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      style={{
        width: "100%",
        background: hovered ? project.bgColor : "#111",
        transform: `scale(${scale})`,
        transition: hovered
          ? "background 0.45s cubic-bezier(0.22,1,0.36,1), transform 0.28s cubic-bezier(0.22,1,0.36,1)"
          : "background 0.5s cubic-bezier(0.22,1,0.36,1), transform 0.9s cubic-bezier(0.22,1,0.36,1)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        cursor: "default",
        willChange: "transform, background",
        position: "relative",
        zIndex: hovered ? 10 : 1,
        transformOrigin: "center center",
      }}
    >
      {/* Info row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          alignItems: "end",
          padding: "40px 48px 32px",
          gap: 24,
          color: project.textColor,
        }}
      >
        {/* Left: Name + CTA */}
        <div>
          <h2
            style={{
              margin: "0 0 28px",
              fontSize: "clamp(28px, 3.5vw, 42px)",
              fontWeight: 700,
              color: hovered ? "#fff" : "#fff",
              fontFamily: "'Syne', sans-serif",
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
              transition: "color 0.3s ease",
            }}
          >
            {project.name}
          </h2>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              paddingTop: 16,
              borderTop: `1px solid ${hovered ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.15)"}`,
              transition: "border-color 0.3s ease",
              cursor: "pointer",
            }}
          >
            <span
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 12,
                color: hovered ? "#fff" : "rgba(255,255,255,0.55)",
                letterSpacing: "0.06em",
                transition: "color 0.3s ease",
              }}
            >
              View Case Study
            </span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ transition: "transform 0.3s ease", transform: hovered ? "translateX(4px)" : "none" }}>
              <path d="M3 8h10M9 4l4 4-4 4" stroke={hovered ? "#fff" : "rgba(255,255,255,0.55)"} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Center: Description */}
        <div>
          <p
            style={{
              margin: 0,
              fontSize: "clamp(13px, 1.2vw, 15px)",
              color: hovered ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.5)",
              lineHeight: 1.65,
              fontFamily: "'Syne', sans-serif",
              transition: "color 0.3s ease",
            }}
          >
            {project.description}
          </p>
        </div>

        {/* Right: Services + Country */}
        <div style={{ textAlign: "right" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 3, marginBottom: 16 }}>
            {project.services.map((s) => (
              <span
                key={s}
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 10,
                  color: hovered ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.35)",
                  letterSpacing: "0.08em",
                  transition: "color 0.3s ease",
                }}
              >
                {s}
              </span>
            ))}
          </div>
          <span
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 10,
              color: hovered ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.2)",
              letterSpacing: "0.12em",
              transition: "color 0.3s ease",
            }}
          >
            {project.country}
          </span>
        </div>
      </div>

      {/* Screenshots — slide up on hover */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 12,
          padding: "0 24px",
          height: hovered ? 280 : 0,
          overflow: "hidden",
          transition: "height 0.9s cubic-bezier(0.22,1,0.36,1)",
          opacity: hovered ? 1 : 0,
        }}
      >
        {project.screenshots.map((ss, i) => (
          <div
            key={i}
            style={{
              borderRadius: "12px 12px 0 0",
              overflow: "hidden",
              height: 268,
              position: "relative",
              transform: hovered ? "translateY(0)" : "translateY(40px)",
              transition: `transform 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 0.08}s`,
              boxShadow: "0 -4px 30px rgba(0,0,0,0.25)",
            }}
          >
            {ss.content}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CreatMomentum() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />

      <div
        style={{
          minHeight: "100vh",
          background: "#0a0a0a",
          fontFamily: "'Syne', sans-serif",
          overflowX: "hidden",
        }}
      >
        {/* Header */}
        <div style={{ padding: "80px 48px 60px" }} >
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 40 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#fff" }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "0.18em" }}>
              CREATING MOMENTUM /
            </span>
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: "5rem",
              fontWeight: 600,
              color: "#fff",
              letterSpacing: "-0.03em",
              lineHeight: 1.0,
              
            }}
          >
            Our clients have ambitious visions,
            <br />
            we make people feel them.
          </h1>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "rgba(255,255,255,0.06)", margin: "0 0 0 0" }} />

        {/* Project rows */}
        <div style={{ position: "relative" }}>
          {projects.map((p) => (
            <ProjectRow key={p.id} project={p} />
          ))}
        </div>
      </div>
    </>
  );
}