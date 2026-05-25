import { useEffect, useRef, useState } from "react";
import Bag1 from "../assets/branding-badge.webp";
import Bag2 from "../assets/creativedev-badge.webp";
import Bag3 from "../assets/marketing-badge.webp";

const services = [
  {
    index: "01",
    title: "The Strategy from your vision",
    body: "We download everything in your head: the business, the market, the direction, how it should all feel. Then we turn it into a single written strategic direction the whole team can point to. What the company stands for, who it's for, how it shows up, and how it makes people feel.",
    image: Bag1,
  },
  {
    index: "02",
    title: "The Identity that speaks for itself",
    body: "Logo, typography, color, motion — every visual element designed to communicate before a single word is read. We build brand systems that scale from a business card to a billboard without losing their soul.",
    image: Bag2,
  },
  {
    index: "03",
    title: "The Website that does the work",
    body: "Performance, interaction, conversion — all three. We design and build sites that feel as considered as the brand behind them, and optimised to turn the right visitors into the right clients.",
    image: Bag3,
}
];

export default function ManifestoSection({ sectionRef: forwardedSectionRef }) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeRow, setActiveRow] = useState(0);
  const rootRef = forwardedSectionRef || sectionRef;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (rootRef.current) observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative w-full bg-white overflow-hidden"
      style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
    >
      {/* ── Manifesto headline ── */}
      <div className="px-8 pt-20 pb-16 max-w-full mx-auto">
        <div className="overflow-hidden ">
          <h2
            style={{
              fontSize: "6rem",
              fontWeight: 500,
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              color: "#0a0a0a",
              paddingLeft: "30%",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(60px)",
              transition: "opacity 0.9s ease, transform 0.9s cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            We don't just build<br />
            brands, we shape how<br />
            people feel about them.
          </h2>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="w-full h-0.5 bg-black" />

      {/* ── Service rows ── */}
      <div className="max-w-350 mx-auto">
        {services.map((s, i) => (
          <ServiceRow
            key={s.index}
            service={s}
            index={i}
            isActive={activeRow === i}
            visible={visible}
            onHover={() => setActiveRow(i)}
          />
        ))}
      </div>

      {/* ── Bottom CTA strip ── */}
      <div
        className="border-t border-black/10 px-8 py-12 flex items-center justify-between max-w-350 mx-auto"
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 0.8s ease 0.9s",
        }}
      >
        
      </div>
    </section>
  );
}

function ServiceRow({ service, index, isActive, visible, onHover }) {
  const delay = `${0.15 + index * 0.12}s`;

  return (
    <div
      className="group border-b-2 border-black  cursor-default"
      onMouseEnter={onHover}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.7s ease ${delay}, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}`,
      }}
    >
      <div className="grid grid-cols-[1fr_1fr_auto] lg:grid-cols-[280px_1fr_420px] gap-0 items-start px-8 py-10">

        {/* Col 1: Index + title */}
        <div className="pr-8 pt-1">
          <span className="text-[10px] tracking-[0.24em] uppercase text-black/25 font-medium block mb-3">
            {service.index}
          </span>
          <h3
            style={{
              fontSize: "2rem",
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              color: "#0a0a0a",
            }}
          >
            {service.title}
          </h3>
        </div>

        {/* Col 2: Body copy */}
        <div className="px-8 pt-1 ">
          <p
            style={{
              fontSize: "1rem",
              lineHeight: 1.7,
              color: "#000",
              maxWidth: "520px",
              fontWeight: 100,
            }}
          >
            {service.body}
          </p>

          
        </div>

        {/* Col 3: Image */}
        <div
          className="overflow-hidden"
          style={{
            borderRadius: "6px",
            width: "100%",
            height: "clamp(160px, 18vw, 240px)",
          }}
        >
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
            style={{
              transform: isActive ? "scale(1.04)" : "scale(1.0)",
              transition: "transform 0.7s cubic-bezier(0.16,1,0.3,1)",
            }}
          />
        </div>
      </div>
    </div>
  );
}