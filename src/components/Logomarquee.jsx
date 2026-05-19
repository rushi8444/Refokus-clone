export default function LogoMarquee() {
  const logos = [
    { name: "Yahoo", svg: YahooLogo },
    { name: "Spotify", svg: SpotifyLogo },
    { name: "BASF", svg: BASFLogo },
    { name: "Haufe", svg: HaufeLogo },
    { name: "Mural", svg: MuralLogo },
    { name: "Heimdall Power", svg: HeimdallLogo },
    { name: "GoodRoots", svg: GoodRootsLogo },
    { name: "Josys", svg: JosysLogo },
    { name: "Frame", svg: FrameLogo },
  ];

  // Duplicate for seamless loop
  const track = [...logos, ...logos];

  return (
    <div
      className="w-full bg-white overflow-hidden  py-10 "
      style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
    >
      <div className="relative flex mt-[3rem] mb-[5rem]">
        <div className="flex animate-marquee whitespace-nowrap">
          {track.map((logo, i) => {
            const Svg = logo.svg;
            return (
              <div
                key={i}
                className="flex items-center justify-center mx-10 flex-shrink-0  hover:opacity-100 transition-opacity duration-300"
                style={{ minWidth: "120px" }}
              >
                <Svg />
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 28s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}

/* ── Logo SVGs ─────────────────────────────────────────────── */

function YahooLogo() {
  return (
    <svg width="100" height="36" viewBox="0 0 100 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="28" fontFamily="'Helvetica Neue',Helvetica,Arial,sans-serif" fontSize="30" fontWeight="900" fill="#0a0a0a" letterSpacing="-1">yahoo!</text>
    </svg>
  );
}

function SpotifyLogo() {
  return (
    <svg width="110" height="34" viewBox="0 0 110 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Circle */}
      <circle cx="17" cy="17" r="16" fill="#0a0a0a"/>
      {/* Music waves */}
      <path d="M9 12.5c4.4-1.3 9.2-1.3 13.6 0" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
      <path d="M10.2 16.8c3.7-1.1 7.6-1.1 11.3 0" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
      <path d="M11.5 21c2.9-.85 5.9-.85 8.8 0" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
      {/* Wordmark */}
      <text x="38" y="22" fontFamily="'Helvetica Neue',Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#0a0a0a" letterSpacing="0">Spotify</text>
    </svg>
  );
}

function BASFLogo() {
  return (
    <svg width="110" height="34" viewBox="0 0 110 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Square icon */}
      <rect x="0" y="7" width="20" height="20" fill="#0a0a0a"/>
      <rect x="3" y="10" width="6" height="6" fill="white"/>
      <rect x="11" y="10" width="6" height="6" fill="white"/>
      <rect x="3" y="18" width="6" height="6" fill="white"/>
      <rect x="11" y="18" width="6" height="6" fill="white"/>
      {/* Divider */}
      <rect x="24" y="10" width="1.5" height="14" fill="#0a0a0a" opacity="0.3"/>
      {/* Wordmark */}
      <text x="30" y="22" fontFamily="'Helvetica Neue',Helvetica,Arial,sans-serif" fontSize="17" fontWeight="900" fill="#0a0a0a" letterSpacing="1">BASF</text>
    </svg>
  );
}

function HaufeLogo() {
  return (
    <svg width="100" height="34" viewBox="0 0 100 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="24" fontFamily="'Helvetica Neue',Helvetica,Arial,sans-serif" fontSize="22" fontWeight="700" fill="#0a0a0a" letterSpacing="2">HaUFE.</text>
    </svg>
  );
}

function MuralLogo() {
  return (
    <svg width="110" height="34" viewBox="0 0 110 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Checkerboard pill */}
      <rect x="0" y="7" width="20" height="20" rx="2" fill="#0a0a0a"/>
      <rect x="0" y="7" width="10" height="10" rx="2" fill="white"/>
      <rect x="10" y="17" width="10" height="10" rx="0 0 2 0" fill="white"/>
      {/* Wordmark */}
      <text x="26" y="23" fontFamily="'Helvetica Neue',Helvetica,Arial,sans-serif" fontSize="16" fontWeight="800" fill="#0a0a0a" letterSpacing="3">MURAL</text>
    </svg>
  );
}

function HeimdallLogo() {
  return (
    <svg width="150" height="34" viewBox="0 0 150 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shield icon */}
      <path d="M10 5L18 8V17C18 21 14 25 10 27C6 25 2 21 2 17V8L10 5Z" fill="#0a0a0a"/>
      <path d="M10 10L14 12V17C14 19.5 12 21.5 10 22.5C8 21.5 6 19.5 6 17V12L10 10Z" fill="white"/>
      {/* Wordmark */}
      <text x="24" y="22" fontFamily="'Helvetica Neue',Helvetica,Arial,sans-serif" fontSize="12" fontWeight="600" fill="#0a0a0a">Heimdall Power</text>
    </svg>
  );
}

function GoodRootsLogo() {
  return (
    <svg width="140" height="34" viewBox="0 0 140 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Leaf/root icon */}
      <circle cx="12" cy="17" r="10" stroke="#0a0a0a" strokeWidth="1.8" fill="none"/>
      <path d="M7 17 Q12 10 17 17 Q12 24 7 17Z" fill="#0a0a0a"/>
      {/* Wordmark */}
      <text x="28" y="22" fontFamily="'Helvetica Neue',Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#0a0a0a">GoodRoots</text>
    </svg>
  );
}

function JosysLogo() {
  return (
    <svg width="100" height="34" viewBox="0 0 100 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Circular arrow icon */}
      <path d="M16 4 A12 12 0 1 1 4 16" stroke="#0a0a0a" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <polygon points="4,10 4,22 14,16" fill="#0a0a0a"/>
      {/* Wordmark */}
      <text x="30" y="22" fontFamily="'Helvetica Neue',Helvetica,Arial,sans-serif" fontSize="16" fontWeight="800" fill="#0a0a0a" letterSpacing="1">JOSYS</text>
    </svg>
  );
}

function FrameLogo() {
  return (
    <svg width="42" height="34" viewBox="0 0 42 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Four-quadrant frame icon */}
      <rect x="2" y="2" width="17" height="13" rx="1" stroke="#0a0a0a" strokeWidth="2" fill="none"/>
      <rect x="23" y="2" width="17" height="13" rx="1" stroke="#0a0a0a" strokeWidth="2" fill="none"/>
      <rect x="2" y="19" width="17" height="13" rx="1" stroke="#0a0a0a" strokeWidth="2" fill="none"/>
      <rect x="23" y="19" width="17" height="13" rx="1" stroke="#0a0a0a" strokeWidth="2" fill="none"/>
    </svg>
  );
}