import { useState } from "react";

const cards = [
  {
    id: "portfolio",
    label: "PORTFOLIO",
    heading: "Projects &\nCase Studies",
    body: "Web Design, Webflow Development, and Creative Development.",
    cta: null,
    defaultBg: "#3d2a8a",
    hoverBg: "#F5F5F5",
    flex: "0 0 32%",
  },
  {
    id: "contact",
    label: "GET IN TOUCH",
    heading: "Let's get to it.\ntogether.",
    body: null,
    bigText: "Start a Project",
    cta: "Contact us",
    defaultBg: "#6c3bff",
    hoverBg: "#F5F5F5",
    flex: "1 1 0",
  },
];

function FooterCard({ card }) {
  const [hovered, setHovered] = useState(false);

  const isLight = hovered;
  const textColor = isLight ? "#1a1a1a" : "#ffffff";
  const mutedColor = isLight ? "rgba(0,0,0,0.45)" : "rgba(255,255,255,0.55)";
  const arrowColor = isLight ? "#1a1a1a" : "#ffffff";
  const dividerColor = isLight ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.3)";

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: card.flex,
        minWidth: 0,
        background: hovered ? card.hoverBg : card.defaultBg,
        borderRadius: 16,
        padding: "28px 32px 32px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        cursor: "pointer",
        transition: "background 0.4s cubic-bezier(0.22,1,0.36,1)",
        position: "relative",
        overflow: "hidden",
        minHeight: 320,
      }}
    >
      {/* Top row: label + arrow */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 11,
            letterSpacing: "0.12em",
            color: mutedColor,
            transition: "color 0.35s ease",
          }}
        >
          {card.label}
        </span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          style={{
            transform: hovered ? "translate(2px,-2px)" : "none",
            transition: "transform 0.3s cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <path
            d="M4 14L14 4M14 4H7M14 4V11"
            stroke={arrowColor}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Heading */}
      <div style={{ marginTop: 20 }}>
        {card.heading.split("\n").map((line, i) => (
          <div
            key={i}
            style={{
              fontSize: "clamp(22px, 2.6vw, 30px)",
              fontWeight: 600,
              color: textColor,
              fontFamily: "'Syne', sans-serif",
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
              transition: "color 0.35s ease",
            }}
          >
            {line}
          </div>
        ))}
      </div>

      {/* Big display text (contact card only) */}
      {card.bigText && (
        <div
          style={{
            fontSize: "clamp(42px, 6vw, 76px)",
            fontWeight: 700,
            color: textColor,
            fontFamily: "'Syne', sans-serif",
            letterSpacing: "-0.04em",
            lineHeight: 1,
            marginTop: "auto",
            paddingTop: 24,
            transition: "color 0.35s ease",
          }}
        >
          {card.bigText}
        </div>
      )}

      {/* Bottom: body text or CTA */}
      <div
        style={{
          marginTop: card.bigText ? 16 : "auto",
          paddingTop: 20,
        }}
      >
        {card.body && (
          <p
            style={{
              margin: 0,
              fontSize: 13,
              color: mutedColor,
              fontFamily: "'Syne', sans-serif",
              lineHeight: 1.6,
              transition: "color 0.35s ease",
            }}
          >
            {card.body}
          </p>
        )}

        {card.cta && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 10,
              paddingTop: 10,
              borderTop: `1px solid ${dividerColor}`,
              transition: "border-color 0.35s ease",
            }}
          >
            <span
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 14,
                color: textColor,
                transition: "color 0.35s ease",
              }}
            >
              {card.cta}
            </span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              style={{
                transform: hovered ? "translateX(3px)" : "none",
                transition: "transform 0.3s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke={arrowColor}
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700&family=DM+Mono:wght@400&display=swap"
        rel="stylesheet"
      />

      {/* Outer page bg to match Refokus dark bg */}
      <div
        style={{
          minHeight: "90vh",
          background: "#0d0b18",
          display: "flex",
          alignItems: "flex-end",
          padding: "40px 24px 0",
        }}
      >
        <div style={{ width: "100%", margin: "0 auto" }}>

          {/* Cards row */}
          <div style={{ display: "flex", gap: 12, marginBottom: 28 }}>
            {cards.map((card) => (
              <FooterCard key={card.id} card={card} />
            ))}
          </div>

          {/* Footer bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "18px 4px",
              borderTop: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div style={{ display: "flex", gap: 28 }}>
              {["Cookie Preference", "Webflow Agency"].map((t) => (
                <span
                  key={t}
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: 12,
                    color: "rgba(255,255,255,0.35)",
                    cursor: "pointer",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Webflow Premium Partner badge */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 0,
                background: "#fff",
                borderRadius: 6,
                overflow: "hidden",
                height: 30,
              }}
            >
              <div
                style={{
                  background: "#4353ff",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  padding: "0 10px",
                  gap: 6,
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M17.1 7.3c-.4-1.5-1.6-2.6-3.1-2.9L9.4 3.1C8 2.8 6.5 3.3 5.5 4.3L2.9 7c-1 1-1.5 2.5-1.2 3.9l1.3 4.6c.4 1.5 1.6 2.6 3.1 2.9l4.6 1.3c1.4.4 2.9-.1 3.9-1.1l2.6-2.7c1-1 1.5-2.5 1.2-3.9l-1.3-4.7z" />
                </svg>
                <span style={{ color: "#fff", fontSize: 11, fontWeight: 700, fontFamily: "'Syne',sans-serif" }}>
                  Premium Partner
                </span>
              </div>
              {/* <div
                style={{
                  background: "#111",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  padding: "0 10px",
                }}
              >
                
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}