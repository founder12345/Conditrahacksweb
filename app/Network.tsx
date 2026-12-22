// A triangulated tower and a loose mesh of connections across the city.
export default function Network() {
  const nodes: number[][] = [],
    lines: string[] = [];
  function link(a: number[], b: number[]) {
    lines.push(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`);
  }
  const levels = [
    [25, 0],
    [61, 6],
    [82, 17],
    [95, 14],
    [128, 17],
    [164, 21],
    [201, 28],
    [235, 37],
    [247, 48],
    [260, 45],
    [297, 61],
    [333, 80],
    [347, 94],
    [360, 92],
    [390, 112],
    [422, 141],
    [459, 185],
  ];
  for (const side of [-1, 1]) {
    let prev: number[][] = [];
    levels.forEach(([y, w], i) => {
      const gap = i < 10 ? 0 : i < 14 ? (i - 9) * 8 : [56, 84, 108][i - 14];
      const row = Array.from({ length: i < 2 ? 1 : i < 6 ? 2 : 3 }, (_, j) => [
        260 + side * (gap + ((w - gap) * j) / (i < 6 ? 1 : 2)),
        y,
      ]);
      row.forEach((p, j) => {
        if (j) link(row[j - 1], p);
        for (const k of [j, j + (i % 2 ? 1 : -1)])
          if (prev[k]) link(prev[k], p);
        if (side === 1 || p[0] !== 260) nodes.push(p);
      });
      if (i === 11 || i === 12 || i === 13) link(row[0], [260 - side * gap, y]);
      prev = row;
    });
  }
  const cloud = [
    [26, 298],
    [69, 210],
    [107, 316],
    [54, 397],
    [131, 169],
    [91, 104],
    [183, 89],
    [160, 248],
    [211, 181],
    [139, 367],
    [77, 274],
    [34, 155],
    [191, 32],
    [322, 114],
    [396, 75],
    [353, 195],
    [454, 159],
    [408, 245],
    [485, 270],
    [367, 305],
    [448, 349],
    [506, 406],
    [407, 404],
    [479, 99],
    [296, 52],
    [17, 455],
    [499, 461],
  ];
  const all = [...nodes, ...cloud];
  return (
    <svg
      className="network"
      viewBox="0 0 520 510"
      role="img"
      aria-label="Connected points forming the Eiffel Tower"
    >
      <defs>
        <pattern id="dots" width="17" height="17" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="8" r=".85" fill="#c6c6ba" />
        </pattern>
      </defs>
      <rect width="520" height="480" fill="url(#dots)" />
      <g fill="none" stroke="#828477" strokeWidth=".7">
        <circle cx="260" cy="258" r="205" strokeDasharray="3 5" />
        <path d="M260 4V480 M10 459H510 M32 247H488" strokeDasharray="4 5" />
        {cloud.map(([x, y], i) => (
          <path
            key={i}
            opacity=".53"
            d={all
              .filter(
                ([a, b], k) =>
                  k < i + nodes.length && Math.hypot(x - a, y - b) < 139,
              )
              .filter((_, j) => j % 2 === 0)
              .map(([a, b]) => `M${x} ${y}L${a} ${b}`)
              .join("")}
          />
        ))}
        <path d={lines.join("")} stroke="#24271f" strokeWidth="1.25" />
      </g>
      {all.map(([x, y], i) => {
        const accent =
          i === 0 ||
          ([169, 195, 247, 349, 390, 104, 75, 298, 128].includes(y) &&
            x !== 260 &&
            i % 3 !== 1);
        return (
          <g key={i}>
            {accent && (
              <circle className="pulse" cx={x} cy={y} r="12" fill="#c9db8d" />
            )}
            <circle
              cx={x}
              cy={y}
              r={accent ? 5 : i % 4 === 0 ? 4 : 2.6}
              fill="#171814"
            />
          </g>
        );
      })}
      <text
        x="260"
        y="505"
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
