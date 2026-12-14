// Bespoke crisp white-surface SVG mathematical diagrams for all 32 Year 10 & 10A lessons.

const PALETTE = {
  grid: '#e2e8f0',
  axis: '#475569',
  primary: '#2563eb',
  primarySoft: '#dbeafe',
  emerald: '#059669',
  emeraldSoft: '#d1fae5',
  amber: '#d97706',
  amberSoft: '#fef3c7',
  rose: '#e11d48',
  roseSoft: '#ffe4e6',
  purple: '#7c3aed',
  purpleSoft: '#ede9fe',
  ink: '#0f172a',
  muted: '#64748b'
};

function svgWrap(body, ariaLabel) {
  return `<svg class="math-svg" viewBox="0 0 560 250" role="img" aria-label="${ariaLabel}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="${PALETTE.axis}"/>
      </marker>
      <marker id="arrBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="${PALETTE.primary}"/>
      </marker>
    </defs>
    <rect x="0" y="0" width="560" height="250" rx="14" fill="#ffffff"/>
    ${body}
  </svg>`;
}

function gridAxes(ox, oy, x0, x1, y0, y1, step = 30) {
  let g = '';
  for (let x = ox % step; x <= x1; x += step) {
    if (x >= x0) g += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="${PALETTE.grid}" stroke-width="1"/>`;
  }
  for (let y = oy % step; y <= y1; y += step) {
    if (y >= y0) g += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${PALETTE.grid}" stroke-width="1"/>`;
  }
  g += `<line x1="${x0}" y1="${oy}" x2="${x1}" y2="${oy}" stroke="${PALETTE.axis}" stroke-width="1.6" marker-end="url(#arr)"/>`;
  g += `<line x1="${ox}" y1="${y1}" x2="${ox}" y2="${y0}" stroke="${PALETTE.axis}" stroke-width="1.6" marker-end="url(#arr)"/>`;
  g += `<text x="${x1 - 12}" y="${oy - 8}" font-size="12" font-weight="600" fill="${PALETTE.axis}">x</text>`;
  g += `<text x="${ox + 8}" y="${y0 + 12}" font-size="12" font-weight="600" fill="${PALETTE.axis}">y</text>`;
  return g;
}

const RENDERERS = {
  'indices-scale': () => {
    const vals = [
      { n: '-3', v: '1/8', y: 186 },
      { n: '-2', v: '1/4', y: 182 },
      { n: '-1', v: '1/2', y: 174 },
      { n: '0', v: '1', y: 158 },
      { n: '1', v: '2', y: 130 },
      { n: '2', v: '4', y: 88 },
      { n: '3', v: '8', y: 38 }
    ];
    let body = `<line x1="40" y1="195" x2="520" y2="195" stroke="${PALETTE.axis}" stroke-width="1.5"/>`;
    let path = '';
    vals.forEach((p, i) => {
      const x = 75 + i * 68;
      path += (i === 0 ? `M ${x} ${p.y}` : ` L ${x} ${p.y}`);
      const isZero = p.n === '0';
      body += `<line x1="${x}" y1="195" x2="${x}" y2="${p.y}" stroke="${isZero ? PALETTE.emerald : PALETTE.primarySoft}" stroke-width="${isZero ? 2.5 : 1.5}" stroke-dasharray="${isZero ? '' : '3 3'}"/>`;
      body += `<circle cx="${x}" cy="${p.y}" r="${isZero ? 6 : 4.5}" fill="${isZero ? PALETTE.emerald : PALETTE.primary}"/>`;
      body += `<text x="${x}" y="${p.y - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="${isZero ? PALETTE.emerald : PALETTE.ink}">${p.v}</text>`;
      body += `<text x="${x}" y="216" text-anchor="middle" font-size="12" fill="${PALETTE.muted}">2<tspan baseline-shift="super" font-size="9">${p.n}</tspan></text>`;
    });
    body += `<path d="${path}" fill="none" stroke="${PALETTE.primary}" stroke-width="2.5"/>`;
    body += `<rect x="44" y="20" width="215" height="52" rx="10" fill="${PALETTE.primarySoft}"/>`;
    body += `<text x="58" y="42" font-size="13" font-weight="700" fill="${PALETTE.primary}">×2 moving right  |  ÷2 moving left</text>`;
    body += `<text x="58" y="61" font-size="11.5" fill="${PALETTE.ink}">That is why 2⁰ = 1 and 2⁻ⁿ = 1/2ⁿ</text>`;
    return svgWrap(body, 'Powers of 2 from negative 3 to positive 3');
  },

  'compound-growth': () => {
    let body = gridAxes(64, 206, 44, 520, 22, 220, 36);
    // Simple interest straight line
    body += `<line x1="64" y1="170" x2="490" y2="112" stroke="${PALETTE.muted}" stroke-width="2.5" stroke-dasharray="6 4"/>`;
    // Compound interest curve
    let d = 'M 64 170';
    for (let i = 1; i <= 20; i++) {
      const t = i / 20;
      const x = 64 + t * 426;
      const y = 206 - 36 * Math.pow(1.085, t * 18);
      d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    body += `<path d="${d}" fill="none" stroke="${PALETTE.emerald}" stroke-width="3"/>`;
    body += `<circle cx="64" cy="170" r="4.5" fill="${PALETTE.ink}"/>`;
    body += `<text x="72" y="166" font-size="11.5" font-weight="600" fill="${PALETTE.ink}">Principal P</text>`;
    body += `<text x="345" y="48" font-size="12.5" font-weight="700" fill="${PALETTE.emerald}">Compound: A = P(1 + r)ⁿ</text>`;
    body += `<text x="345" y="138" font-size="12" font-weight="600" fill="${PALETTE.muted}">Simple: A = P(1 + rn)</text>`;
    body += `<text x="270" y="236" text-anchor="middle" font-size="11.5" fill="${PALETTE.muted}">Time (compounding periods n)</text>`;
    return svgWrap(body, 'Compound interest curve outgrowing simple interest');
  },

  'surds-pythag': () => {
    let body = '';
    // Spiral of Theodorus / Right triangles for sqrt(2), sqrt(3), sqrt(5)
    body += `<polygon points="90,190 190,190 190,90" fill="${PALETTE.primarySoft}" stroke="${PALETTE.primary}" stroke-width="2.2"/>`;
    body += `<rect x="178" y="178" width="12" height="12" fill="none" stroke="${PALETTE.primary}" stroke-width="1.5"/>`;
    body += `<text x="140" y="210" text-anchor="middle" font-size="13" font-weight="700" fill="${PALETTE.ink}">1</text>`;
    body += `<text x="204" y="144" font-size="13" font-weight="700" fill="${PALETTE.ink}">1</text>`;
    body += `<text x="122" y="132" font-size="14" font-weight="700" fill="${PALETTE.primary}">√2</text>`;

    body += `<polygon points="295,190 455,190 455,110" fill="${PALETTE.emeraldSoft}" stroke="${PALETTE.emerald}" stroke-width="2.2"/>`;
    body += `<rect x="443" y="178" width="12" height="12" fill="none" stroke="${PALETTE.emerald}" stroke-width="1.5"/>`;
    body += `<text x="375" y="210" text-anchor="middle" font-size="13" font-weight="700" fill="${PALETTE.ink}">2</text>`;
    body += `<text x="468" y="154" font-size="13" font-weight="700" fill="${PALETTE.ink}">1</text>`;
    body += `<text x="355" y="138" font-size="14" font-weight="700" fill="${PALETTE.emerald}">√5</text>`;

    body += `<rect x="65" y="24" width="430" height="42" rx="10" fill="#f8fafc" stroke="${PALETTE.grid}"/>`;
    body += `<text x="280" y="50" text-anchor="middle" font-size="13.5" font-weight="700" fill="${PALETTE.ink}">√(a × b) = √a × √b   ·   √48 = √(16 × 3) = 4√3</text>`;
    return svgWrap(body, 'Geometric construction of surds sqrt(2) and sqrt(5)');
  },

  'fractional-root': () => {
    let body = '';
    body += `<rect x="34" y="34" width="232" height="178" rx="14" fill="${PALETTE.primarySoft}" stroke="${PALETTE.primary}" stroke-width="1.5"/>`;
    body += `<text x="150" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="${PALETTE.primary}">Fractional Index Law</text>`;
    body += `<text x="150" y="114" text-anchor="middle" font-size="26" font-weight="800" fill="${PALETTE.ink}">a<tspan baseline-shift="super" font-size="15">m/n</tspan> = (ⁿ√a)<tspan baseline-shift="super" font-size="15">m</tspan></text>`;
    body += `<text x="150" y="152" text-anchor="middle" font-size="12.5" fill="${PALETTE.ink}">Bottom (n) = Root  |  Top (m) = Power</text>`;
    body += `<text x="150" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="${PALETTE.emerald}">e.g. 27^(2/3) = (³√27)² = 3² = 9</text>`;

    body += `<rect x="294" y="34" width="232" height="178" rx="14" fill="${PALETTE.amberSoft}" stroke="${PALETTE.amber}" stroke-width="1.5"/>`;
    body += `<text x="410" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="${PALETTE.amber}">Rationalising with Conjugate</text>`;
    body += `<text x="410" y="110" text-anchor="middle" font-size="16" font-weight="800" fill="${PALETTE.ink}">(√a + √b)(√a − √b)</text>`;
    body += `<text x="410" y="142" text-anchor="middle" font-size="20" font-weight="800" fill="${PALETTE.amber}">= a − b</text>`;
    body += `<text x="410" y="180" text-anchor="middle" font-size="12" fill="${PALETTE.ink}">Middle surd terms cancel cleanly!</text>`;
    return svgWrap(body, 'Fractional index mapping and conjugate rationalisation');
  },

  'formula-balance': () => {
    let body = '';
    const boxes = [
      { x: 26, text: 'V = (1/3)πr²h', sub: 'Target: make r subject', bg: PALETTE.primarySoft, stroke: PALETTE.primary },
      { x: 204, text: '3V / (πh) = r²', sub: '×3, then ÷(πh)', bg: '#f1f5f9', stroke: PALETTE.axis },
      { x: 382, text: 'r = √(3V / πh)', sub: 'Take +√ (since r > 0)', bg: PALETTE.emeraldSoft, stroke: PALETTE.emerald }
    ];
    boxes.forEach((b, i) => {
      body += `<rect x="${b.x}" y="70" width="152" height="96" rx="12" fill="${b.bg}" stroke="${b.stroke}" stroke-width="1.8"/>`;
      body += `<text x="${b.x + 76}" y="112" text-anchor="middle" font-size="14.5" font-weight="800" fill="${PALETTE.ink}">${b.text}</text>`;
      body += `<text x="${b.x + 76}" y="144" text-anchor="middle" font-size="11" fill="${PALETTE.muted}">${b.sub}</text>`;
      if (i < 2) {
        body += `<line x1="${b.x + 156}" y1="118" x2="${b.x + 174}" y2="118" stroke="${PALETTE.primary}" stroke-width="2.2" marker-end="url(#arrBlue)"/>`;
      }
    });
    body += `<text x="280" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="${PALETTE.ink}">Reverse BEDMAS to isolate the target variable (subject)</text>`;
    body += `<text x="280" y="210" text-anchor="middle" font-size="12" fill="${PALETTE.rose}">Algebraic Fractions: always state restricted denominator (e.g. x ≠ 0)</text>`;
    return svgWrap(body, 'Step-by-step formula transposition flow');
  },

  'inequality-line': () => {
    let body = '';
    body += `<line x1="50" y1="130" x2="510" y2="130" stroke="${PALETTE.axis}" stroke-width="2" marker-end="url(#arr)"/>`;
    for (let i = -3; i <= 5; i++) {
      const x = 100 + (i + 3) * 48;
      body += `<line x1="${x}" y1="122" x2="${x}" y2="138" stroke="${PALETTE.axis}" stroke-width="1.6"/>`;
      body += `<text x="${x}" y="158" text-anchor="middle" font-size="12" fill="${PALETTE.ink}">${i}</text>`;
    }
    // Shaded interval -1 <= x < 3
    const xA = 100 + 2 * 48; // -1
    const xB = 100 + 6 * 48; // 3
    body += `<line x1="${xA}" y1="130" x2="${xB}" y2="130" stroke="${PALETTE.primary}" stroke-width="6"/>`;
    body += `<circle cx="${xA}" cy="130" r="7" fill="${PALETTE.primary}"/>`;
    body += `<circle cx="${xB}" cy="130" r="7" fill="#ffffff" stroke="${PALETTE.primary}" stroke-width="3"/>`;
    body += `<text x="${xA}" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.primary}">Closed ● (≤ / ≥)</text>`;
    body += `<text x="${xB}" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.primary}">Open ○ (&lt; / &gt;)</text>`;

    body += `<rect x="75" y="180" width="410" height="44" rx="10" fill="${PALETTE.roseSoft}" stroke="${PALETTE.rose}" stroke-width="1.2"/>`;
    body += `<text x="280" y="207" text-anchor="middle" font-size="12.5" font-weight="700" fill="${PALETTE.rose}">⚠ Golden Rule: Multiplying or dividing by a NEGATIVE flips the sign!</text>`;
    body += `<text x="280" y="54" text-anchor="middle" font-size="15" font-weight="800" fill="${PALETTE.ink}">−1 ≤ x &lt; 3</text>`;
    return svgWrap(body, 'Number line showing closed and open endpoints for an inequality');
  },

  'parallel-perp': () => {
    let body = gridAxes(240, 145, 50, 510, 20, 230, 32);
    // Parallel pair (m = 1/2)
    body += `<line x1="90" y1="215" x2="430" y2="45" stroke="${PALETTE.primary}" stroke-width="2.6"/>`;
    body += `<line x1="145" y1="225" x2="485" y2="55" stroke="${PALETTE.primary}" stroke-width="2.6" stroke-dasharray="7 4"/>`;
    // Perpendicular line (m = -2)
    body += `<line x1="175" y1="25" x2="290" y2="230" stroke="${PALETTE.emerald}" stroke-width="2.6"/>`;
    // Right angle marker near intersection (~232, 144)
    body += `<rect x="233" y="128" width="12" height="12" transform="rotate(-27 233 140)" fill="none" stroke="${PALETTE.emerald}" stroke-width="1.8"/>`;
    body += `<rect x="330" y="160" width="170" height="58" rx="10" fill="#f8fafc" stroke="${PALETTE.grid}"/>`;
    body += `<text x="342" y="182" font-size="12" font-weight="700" fill="${PALETTE.primary}">Parallel: m₁ = m₂</text>`;
    body += `<text x="342" y="204" font-size="12" font-weight="700" fill="${PALETTE.emerald}">Perp: m₁ × m₂ = −1</text>`;
    return svgWrap(body, 'Parallel and perpendicular lines on the Cartesian plane');
  },

  'simultaneous-intersect': () => {
    let body = gridAxes(140, 195, 50, 500, 20, 230, 32);
    // y = x + 1 and y = -x + 5 -> intersect at (2, 3) -> pixel (140+64=204, 195-96=99)
    body += `<line x1="80" y1="223" x2="360" y2="-57" stroke="${PALETTE.primary}" stroke-width="2.6" clip-path="inset(0)"/>`;
    body += `<line x1="100" y1="203" x2="310" y2="30" stroke="${PALETTE.primary}" stroke-width="2.6"/>`;
    body += `<line x1="110" y1="24" x2="330" y2="205" stroke="${PALETTE.rose}" stroke-width="2.6"/>`;
    // Intersection around (218, 113)
    body += `<line x1="218" y1="113" x2="218" y2="195" stroke="${PALETTE.emerald}" stroke-width="1.5" stroke-dasharray="4 4"/>`;
    body += `<line x1="140" y1="113" x2="218" y2="113" stroke="${PALETTE.emerald}" stroke-width="1.5" stroke-dasharray="4 4"/>`;
    body += `<circle cx="218" cy="113" r="6" fill="${PALETTE.emerald}" stroke="#fff" stroke-width="2"/>`;
    body += `<rect x="234" y="88" width="185" height="44" rx="10" fill="${PALETTE.emeraldSoft}" stroke="${PALETTE.emerald}"/>`;
    body += `<text x="246" y="108" font-size="12.5" font-weight="700" fill="${PALETTE.emerald}">Unique Solution (x, y)</text>`;
    body += `<text x="246" y="124" font-size="11" fill="${PALETTE.ink}">Point of intersection</text>`;
    return svgWrap(body, 'Two linear graphs intersecting at the unique simultaneous solution');
  },

  'binomial-area': () => {
    let body = '';
    body += `<text x="152" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="${PALETTE.ink}">x</text>`;
    body += `<text x="258" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="${PALETTE.primary}">+ 3</text>`;
    body += `<text x="72" y="106" text-anchor="middle" font-size="14" font-weight="700" fill="${PALETTE.ink}">x</text>`;
    body += `<text x="72" y="182" text-anchor="middle" font-size="14" font-weight="700" fill="${PALETTE.emerald}">+ 5</text>`;

    body += `<rect x="92" y="54" width="120" height="90" fill="${PALETTE.primarySoft}" stroke="${PALETTE.primary}" stroke-width="2"/>`;
    body += `<rect x="212" y="54" width="90" height="90" fill="#f8fafc" stroke="${PALETTE.primary}" stroke-width="2"/>`;
    body += `<rect x="92" y="144" width="120" height="66" fill="#f8fafc" stroke="${PALETTE.emerald}" stroke-width="2"/>`;
    body += `<rect x="212" y="144" width="90" height="66" fill="${PALETTE.emeraldSoft}" stroke="${PALETTE.emerald}" stroke-width="2"/>`;

    body += `<text x="152" y="104" text-anchor="middle" font-size="16" font-weight="800" fill="${PALETTE.primary}">x²</text>`;
    body += `<text x="257" y="104" text-anchor="middle" font-size="15" font-weight="700" fill="${PALETTE.ink}">3x</text>`;
    body += `<text x="152" y="182" text-anchor="middle" font-size="15" font-weight="700" fill="${PALETTE.ink}">5x</text>`;
    body += `<text x="257" y="182" text-anchor="middle" font-size="15" font-weight="800" fill="${PALETTE.emerald}">15</text>`;

    body += `<rect x="334" y="64" width="196" height="128" rx="12" fill="#f8fafc" stroke="${PALETTE.grid}"/>`;
    body += `<text x="350" y="92" font-size="13" font-weight="800" fill="${PALETTE.ink}">(x + 3)(x + 5)</text>`;
    body += `<text x="350" y="118" font-size="13" font-weight="700" fill="${PALETTE.primary}">= x² + (3+5)x + 3×5</text>`;
    body += `<text x="350" y="144" font-size="14" font-weight="800" fill="${PALETTE.emerald}">= x² + 8x + 15</text>`;
    body += `<text x="350" y="174" font-size="11.5" fill="${PALETTE.muted}">Sum = b, Product = c</text>`;
    return svgWrap(body, 'Area model for expanding and factorising (x+3)(x+5)');
  },

  'non-monic-cross': () => {
    let body = '';
    body += `<rect x="36" y="32" width="488" height="186" rx="14" fill="#f8fafc" stroke="${PALETTE.grid}"/>`;
    body += `<text x="280" y="62" text-anchor="middle" font-size="15" font-weight="800" fill="${PALETTE.ink}">Non-Monic: 2x² + 7x + 3   (a = 2, b = 7, c = 3)</text>`;
    body += `<rect x="60" y="82" width="128" height="54" rx="10" fill="${PALETTE.primarySoft}" stroke="${PALETTE.primary}"/>`;
    body += `<text x="124" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="${PALETTE.primary}">Product = a × c</text>`;
    body += `<text x="124" y="124" text-anchor="middle" font-size="14" font-weight="800" fill="${PALETTE.ink}">2 × 3 = 6</text>`;

    body += `<rect x="216" y="82" width="128" height="54" rx="10" fill="${PALETTE.amberSoft}" stroke="${PALETTE.amber}"/>`;
    body += `<text x="280" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="${PALETTE.amber}">Sum = b = 7</text>`;
    body += `<text x="280" y="124" text-anchor="middle" font-size="14" font-weight="800" fill="${PALETTE.ink}">Numbers: 6 &amp; 1</text>`;

    body += `<rect x="372" y="82" width="128" height="54" rx="10" fill="${PALETTE.emeraldSoft}" stroke="${PALETTE.emerald}"/>`;
    body += `<text x="436" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="${PALETTE.emerald}">Group &amp; Factor</text>`;
    body += `<text x="436" y="124" text-anchor="middle" font-size="13.5" font-weight="800" fill="${PALETTE.ink}">(2x + 1)(x + 3)</text>`;

    body += `<text x="280" y="176" text-anchor="middle" font-size="13" font-weight="600" fill="${PALETTE.ink}">2x² + 6x + x + 3  →  2x(x + 3) + 1(x + 3)  →  (2x + 1)(x + 3)</text>`;
    body += `<text x="280" y="200" text-anchor="middle" font-size="11.5" fill="${PALETTE.muted}">Null Factor Law: if AB = 0, then A = 0 or B = 0  ⇒  x = −1/2 or x = −3</text>`;
    return svgWrap(body, 'Splitting the middle term method for non-monic quadratics');
  },

  'completing-square': () => {
    let body = '';
    // Big square x by x + two (b/2)x rectangles + missing corner (b/2)^2
    body += `<rect x="70" y="54" width="106" height="106" fill="${PALETTE.primarySoft}" stroke="${PALETTE.primary}" stroke-width="2"/>`;
    body += `<rect x="176" y="54" width="46" height="106" fill="${PALETTE.emeraldSoft}" stroke="${PALETTE.emerald}" stroke-width="2"/>`;
    body += `<rect x="70" y="160" width="106" height="46" fill="${PALETTE.emeraldSoft}" stroke="${PALETTE.emerald}" stroke-width="2"/>`;
    body += `<rect x="176" y="160" width="46" height="46" fill="${PALETTE.amberSoft}" stroke="${PALETTE.amber}" stroke-width="2" stroke-dasharray="5 3"/>`;

    body += `<text x="123" y="112" text-anchor="middle" font-size="17" font-weight="800" fill="${PALETTE.primary}">x²</text>`;
    body += `<text x="199" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="${PALETTE.emerald}">(b/2)x</text>`;
    body += `<text x="123" y="188" text-anchor="middle" font-size="13" font-weight="700" fill="${PALETTE.emerald}">(b/2)x</text>`;
    body += `<text x="199" y="188" text-anchor="middle" font-size="12" font-weight="800" fill="${PALETTE.amber}">(b/2)²</text>`;

    body += `<text x="123" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="${PALETTE.ink}">x</text>`;
    body += `<text x="199" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="${PALETTE.emerald}">b/2</text>`;

    body += `<rect x="266" y="54" width="256" height="152" rx="12" fill="#f8fafc" stroke="${PALETTE.grid}"/>`;
    body += `<text x="284" y="84" font-size="13.5" font-weight="800" fill="${PALETTE.ink}">Geometric Idea</text>`;
    body += `<text x="284" y="112" font-size="13" fill="${PALETTE.ink}">Add &amp; subtract (b/2)² to keep equal:</text>`;
    body += `<text x="284" y="142" font-size="14" font-weight="800" fill="${PALETTE.primary}">x² + 6x + 2 = (x + 3)² − 9 + 2</text>`;
    body += `<text x="284" y="168" font-size="14" font-weight="800" fill="${PALETTE.emerald}">= (x + 3)² − 7</text>`;
    body += `<text x="284" y="194" font-size="11.5" fill="${PALETTE.muted}">Instantly reveals vertex (−3, −7) &amp; roots!</text>`;
    return svgWrap(body, 'Geometric visual proof of completing the square');
  },

  'discriminant-cases': () => {
    const panels = [
      { cx: 98, label: 'Δ > 0', sub: '2 real roots', color: PALETTE.emerald, path: 'M 44 65 Q 98 205 152 65', dots: [[68, 138], [128, 138]] },
      { cx: 280, label: 'Δ = 0', sub: '1 repeated root', color: PALETTE.primary, path: 'M 226 52 Q 280 224 334 52', dots: [[280, 138]] },
      { cx: 462, label: 'Δ < 0', sub: '0 real roots', color: PALETTE.rose, path: 'M 408 38 Q 462 178 516 38', dots: [] }
    ];
    let body = '';
    panels.forEach((p) => {
      body += `<rect x="${p.cx - 78}" y="22" width="156" height="206" rx="12" fill="#f8fafc" stroke="${PALETTE.grid}"/>`;
      body += `<line x1="${p.cx - 66}" y1="138" x2="${p.cx + 66}" y2="138" stroke="${PALETTE.axis}" stroke-width="1.6"/>`;
      body += `<path d="${p.path}" fill="none" stroke="${p.color}" stroke-width="2.8"/>`;
      p.dots.forEach(([dx, dy]) => {
        body += `<circle cx="${dx}" cy="${dy}" r="4.5" fill="${p.color}" stroke="#fff" stroke-width="1.5"/>`;
      });
      body += `<text x="${p.cx}" y="182" text-anchor="middle" font-size="15" font-weight="800" fill="${p.color}">${p.label}</text>`;
      body += `<text x="${p.cx}" y="204" text-anchor="middle" font-size="12" fill="${PALETTE.ink}">${p.sub}</text>`;
    });
    return svgWrap(body, 'Three parabola cases based on discriminant delta');
  },

  'parabola-vertex': () => {
    let body = gridAxes(190, 180, 48, 512, 22, 228, 30);
    // Vertex at (2, -1) -> (250, 204)
    body += `<line x1="250" y1="26" x2="250" y2="220" stroke="${PALETTE.amber}" stroke-width="1.8" stroke-dasharray="6 4"/>`;
    body += `<path d="M 136 32 Q 250 376 364 32" fill="none" stroke="${PALETTE.primary}" stroke-width="3"/>`;
    body += `<circle cx="250" cy="204" r="5.5" fill="${PALETTE.emerald}" stroke="#fff" stroke-width="2"/>`;
    body += `<text x="260" y="214" font-size="12" font-weight="700" fill="${PALETTE.emerald}">Vertex (h, k)</text>`;
    body += `<text x="256" y="42" font-size="12" font-weight="700" fill="${PALETTE.amber}">Axis: x = h</text>`;
    body += `<rect x="366" y="138" width="146" height="72" rx="10" fill="${PALETTE.primarySoft}"/>`;
    body += `<text x="378" y="162" font-size="13" font-weight="800" fill="${PALETTE.primary}">y = a(x − h)² + k</text>`;
    body += `<text x="378" y="182" font-size="11" fill="${PALETTE.ink}">h: right(+) / left(−)</text>`;
    body += `<text x="378" y="198" font-size="11" fill="${PALETTE.ink}">a &lt; 0 flips upside-down</text>`;
    return svgWrap(body, 'Parabola in vertex form showing vertex and axis of symmetry');
  },

  'circle-hyperbola': () => {
    let body = '';
    // Left panel: Circle
    body += `<rect x="20" y="18" width="250" height="214" rx="12" fill="#f8fafc" stroke="${PALETTE.grid}"/>`;
    body += `<line x1="36" y1="145" x2="254" y2="145" stroke="${PALETTE.axis}" stroke-width="1.3"/>`;
    body += `<line x1="110" y1="36" x2="110" y2="210" stroke="${PALETTE.axis}" stroke-width="1.3"/>`;
    body += `<circle cx="152" cy="112" r="46" fill="${PALETTE.primarySoft}" fill-opacity="0.55" stroke="${PALETTE.primary}" stroke-width="2.6"/>`;
    body += `<line x1="152" y1="112" x2="191" y2="88" stroke="${PALETTE.emerald}" stroke-width="2"/>`;
    body += `<circle cx="152" cy="112" r="4" fill="${PALETTE.ink}"/>`;
    body += `<text x="176" y="96" font-size="12" font-weight="700" fill="${PALETTE.emerald}">r</text>`;
    body += `<text x="145" y="196" text-anchor="middle" font-size="12.5" font-weight="800" fill="${PALETTE.primary}">(x − h)² + (y − k)² = r²</text>`;

    // Right panel: Hyperbola
    body += `<rect x="290" y="18" width="250" height="214" rx="12" fill="#f8fafc" stroke="${PALETTE.grid}"/>`;
    body += `<line x1="306" y1="120" x2="524" y2="120" stroke="${PALETTE.rose}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
    body += `<line x1="415" y1="32" x2="415" y2="200" stroke="${PALETTE.rose}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
    body += `<path d="M 424 38 Q 428 112 516 113" fill="none" stroke="${PALETTE.purple}" stroke-width="2.6"/>`;
    body += `<path d="M 406 196 Q 402 128 314 127" fill="none" stroke="${PALETTE.purple}" stroke-width="2.6"/>`;
    body += `<text x="415" y="218" text-anchor="middle" font-size="12.5" font-weight="800" fill="${PALETTE.purple}">y = k / x  (Asymptotes x=0, y=0)</text>`;
    return svgWrap(body, 'Translated circle and rectangular hyperbola with asymptotes');
  },

  'function-vlt': () => {
    let body = '';
    // Left: Passes VLT
    body += `<rect x="24" y="20" width="246" height="210" rx="12" fill="#f8fafc" stroke="${PALETTE.grid}"/>`;
    body += `<line x1="44" y1="158" x2="250" y2="158" stroke="${PALETTE.axis}" stroke-width="1.3"/>`;
    body += `<line x1="146" y1="36" x2="146" y2="188" stroke="${PALETTE.axis}" stroke-width="1.3"/>`;
    body += `<path d="M 74 58 Q 146 196 218 58" fill="none" stroke="${PALETTE.emerald}" stroke-width="2.8"/>`;
    body += `<line x1="186" y1="38" x2="186" y2="182" stroke="${PALETTE.primary}" stroke-width="1.8" stroke-dasharray="5 4"/>`;
    body += `<circle cx="186" cy="101" r="5" fill="${PALETTE.primary}"/>`;
    body += `<text x="147" y="212" text-anchor="middle" font-size="12.5" font-weight="800" fill="${PALETTE.emerald}">✓ Function (1 hit per x)</text>`;

    // Right: Fails VLT
    body += `<rect x="290" y="20" width="246" height="210" rx="12" fill="#f8fafc" stroke="${PALETTE.grid}"/>`;
    body += `<line x1="310" y1="114" x2="516" y2="114" stroke="${PALETTE.axis}" stroke-width="1.3"/>`;
    body += `<line x1="412" y1="36" x2="412" y2="188" stroke="${PALETTE.axis}" stroke-width="1.3"/>`;
    body += `<circle cx="412" cy="114" r="52" fill="none" stroke="${PALETTE.rose}" stroke-width="2.8"/>`;
    body += `<line x1="440" y1="38" x2="440" y2="184" stroke="${PALETTE.primary}" stroke-width="1.8" stroke-dasharray="5 4"/>`;
    body += `<circle cx="440" cy="70" r="5" fill="${PALETTE.rose}"/>`;
    body += `<circle cx="440" cy="158" r="5" fill="${PALETTE.rose}"/>`;
    body += `<text x="413" y="212" text-anchor="middle" font-size="12.5" font-weight="800" fill="${PALETTE.rose}">✕ Relation only (2 hits)</text>`;
    return svgWrap(body, 'Vertical Line Test distinguishing functions from relations');
  },

  'poly-division': () => {
    let body = '';
    body += `<rect x="34" y="26" width="492" height="198" rx="14" fill="#f8fafc" stroke="${PALETTE.grid}"/>`;
    body += `<text x="280" y="58" text-anchor="middle" font-size="16" font-weight="800" fill="${PALETTE.ink}">P(x) = (x − a) · Q(x) + R</text>`;
    body += `<rect x="56" y="80" width="206" height="62" rx="10" fill="${PALETTE.primarySoft}" stroke="${PALETTE.primary}"/>`;
    body += `<text x="159" y="106" text-anchor="middle" font-size="13" font-weight="800" fill="${PALETTE.primary}">Remainder Theorem</text>`;
    body += `<text x="159" y="128" text-anchor="middle" font-size="12.5" fill="${PALETTE.ink}">Remainder R = P(a)</text>`;

    body += `<rect x="298" y="80" width="206" height="62" rx="10" fill="${PALETTE.emeraldSoft}" stroke="${PALETTE.emerald}"/>`;
    body += `<text x="401" y="106" text-anchor="middle" font-size="13" font-weight="800" fill="${PALETTE.emerald}">Factor Theorem</text>`;
    body += `<text x="401" y="128" text-anchor="middle" font-size="12.5" fill="${PALETTE.ink}">P(a) = 0  ⇔  (x − a) is a factor</text>`;

    body += `<text x="280" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="${PALETTE.ink}">Test integer factors of the constant term first (±1, ±2, ±3...)</text>`;
    body += `<text x="280" y="200" text-anchor="middle" font-size="12" fill="${PALETTE.muted}">Once one factor (x − a) is found, divide to get a quadratic Q(x)!</text>`;
    return svgWrap(body, 'Polynomial Remainder Theorem and Factor Theorem diagram');
  },

  'cubic-curves': () => {
    let body = gridAxes(230, 145, 50, 510, 20, 230, 32);
    // Cubic crossing at x=-2 (166,145) and touching/bouncing at x=1 (262,145)
    body += `<path d="M 118 228 C 148 188, 158 158, 166 145 C 188 106, 214 96, 234 120 C 248 138, 254 145, 262 145 C 276 145, 294 114, 324 32" fill="none" stroke="${PALETTE.purple}" stroke-width="3"/>`;
    body += `<circle cx="166" cy="145" r="5.5" fill="${PALETTE.primary}" stroke="#fff" stroke-width="2"/>`;
    body += `<circle cx="262" cy="145" r="5.5" fill="${PALETTE.emerald}" stroke="#fff" stroke-width="2"/>`;
    body += `<text x="108" y="126" font-size="11.5" font-weight="700" fill="${PALETTE.primary}">Single root</text>`;
    body += `<text x="108" y="140" font-size="11" fill="${PALETTE.muted}">(crosses)</text>`;
    body += `<text x="274" y="174" font-size="11.5" font-weight="700" fill="${PALETTE.emerald}">Repeated (x−1)²</text>`;
    body += `<text x="274" y="189" font-size="11" fill="${PALETTE.muted}">(touches &amp; turns)</text>`;
    body += `<text x="348" y="64" font-size="13" font-weight="800" fill="${PALETTE.purple}">y = (x + 2)(x − 1)²</text>`;
    return svgWrap(body, 'Cubic polynomial graph showing single crossing root and repeated tangent root');
  },

  'exp-growth-decay': () => {
    let body = gridAxes(280, 185, 50, 510, 20, 224, 34);
    body += `<line x1="50" y1="185" x2="510" y2="185" stroke="${PALETTE.rose}" stroke-width="1.8" stroke-dasharray="6 4"/>`;
    // Growth 2^x
    let g = 'M 100 183';
    for (let i = 0; i <= 24; i++) {
      const t = -3.5 + (i / 24) * 6.5;
      const x = 280 + t * 50;
      const y = 185 - Math.pow(2, t) * 26;
      if (y > 22 && x < 508) g += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    // Decay (1/2)^x
    let dec = 'M 460 183';
    for (let i = 0; i <= 24; i++) {
      const t = 3.5 - (i / 24) * 6.5;
      const x = 280 + t * 50;
      const y = 185 - Math.pow(0.5, t) * 26;
      if (y > 22 && x > 52) dec += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    body += `<path d="${g}" fill="none" stroke="${PALETTE.emerald}" stroke-width="2.8"/>`;
    body += `<path d="${dec}" fill="none" stroke="${PALETTE.primary}" stroke-width="2.8"/>`;
    body += `<circle cx="280" cy="159" r="5" fill="${PALETTE.ink}" stroke="#fff" stroke-width="2"/>`;
    body += `<text x="290" y="156" font-size="12" font-weight="700" fill="${PALETTE.ink}">(0, 1)</text>`;
    body += `<text x="382" y="54" font-size="12.5" font-weight="700" fill="${PALETTE.emerald}">Growth: y = 2ˣ (a &gt; 1)</text>`;
    body += `<text x="72" y="54" font-size="12.5" font-weight="700" fill="${PALETTE.primary}">Decay: y = (½)ˣ (0 &lt; a &lt; 1)</text>`;
    body += `<text x="415" y="206" font-size="11.5" font-weight="700" fill="${PALETTE.rose}">Asymptote y = 0</text>`;
    return svgWrap(body, 'Exponential growth and decay curves meeting at (0,1) above asymptote y=0');
  },

  'log-inverse': () => {
    let body = gridAxes(190, 165, 50, 500, 20, 230, 32);
    // y = x reflection line
    body += `<line x1="125" y1="230" x2="335" y2="20" stroke="${PALETTE.muted}" stroke-width="1.6" stroke-dasharray="6 4"/>`;
    body += `<text x="330" y="42" font-size="12" font-weight="600" fill="${PALETTE.muted}">y = x</text>`;
    // y = 2^x
    let p1 = '';
    for (let i = 0; i <= 25; i++) {
      const t = -3 + (i / 25) * 5.2;
      const x = 190 + t * 32;
      const y = 165 - Math.pow(2, t) * 32;
      if (y >= 24 && y <= 226) p1 += (p1 ? ' L ' : 'M ') + `${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    // y = log2(x)
    let p2 = '';
    for (let i = 0; i <= 25; i++) {
      const t = -2.2 + (i / 25) * 5.0;
      const x = 190 + Math.pow(2, t) * 32;
      const y = 165 - t * 32;
      if (x <= 490 && y >= 24 && y <= 226) p2 += (p2 ? ' L ' : 'M ') + `${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    body += `<path d="${p1}" fill="none" stroke="${PALETTE.primary}" stroke-width="2.8"/>`;
    body += `<path d="${p2}" fill="none" stroke="${PALETTE.emerald}" stroke-width="2.8"/>`;
    body += `<circle cx="190" cy="133" r="4.5" fill="${PALETTE.primary}"/>`;
    body += `<circle cx="222" cy="165" r="4.5" fill="${PALETTE.emerald}"/>`;
    body += `<text x="148" y="128" font-size="11.5" font-weight="700" fill="${PALETTE.primary}">(0,1)</text>`;
    body += `<text x="228" y="182" font-size="11.5" font-weight="700" fill="${PALETTE.emerald}">(1,0)</text>`;
    body += `<text x="234" y="48" font-size="12.5" font-weight="800" fill="${PALETTE.primary}">y = 2ˣ</text>`;
    body += `<text x="384" y="102" font-size="12.5" font-weight="800" fill="${PALETTE.emerald}">y = log₂(x)</text>`;
    return svgWrap(body, 'Exponential y=2^x and logarithm y=log2(x) reflected across y=x');
  },

  'log-scale-solve': () => {
    let body = '';
    body += `<rect x="44" y="42" width="196" height="82" rx="12" fill="${PALETTE.primarySoft}" stroke="${PALETTE.primary}" stroke-width="2"/>`;
    body += `<text x="142" y="76" text-anchor="middle" font-size="22" font-weight="800" fill="${PALETTE.ink}">a<tspan baseline-shift="super" font-size="14">x</tspan> = b</text>`;
    body += `<text x="142" y="106" text-anchor="middle" font-size="11.5" fill="${PALETTE.primary}">Exponential Form</text>`;

    body += `<text x="280" y="92" text-anchor="middle" font-size="24" font-weight="800" fill="${PALETTE.emerald}">⇔</text>`;

    body += `<rect x="320" y="42" width="196" height="82" rx="12" fill="${PALETTE.emeraldSoft}" stroke="${PALETTE.emerald}" stroke-width="2"/>`;
    body += `<text x="418" y="76" text-anchor="middle" font-size="20" font-weight="800" fill="${PALETTE.ink}">x = log<tspan baseline-shift="sub" font-size="13">a</tspan>(b)</text>`;
    body += `<text x="418" y="106" text-anchor="middle" font-size="11.5" fill="${PALETTE.emerald}">Logarithmic Form</text>`;

    body += `<rect x="74" y="148" width="412" height="64" rx="12" fill="#f8fafc" stroke="${PALETTE.grid}"/>`;
    body += `<text x="280" y="176" text-anchor="middle" font-size="13.5" font-weight="800" fill="${PALETTE.ink}">Change of Base:  logₐ(b) = log₁₀(b) / log₁₀(a) = ln(b) / ln(a)</text>`;
    body += `<text x="280" y="198" text-anchor="middle" font-size="12" fill="${PALETTE.muted}">Take log of both sides to bring down an unknown exponent x</text>`;
    return svgWrap(body, 'Exponential-to-logarithm conversion and change of base formula');
  },

  'congruence-sim': () => {
    let body = '';
    // Congruent pair
    body += `<polygon points="48,184 148,184 114,82" fill="${PALETTE.primarySoft}" stroke="${PALETTE.primary}" stroke-width="2.2"/>`;
    body += `<polygon points="172,184 272,184 238,82" fill="${PALETTE.primarySoft}" stroke="${PALETTE.primary}" stroke-width="2.2"/>`;
    body += `<text x="160" y="138" text-anchor="middle" font-size="18" font-weight="800" fill="${PALETTE.primary}">≅</text>`;
    body += `<text x="160" y="214" text-anchor="middle" font-size="12.5" font-weight="700" fill="${PALETTE.primary}">Congruent: SSS, SAS, AAS, RHS</text>`;

    // Similar pair
    body += `<polygon points="322,184 390,184 366,118" fill="${PALETTE.emeraldSoft}" stroke="${PALETTE.emerald}" stroke-width="2.2"/>`;
    body += `<polygon points="416,184 518,184 482,84" fill="${PALETTE.emeraldSoft}" stroke="${PALETTE.emerald}" stroke-width="2.2"/>`;
    body += `<text x="404" y="150" text-anchor="middle" font-size="18" font-weight="800" fill="${PALETTE.emerald}">~</text>`;
    body += `<text x="424" y="214" text-anchor="middle" font-size="12.5" font-weight="700" fill="${PALETTE.emerald}">Similar (×k): AAA, SSS, SAS, RHS</text>`;
    body += `<text x="280" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="${PALETTE.ink}">Length × k  →  Area × k²  →  Volume × k³</text>`;
    return svgWrap(body, 'Congruent versus similar triangles with scale factor k');
  },

  'solids-3d': () => {
    let body = '';
    // Right Cone
    body += `<ellipse cx="155" cy="182" rx="68" ry="18" fill="${PALETTE.primarySoft}" stroke="${PALETTE.primary}" stroke-width="2"/>`;
    body += `<line x1="87" y1="182" x2="155" y2="44" stroke="${PALETTE.primary}" stroke-width="2.4"/>`;
    body += `<line x1="223" y1="182" x2="155" y2="44" stroke="${PALETTE.primary}" stroke-width="2.4"/>`;
    body += `<line x1="155" y1="44" x2="155" y2="182" stroke="${PALETTE.emerald}" stroke-width="1.8" stroke-dasharray="5 3"/>`;
    body += `<line x1="155" y1="182" x2="223" y2="182" stroke="${PALETTE.rose}" stroke-width="2"/>`;
    body += `<text x="142" y="120" font-size="13" font-weight="700" fill="${PALETTE.emerald}">h</text>`;
    body += `<text x="188" y="176" font-size="13" font-weight="700" fill="${PALETTE.rose}">r</text>`;
    body += `<text x="198" y="108" font-size="13" font-weight="700" fill="${PALETTE.primary}">l</text>`;
    body += `<text x="155" y="224" text-anchor="middle" font-size="12" font-weight="700" fill="${PALETTE.ink}">Cone: V = ⅓πr²h · SA = πr² + πrl</text>`;

    // Sphere
    body += `<circle cx="404" cy="116" r="68" fill="${PALETTE.amberSoft}" fill-opacity="0.65" stroke="${PALETTE.amber}" stroke-width="2.4"/>`;
    body += `<ellipse cx="404" cy="116" rx="68" ry="18" fill="none" stroke="${PALETTE.amber}" stroke-width="1.6" stroke-dasharray="5 3"/>`;
    body += `<line x1="404" y1="116" x2="462" y2="82" stroke="${PALETTE.rose}" stroke-width="2.2"/>`;
    body += `<circle cx="404" cy="116" r="4" fill="${PALETTE.ink}"/>`;
    body += `<text x="438" y="92" font-size="13" font-weight="700" fill="${PALETTE.rose}">r</text>`;
    body += `<text x="404" y="224" text-anchor="middle" font-size="12" font-weight="700" fill="${PALETTE.ink}">Sphere: V = ⁴⁄₃πr³ · SA = 4πr²</text>`;
    return svgWrap(body, 'Right cone and sphere showing radius, height, slant height and formulas');
  },

  'circle-angles': () => {
    let body = '';
    // Left: Angle at centre = 2x angle at circumference
    body += `<circle cx="145" cy="122" r="78" fill="#f8fafc" stroke="${PALETTE.axis}" stroke-width="2"/>`;
    body += `<circle cx="145" cy="122" r="3.5" fill="${PALETTE.ink}"/>`;
    // Points A(85,172), B(205,172), C(145,44)
    body += `<polygon points="85,172 145,122 205,172" fill="${PALETTE.amberSoft}" fill-opacity="0.7" stroke="${PALETTE.amber}" stroke-width="2"/>`;
    body += `<polyline points="85,172 145,44 205,172" fill="none" stroke="${PALETTE.primary}" stroke-width="2.4"/>`;
    body += `<text x="145" y="78" text-anchor="middle" font-size="13" font-weight="800" fill="${PALETTE.primary}">θ</text>`;
    body += `<text x="145" y="148" text-anchor="middle" font-size="13" font-weight="800" fill="${PALETTE.amber}">2θ</text>`;
    body += `<text x="145" y="226" text-anchor="middle" font-size="12" font-weight="700" fill="${PALETTE.ink}">Centre Angle = 2 × Circumference</text>`;

    // Right: Cyclic Quad
    body += `<circle cx="412" cy="122" r="78" fill="#f8fafc" stroke="${PALETTE.axis}" stroke-width="2"/>`;
    body += `<polygon points="366,58 476,82 464,180 348,162" fill="${PALETTE.emeraldSoft}" fill-opacity="0.55" stroke="${PALETTE.emerald}" stroke-width="2.2"/>`;
    body += `<text x="378" y="84" font-size="13" font-weight="800" fill="${PALETTE.emerald}">α</text>`;
    body += `<text x="444" y="168" font-size="13" font-weight="800" fill="${PALETTE.emerald}">β</text>`;
    body += `<text x="412" y="226" text-anchor="middle" font-size="12" font-weight="700" fill="${PALETTE.ink}">Cyclic Quad: α + β = 180°</text>`;
    return svgWrap(body, 'Circle theorems for central angle and cyclic quadrilateral');
  },

  'circle-tangents': () => {
    let body = '';
    // Left: Radius perp tangent + external point
    body += `<circle cx="122" cy="120" r="66" fill="#f8fafc" stroke="${PALETTE.axis}" stroke-width="2"/>`;
    body += `<circle cx="122" cy="120" r="3.5" fill="${PALETTE.ink}"/>`;
    body += `<line x1="122" y1="120" x2="152" y2="61" stroke="${PALETTE.primary}" stroke-width="2"/>`;
    body += `<line x1="122" y1="120" x2="152" y2="179" stroke="${PALETTE.primary}" stroke-width="2"/>`;
    body += `<line x1="152" y1="61" x2="258" y2="120" stroke="${PALETTE.emerald}" stroke-width="2.6"/>`;
    body += `<line x1="152" y1="179" x2="258" y2="120" stroke="${PALETTE.emerald}" stroke-width="2.6"/>`;
    body += `<circle cx="258" cy="120" r="4" fill="${PALETTE.emerald}"/>`;
    body += `<text x="166" y="78" font-size="11" font-weight="700" fill="${PALETTE.primary}">90°</text>`;
    body += `<text x="208" y="82" font-size="12" font-weight="700" fill="${PALETTE.emerald}">PA = PB</text>`;
    body += `<text x="155" y="224" text-anchor="middle" font-size="12" font-weight="700" fill="${PALETTE.ink}">Radius ⊥ Tangent &amp; Equal Tangents</text>`;

    // Right: Alternate Segment Theorem
    body += `<circle cx="424" cy="112" r="68" fill="#f8fafc" stroke="${PALETTE.axis}" stroke-width="2"/>`;
    body += `<line x1="336" y1="180" x2="514" y2="180" stroke="${PALETTE.rose}" stroke-width="2.4"/>`;
    body += `<polygon points="424,180 482,82 372,72" fill="${PALETTE.amberSoft}" fill-opacity="0.55" stroke="${PALETTE.amber}" stroke-width="2.2"/>`;
    body += `<text x="454" y="172" font-size="13" font-weight="800" fill="${PALETTE.rose}">θ</text>`;
    body += `<text x="385" y="92" font-size="13" font-weight="800" fill="${PALETTE.rose}">θ</text>`;
    body += `<text x="424" y="224" text-anchor="middle" font-size="12" font-weight="700" fill="${PALETTE.ink}">Alternate Segment Theorem</text>`;
    return svgWrap(body, 'Circle tangent properties and Alternate Segment Theorem');
  },

  'bearings-3d': () => {
    let body = '';
    // Compass Rose + True Bearing 065T
    body += `<line x1="138" y1="36" x2="138" y2="206" stroke="${PALETTE.axis}" stroke-width="1.5" marker-start="url(#arr)"/>`;
    body += `<line x1="58" y1="134" x2="226" y2="134" stroke="${PALETTE.axis}" stroke-width="1.5"/>`;
    body += `<text x="138" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="${PALETTE.ink}">N (000°T)</text>`;
    body += `<line x1="138" y1="134" x2="224" y2="88" stroke="${PALETTE.primary}" stroke-width="3" marker-end="url(#arrBlue)"/>`;
    body += `<path d="M 138 92 A 42 42 0 0 1 174 114" fill="none" stroke="${PALETTE.emerald}" stroke-width="2.5"/>`;
    body += `<text x="170" y="92" font-size="12.5" font-weight="800" fill="${PALETTE.emerald}">065°T</text>`;
    body += `<text x="138" y="228" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.muted}">Clockwise from North (3 digits)</text>`;

    // 3D Cuboid with space diagonal
    body += `<polygon points="318,100 448,100 488,64 358,64" fill="#f8fafc" stroke="${PALETTE.axis}" stroke-width="1.6"/>`;
    body += `<rect x="318" y="100" width="130" height="88" fill="#ffffff" fill-opacity="0.7" stroke="${PALETTE.axis}" stroke-width="1.8"/>`;
    body += `<polygon points="448,100 488,64 488,152 448,188" fill="#f1f5f9" stroke="${PALETTE.axis}" stroke-width="1.8"/>`;
    body += `<line x1="318" y1="188" x2="488" y2="152" stroke="${PALETTE.amber}" stroke-width="2" stroke-dasharray="5 3"/>`;
    body += `<line x1="318" y1="188" x2="488" y2="64" stroke="${PALETTE.rose}" stroke-width="2.6"/>`;
    body += `<text x="418" y="108" font-size="12" font-weight="800" fill="${PALETTE.rose}">d = √(l²+w²+h²)</text>`;
    body += `<text x="404" y="228" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.muted}">3D Right-Triangle Decomposition</text>`;
    return svgWrap(body, 'True bearing clockwise from North and 3D cuboid space diagonal');
  },

  'sine-cosine-tri': () => {
    let body = '';
    body += `<polygon points="62,190 286,190 198,52" fill="${PALETTE.primarySoft}" fill-opacity="0.6" stroke="${PALETTE.primary}" stroke-width="2.5"/>`;
    body += `<text x="46" y="196" font-size="14" font-weight="800" fill="${PALETTE.ink}">A</text>`;
    body += `<text x="294" y="196" font-size="14" font-weight="800" fill="${PALETTE.ink}">B</text>`;
    body += `<text x="198" y="42" text-anchor="middle" font-size="14" font-weight="800" fill="${PALETTE.ink}">C</text>`;
    body += `<text x="252" y="116" font-size="14" font-weight="700" fill="${PALETTE.primary}">a</text>`;
    body += `<text x="118" y="116" font-size="14" font-weight="700" fill="${PALETTE.primary}">b</text>`;
    body += `<text x="174" y="210" font-size="14" font-weight="700" fill="${PALETTE.primary}">c</text>`;

    body += `<rect x="318" y="34" width="218" height="176" rx="12" fill="#f8fafc" stroke="${PALETTE.grid}"/>`;
    body += `<text x="334" y="64" font-size="12.5" font-weight="800" fill="${PALETTE.primary}">Sine Rule (opposite pair):</text>`;
    body += `<text x="334" y="88" font-size="13.5" font-weight="700" fill="${PALETTE.ink}">a/sin A = b/sin B = c/sin C</text>`;
    body += `<text x="334" y="122" font-size="12.5" font-weight="800" fill="${PALETTE.emerald}">Cosine Rule (SAS / SSS):</text>`;
    body += `<text x="334" y="146" font-size="13" font-weight="700" fill="${PALETTE.ink}">c² = a² + b² − 2ab cos C</text>`;
    body += `<text x="334" y="180" font-size="12.5" font-weight="800" fill="${PALETTE.amber}">Area = ½ ab sin C</text>`;
    return svgWrap(body, 'Non-right triangle showing Sine Rule, Cosine Rule, and Area formula');
  },

  'unit-circle': () => {
    let body = '';
    const cx = 165, cy = 126, r = 86;
    body += `<line x1="56" y1="${cy}" x2="274" y2="${cy}" stroke="${PALETTE.axis}" stroke-width="1.5" marker-end="url(#arr)"/>`;
    body += `<line x1="${cx}" y1="230" x2="${cx}" y2="22" stroke="${PALETTE.axis}" stroke-width="1.5" marker-end="url(#arr)"/>`;
    body += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f8fafc" stroke="${PALETTE.primary}" stroke-width="2.4"/>`;
    // 60 deg angle point
    const px = cx + r * 0.5, py = cy - r * 0.866;
    body += `<line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="${PALETTE.emerald}" stroke-width="2.4"/>`;
    body += `<line x1="${px}" y1="${py}" x2="${px}" y2="${cy}" stroke="${PALETTE.rose}" stroke-width="2" stroke-dasharray="4 3"/>`;
    body += `<line x1="${cx}" y1="${cy}" x2="${px}" y2="${cy}" stroke="${PALETTE.amber}" stroke-width="2.4"/>`;
    body += `<circle cx="${px}" cy="${py}" r="5" fill="${PALETTE.emerald}"/>`;
    body += `<text x="${px + 8}" y="${py - 4}" font-size="11.5" font-weight="800" fill="${PALETTE.ink}">(cos θ, sin θ)</text>`;
    // ASTC labels
    body += `<text x="208" y="96" font-size="14" font-weight="800" fill="${PALETTE.primary}">A</text>`;
    body += `<text x="114" y="96" font-size="14" font-weight="800" fill="${PALETTE.muted}">S</text>`;
    body += `<text x="114" y="168" font-size="14" font-weight="800" fill="${PALETTE.muted}">T</text>`;
    body += `<text x="208" y="168" font-size="14" font-weight="800" fill="${PALETTE.muted}">C</text>`;

    body += `<rect x="304" y="32" width="232" height="184" rx="12" fill="#f8fafc" stroke="${PALETTE.grid}"/>`;
    body += `<text x="320" y="60" font-size="13" font-weight="800" fill="${PALETTE.ink}">Key Exact Values</text>`;
    body += `<text x="320" y="88" font-size="12" fill="${PALETTE.ink}">30° (π/6): sin = ½, cos = √3/2</text>`;
    body += `<text x="320" y="114" font-size="12" fill="${PALETTE.ink}">45° (π/4): sin = √2/2, cos = √2/2</text>`;
    body += `<text x="320" y="140" font-size="12" fill="${PALETTE.ink}">60° (π/3): sin = √3/2, cos = ½</text>`;
    body += `<text x="320" y="172" font-size="12.5" font-weight="800" fill="${PALETTE.primary}">180° = π rad</text>`;
    body += `<text x="320" y="196" font-size="12" font-weight="700" fill="${PALETTE.emerald}">sin²θ + cos²θ = 1</text>`;
    return svgWrap(body, 'Unit circle with ASTC quadrants and exact special values');
  },

  'trig-waves': () => {
    let body = gridAxes(64, 130, 44, 524, 24, 230, 42);
    let sinPath = '';
    let cosPath = '';
    for (let i = 0; i <= 60; i++) {
      const t = (i / 60) * 2 * Math.PI;
      const x = 64 + (i / 60) * 420;
      const ys = 130 - Math.sin(t) * 76;
      const yc = 130 - Math.cos(t) * 76;
      sinPath += (i === 0 ? 'M ' : ' L ') + `${x.toFixed(1)} ${ys.toFixed(1)}`;
      cosPath += (i === 0 ? 'M ' : ' L ') + `${x.toFixed(1)} ${yc.toFixed(1)}`;
    }
    body += `<path d="${sinPath}" fill="none" stroke="${PALETTE.primary}" stroke-width="2.8"/>`;
    body += `<path d="${cosPath}" fill="none" stroke="${PALETTE.emerald}" stroke-width="2.4" stroke-dasharray="6 4"/>`;
    // Solution line y = 0.5
    body += `<line x1="64" y1="92" x2="484" y2="92" stroke="${PALETTE.rose}" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    body += `<circle cx="99" cy="92" r="4.5" fill="${PALETTE.rose}"/>`;
    body += `<circle cx="239" cy="92" r="4.5" fill="${PALETTE.rose}"/>`;
    body += `<text x="169" y="42" font-size="12.5" font-weight="800" fill="${PALETTE.primary}">y = sin(x)</text>`;
    body += `<text x="350" y="42" font-size="12.5" font-weight="800" fill="${PALETTE.emerald}">y = cos(x)</text>`;
    body += `<text x="274" y="148" text-anchor="middle" font-size="11.5" fill="${PALETTE.muted}">π</text>`;
    body += `<text x="484" y="148" text-anchor="middle" font-size="11.5" fill="${PALETTE.muted}">2π</text>`;
    body += `<text x="408" y="85" font-size="11" font-weight="700" fill="${PALETTE.rose}">y = ½ → 2 solutions</text>`;
    return svgWrap(body, 'Sine and cosine waves over 0 to 2pi with horizontal line y=1/2');
  },

  'boxplot-sd': () => {
    let body = '';
    // Scale line
    body += `<line x1="56" y1="202" x2="504" y2="202" stroke="${PALETTE.axis}" stroke-width="1.6"/>`;
    for (let v = 0; v <= 100; v += 20) {
      const x = 56 + (v / 100) * 448;
      body += `<line x1="${x}" y1="196" x2="${x}" y2="208" stroke="${PALETTE.axis}" stroke-width="1.4"/>`;
      body += `<text x="${x}" y="226" text-anchor="middle" font-size="11.5" fill="${PALETTE.muted}">${v}</text>`;
    }
    // Boxplot A
    body += `<line x1="100" y1="82" x2="412" y2="82" stroke="${PALETTE.primary}" stroke-width="2.2"/>`;
    body += `<line x1="100" y1="68" x2="100" y2="96" stroke="${PALETTE.primary}" stroke-width="2.4"/>`;
    body += `<line x1="412" y1="68" x2="412" y2="96" stroke="${PALETTE.primary}" stroke-width="2.4"/>`;
    body += `<rect x="190" y="56" width="146" height="52" rx="4" fill="${PALETTE.primarySoft}" stroke="${PALETTE.primary}" stroke-width="2.4"/>`;
    body += `<line x1="258" y1="56" x2="258" y2="108" stroke="${PALETTE.rose}" stroke-width="3"/>`;
    body += `<circle cx="482" cy="82" r="5" fill="${PALETTE.amber}"/>`;
    body += `<text x="482" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="${PALETTE.amber}">Outlier</text>`;
    body += `<text x="190" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.primary}">Q₁</text>`;
    body += `<text x="258" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.rose}">Median</text>`;
    body += `<text x="336" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.primary}">Q₃</text>`;

    // Boxplot B (tighter spread -> smaller IQR & SD)
    body += `<line x1="186" y1="154" x2="364" y2="154" stroke="${PALETTE.emerald}" stroke-width="2.2"/>`;
    body += `<line x1="186" y1="142" x2="186" y2="166" stroke="${PALETTE.emerald}" stroke-width="2.4"/>`;
    body += `<line x1="364" y1="142" x2="364" y2="166" stroke="${PALETTE.emerald}" stroke-width="2.4"/>`;
    body += `<rect x="236" y="132" width="76" height="44" rx="4" fill="${PALETTE.emeraldSoft}" stroke="${PALETTE.emerald}" stroke-width="2.4"/>`;
    body += `<line x1="274" y1="132" x2="274" y2="176" stroke="${PALETTE.emerald}" stroke-width="3"/>`;
    body += `<text x="424" y="158" font-size="12" font-weight="700" fill="${PALETTE.emerald}">Smaller IQR &amp; σ</text>`;
    return svgWrap(body, 'Parallel box plots comparing median, IQR, outlier, and spread');
  },

  'scatterplot-lobf': () => {
    let body = gridAxes(64, 206, 44, 514, 22, 224, 38);
    // Extrapolation shade on right
    body += `<rect x="376" y="24" width="132" height="182" fill="${PALETTE.amberSoft}" fill-opacity="0.45"/>`;
    body += `<text x="442" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.amber}">Extrapolation ⚠</text>`;
    body += `<text x="220" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.emerald}">Interpolation Zone ✓</text>`;
    // Scatter dots
    const pts = [[95,184],[122,170],[146,166],[172,148],[196,154],[224,132],[252,126],[280,108],[308,112],[338,88],[362,82]];
    pts.forEach(([x, y]) => {
      body += `<circle cx="${x}" cy="${y}" r="4.2" fill="${PALETTE.primary}"/>`;
    });
    // Line of best fit
    body += `<line x1="80" y1="190" x2="496" y2="38" stroke="${PALETTE.rose}" stroke-width="2.6"/>`;
    body += `<text x="366" y="138" font-size="12" font-weight="700" fill="${PALETTE.rose}">y = mx + c</text>`;
    return svgWrap(body, 'Bivariate scatterplot with line of best fit, interpolation and extrapolation zones');
  },

  'venn-tree': () => {
    let body = '';
    // Left: Venn diagram
    body += `<rect x="20" y="20" width="248" height="210" rx="12" fill="#f8fafc" stroke="${PALETTE.grid}"/>`;
    body += `<circle cx="114" cy="118" r="58" fill="${PALETTE.primary}" fill-opacity="0.18" stroke="${PALETTE.primary}" stroke-width="2.2"/>`;
    body += `<circle cx="176" cy="118" r="58" fill="${PALETTE.emerald}" fill-opacity="0.18" stroke="${PALETTE.emerald}" stroke-width="2.2"/>`;
    body += `<text x="86" y="122" font-size="14" font-weight="800" fill="${PALETTE.primary}">A</text>`;
    body += `<text x="145" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="${PALETTE.ink}">A∩B</text>`;
    body += `<text x="204" y="122" font-size="14" font-weight="800" fill="${PALETTE.emerald}">B</text>`;
    body += `<text x="144" y="212" text-anchor="middle" font-size="12" font-weight="800" fill="${PALETTE.ink}">P(A|B) = P(A∩B) / P(B)</text>`;

    // Right: Tree diagram
    body += `<rect x="292" y="20" width="248" height="210" rx="12" fill="#f8fafc" stroke="${PALETTE.grid}"/>`;
    body += `<line x1="316" y1="118" x2="392" y2="74" stroke="${PALETTE.primary}" stroke-width="2.2"/>`;
    body += `<line x1="316" y1="118" x2="392" y2="162" stroke="${PALETTE.primary}" stroke-width="2.2"/>`;
    body += `<line x1="392" y1="74" x2="474" y2="52" stroke="${PALETTE.emerald}" stroke-width="2"/>`;
    body += `<line x1="392" y1="74" x2="474" y2="96" stroke="${PALETTE.emerald}" stroke-width="2"/>`;
    body += `<line x1="392" y1="162" x2="474" y2="140" stroke="${PALETTE.emerald}" stroke-width="2"/>`;
    body += `<line x1="392" y1="162" x2="474" y2="184" stroke="${PALETTE.emerald}" stroke-width="2"/>`;
    body += `<text x="484" y="56" font-size="11.5" font-weight="700" fill="${PALETTE.ink}">A∩B</text>`;
    body += `<text x="484" y="100" font-size="11.5" font-weight="700" fill="${PALETTE.ink}">A∩B'</text>`;
    body += `<text x="484" y="144" font-size="11.5" font-weight="700" fill="${PALETTE.ink}">A'∩B</text>`;
    body += `<text x="484" y="188" font-size="11.5" font-weight="700" fill="${PALETTE.ink}">A'∩B'</text>`;
    body += `<text x="416" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.muted}">Multiply along branches, add paths</text>`;
    return svgWrap(body, 'Venn diagram and probability tree for conditional probability');
  },

  'counting-perm': () => {
    let body = '';
    // 3 slot boxes
    [72, 166, 260].forEach((x, idx) => {
      const vals = ['5 choices', '4 choices', '3 choices'];
      const labels = ['1st', '2nd', '3rd'];
      body += `<rect x="${x}" y="58" width="76" height="62" rx="10" fill="${PALETTE.primarySoft}" stroke="${PALETTE.primary}" stroke-width="2"/>`;
      body += `<text x="${x + 38}" y="86" text-anchor="middle" font-size="13" font-weight="800" fill="${PALETTE.primary}">${vals[idx]}</text>`;
      body += `<text x="${x + 38}" y="106" text-anchor="middle" font-size="11" fill="${PALETTE.muted}">${labels[idx]} slot</text>`;
      if (idx < 2) body += `<text x="${x + 85}" y="94" text-anchor="middle" font-size="18" font-weight="800" fill="${PALETTE.ink}">×</text>`;
    });
    body += `<rect x="368" y="58" width="144" height="62" rx="10" fill="${PALETTE.emeraldSoft}" stroke="${PALETTE.emerald}" stroke-width="2"/>`;
    body += `<text x="440" y="84" text-anchor="middle" font-size="14" font-weight="800" fill="${PALETTE.emerald}">⁵P₃ = 60</text>`;
    body += `<text x="440" y="106" text-anchor="middle" font-size="11" fill="${PALETTE.ink}">Order matters!</text>`;

    body += `<rect x="52" y="144" width="456" height="72" rx="12" fill="#f8fafc" stroke="${PALETTE.grid}"/>`;
    body += `<text x="280" y="172" text-anchor="middle" font-size="13" font-weight="800" fill="${PALETTE.ink}">Permutation: ⁿPᵣ = n! / (n − r)!   (order matters)</text>`;
    body += `<text x="280" y="198" text-anchor="middle" font-size="13" font-weight="800" fill="${PALETTE.amber}">Combination: ⁿCᵣ = n! / [r!(n − r)!]   (divide out r! duplicates)</text>`;
    return svgWrap(body, 'Slot method counting, permutations and combinations formulas');
  }
};

export const DIAGRAM_TYPES = Object.keys(RENDERERS);

export function renderDiagramSvg(type) {
  const fn = RENDERERS[type];
  if (!fn) return '';
  return fn();
}
