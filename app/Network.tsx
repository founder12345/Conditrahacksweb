const orbits = [
  { angle: -22, radius: 238, height: 66, phase: 2.45 },
  { angle: 28, radius: 208, height: 58, phase: 0.63 },
];

function Orbit({ front }: { front: boolean }) {
  return orbits.map(({ angle, radius, height, phase }, index) => {
    const direction = front ? 1 : -1;
    return (
      <g key={angle} transform={`translate(260 242) rotate(${angle})`}>
        <path
          d={`M${-radius} 0 A${radius} ${height} 0 0 ${front ? 0 : 1} ${radius} 0`}
          fill="none"
          stroke={front ? "#797f65" : "#b8bca9"}
          strokeWidth=".95"
        />
        {[phase, phase + (index ? 1.77 : -2.2)].map((t, i) => (
          <circle
            key={t}
            cx={radius * Math.cos(t) * direction}
            cy={height * Math.sin(t) * direction}
            r={i ? 4 : front ? 11 : 8}
            fill={i ? "url(#iron)" : "url(#sage)"}
          />
        ))}
      </g>
    );
  });
}

export default function Network() {
  return (
    <svg
      className="network"
      viewBox="0 0 520 520"
      role="img"
      aria-label="Three-dimensional Eiffel Tower surrounded by orbiting network nodes"
    >
      <defs>
        <radialGradient id="sage" cx=".28" cy=".2" r=".82">
          <stop stopColor="#f4ffd0" />
          <stop offset=".48" stopColor="#c5db85" />
          <stop offset="1" stopColor="#718048" />
        </radialGradient>
        <radialGradient id="iron" cx=".28" cy=".2" r=".8">
          <stop stopColor="#97988c" />
          <stop offset="1" stopColor="#131411" />
        </radialGradient>
        <radialGradient id="ground">
          <stop stopColor="#383c22" stopOpacity=".33" />
          <stop offset="1" stopColor="#383c22" stopOpacity="0" />
        </radialGradient>
        <pattern id="grid" width="17" height="17" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="8" r=".75" fill="#c6c6ba" />
        </pattern>
      </defs>
      <rect x="14" y="24" width="492" height="435" fill="url(#grid)" />
      <circle
        cx="260"
        cy="242"
        r="205"
        stroke="#babcb0"
        strokeDasharray="3 5"
        fill="none"
      />
      <ellipse cx="273" cy="442" rx="195" ry="38" fill="url(#ground)" />
      {[
        [136, 450],
        [297, 466],
        [381, 433],
        [215, 418],
      ].map(([x, y]) => (
        <ellipse key={x} cx={x} cy={y} rx="44" ry="9" fill="url(#ground)" />
      ))}
      <Orbit front={false} />
      <image href="/tower.webp" x="10" y="-8" width="500" height="500" />
      <Orbit front />
      <text
        x="260"
        y="507"
        textAnchor="middle"
        fontSize="11"
        letterSpacing="2"
        fontFamily="monospace"
        fill="#606156"
      >
        48°51′ N　 2°21′ E
      </text>
    </svg>
  );
}
