export default function AboutHeroArt({ caption = '' }: { caption?: string }) {
  const route = 'M 112 482 C 239 372 252 556 395 410 C 542 257 535 428 671 263 C 755 160 829 186 911 86';

  return (
    <div className="about-hero-art" aria-hidden="true">
      <div className="about-hero-halo" />
      <svg className="about-hero-svg" viewBox="0 0 1000 650" preserveAspectRatio="xMidYMid meet" focusable="false">
        <defs>
          <radialGradient id="about-marker-glow"><stop stopColor="#f6de95" stopOpacity=".7" /><stop offset="1" stopColor="#f6de95" stopOpacity="0" /></radialGradient>
          <linearGradient id="about-route-gold" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#dfbd65" stopOpacity=".1" /><stop offset=".45" stopColor="#f5dc8a" stopOpacity=".7" /><stop offset="1" stopColor="#dfbd65" stopOpacity=".2" /></linearGradient>
        </defs>
        <image className="about-map" href="/assets/world-map.png" x="-40" y="32" width="1090" height="545" />
        <circle className="about-orbit-ring about-orbit-ring-one" cx="690" cy="310" r="268" />
        <circle className="about-orbit-ring about-orbit-ring-two" cx="690" cy="310" r="194" />
        <path className="about-flight-guide" d={route} />
        <path className="about-flight-dots" d={route} />
        <path className="about-flight-shimmer" d={route} />
        <g className="about-waypoint" transform="translate(112 482)"><circle className="about-waypoint-halo" r="34" /><circle r="5" /><circle className="about-waypoint-ring" r="14" /></g>
        <g className="about-waypoint about-waypoint-end" transform="translate(911 86)"><circle className="about-waypoint-halo" r="34" /><circle r="5" /><circle className="about-waypoint-ring" r="14" /></g>
        <g className="about-moving-plane">
          <image href="/assets/plane.png" x="-50" y="-28" width="100" height="57" />
          <animateMotion dur="15s" repeatCount="indefinite" rotate="auto" path={route} />
        </g>
      </svg>
      <span className="about-art-caption">{caption}</span>
    </div>
  );
}
