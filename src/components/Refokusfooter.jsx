import { useState } from "react";

const NAV_SECTIONS = [
  {
    label: "Services",
    links: [
      { text: "Branding", href: "#" },
      { text: "Web Design", href: "#" },
      { text: "Webflow Development", href: "#" },
      { text: "Creative Development", href: "#" },
    ],
  },
  {
    label: "Solutions",
    links: [
      { text: "Startups", href: "#" },
      { text: "Enterprise", href: "#" },
      { text: "Venture Capital", href: "#" },
      { text: "Marketing Campaigns", href: "#" },
    ],
  },
  {
    label: "Company",
    links: [
      { text: "Work", href: "#work-section", isScroll: true },
      { text: "About", href: "#" },
      { text: "News", href: "#" },
      { text: "Careers", href: "#" },
    ],
  },
  {
    label: "Connect",
    links: [
      { text: "Contact", href: "#" },
      { text: "LinkedIn", href: "#" },
      { text: "Instagram", href: "#" },
      { text: "Twitter / X", href: "#" },
    ],
  },
];

const BADGE_ITEMS = [
  "Webflow Partner",
  "Award-Winning",
  "Est. 2020",
];

export default function RefokusFooter() {
  const [hovered, setHovered] = useState(null);

  return (
    <footer style={{
      background: "#0a0a0a",
      color: "#e8e4dc",
      fontFamily: "'DM Sans', 'Helvetica Neue', Arial, sans-serif",
      padding: "0",
      borderTop: "1px solid rgba(255,255,255,0.07)",
      minWidth: "320px",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&family=DM+Serif+Display:ital@0;1&display=swap');
        .rfk-link {
          color: rgba(232,228,220,0.5);
          text-decoration: none;
          font-size: 13px;
          font-weight: 400;
          letter-spacing: 0.01em;
          transition: color 0.2s ease;
          display: block;
          padding: 3px 0;
          line-height: 1.6;
        }
        .rfk-link:hover { color: #e8e4dc; }
        .rfk-badge {
          display: inline-flex;
          align-items: center;
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 100px;
          padding: 5px 14px;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(232,228,220,0.45);
        }
        .rfk-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #e8e4dc;
          color: #0a0a0a;
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.04em;
          padding: 12px 24px;
          border-radius: 100px;
          transition: background 0.2s ease, transform 0.15s ease;
        }
        .rfk-cta:hover { background: #fff; transform: translateY(-1px); }
        .rfk-arrow {
          width: 16px;
          height: 16px;
          transition: transform 0.2s ease;
        }
        .rfk-cta:hover .rfk-arrow { transform: translate(2px, -2px); }
        .rfk-divider {
          border: none;
          border-top: 1px solid rgba(255,255,255,0.07);
          margin: 0;
        }
        .rfk-col-label {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(232,228,220,0.3);
          margin: 0 0 16px 0;
        }
      `}</style>


      <hr className="rfk-divider" />

      {/* Nav columns */}
      <div style={{
        padding: "48px 48px 40px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
        gap: "40px",
      }}>
        {NAV_SECTIONS.map((section) => (
          <div key={section.label}>
            <p className="rfk-col-label">{section.label}</p>
            <nav>
              {section.links.map((link) => (
                <a
                  key={link.text}
                  href={link.href}
                  className="rfk-link"
                  onClick={(e) => {
                    if (link.isScroll) {
                      e.preventDefault();
                      const element = document.querySelector(link.href);
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  {link.text}
                </a>
              ))}
            </nav>
          </div>
        ))}
      </div>

      <hr className="rfk-divider" />

      {/* Bottom bar */}
      <div style={{
        padding: "20px 48px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "12px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <span style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: "17px",
            letterSpacing: "-0.01em",
            color: "#e8e4dc",
          }}>Refokus</span>
          <span style={{ color: "rgba(232,228,220,0.25)", fontSize: "12px" }}>
            © {new Date().getFullYear()} — Brand & Web Agency
          </span>
        </div>
        <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <a href="https://www.refokus.com/webflow-agency" style={{
            fontSize: "11px",
            color: "rgba(232,228,220,0.3)",
            textDecoration: "none",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
          onMouseOver={e => e.target.style.color = "rgba(232,228,220,0.7)"}
          onMouseOut={e => e.target.style.color = "rgba(232,228,220,0.3)"}
          >
            Webflow Agency
          </a>
          <a href="https://www.webflow-tools.refokus.com/" style={{
            fontSize: "11px",
            color: "rgba(232,228,220,0.3)",
            textDecoration: "none",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
          onMouseOver={e => e.target.style.color = "rgba(232,228,220,0.7)"}
          onMouseOut={e => e.target.style.color = "rgba(232,228,220,0.3)"}
          >
            Tools
          </a>
        </div>
      </div>
    </footer>
  );
}