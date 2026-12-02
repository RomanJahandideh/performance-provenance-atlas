import { useRef, useState, type MouseEvent } from 'react';
import { Svg, T, W, W1, W3, W6 } from './framework';

/** A lobed canopy outline; trunk base at 0,0. */
function lobed(cx: number, cy: number, rx: number, ry: number, lobes: number, seed: number): string {
  const p = (i: number, m = 1) => {
    const a = (i / lobes) * Math.PI * 2;
    const j = 1 + 0.08 * Math.sin(i * 2.1 + seed);
    return [cx + Math.cos(a) * rx * j * m, cy + Math.sin(a) * ry * j * m] as const;
  };
  let d = `M${p(0)[0].toFixed(1)} ${p(0)[1].toFixed(1)}`;
  for (let i = 0; i < lobes; i++) {
    const c = p(i + 0.5, 1.15);
    const e = p(i + 1);
    d += ` Q ${c[0].toFixed(1)} ${c[1].toFixed(1)}, ${e[0].toFixed(1)} ${e[1].toFixed(1)}`;
  }
  return d + ' z';
}

const GROUND = 470;
const BIG_CANOPY = lobed(0, -250, 150, 110, 21, 0.7);
const BIG_BACK = lobed(30, -270, 120, 86, 15, 2.2);
const SMALL_CANOPY = lobed(0, -62, 30, 24, 11, 1.3);
const PATH = 'M40 540 C 220 540, 260 470, 420 480 S 640 540, 760 500 S 940 452, 1080 470';
const STOPS = [
  { x: 150, y: 532, label: 'Tabriz' },
  { x: 520, y: 505, label: 'Istanbul' },
  { x: 840, y: 478, label: 'Vancouver' },
];
const LEAVES = [
  { x: 1340, d: 0, s: 7 },
  { x: 1460, d: 2.4, s: 8.5 },
  { x: 1520, d: 4.8, s: 6.5 },
  { x: 1400, d: 6.1, s: 9 },
  { x: 1280, d: 3.3, s: 7.5 },
];

/** A welcoming closing scene: the path so far, a bench under a tree, a seat left open. Click the ground to plant a tree. */
export function Welcome() {
  const ref = useRef<SVGGElement>(null);
  const [trees, setTrees] = useState<{ x: number; k: number; id: number }[]>([]);
  const [seat, setSeat] = useState(false);

  const plant = (e: MouseEvent<SVGRectElement>) => {
    const g = ref.current;
    const m = g?.getScreenCTM();
    if (!g || !m) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    setTrees((ts) => [...ts.slice(-23), { x: Math.round(pt.x), k: 0.7 + ((pt.x * 7) % 10) / 20, id: Date.now() }]);
  };

  return (
    <Svg vb="0 0 1600 560" label="A welcoming closing scene: a path from Tabriz through Istanbul and Vancouver arrives at a UBC signpost and a bench under a large tree, with one seat left open for the conversation. Click the ground to plant a tree.">
      <defs>
        <pattern id="wcLeaf" width={10} height={10} patternUnits="userSpaceOnUse">
          <rect width={10} height={10} fill="rgba(112,215,206,0.16)" />
          <path d="M1 4 a 2 2 0 0 1 3 0 M5 8 a 2 2 0 0 1 3 0" fill="none" stroke="rgba(112,215,206,0.6)" strokeWidth={0.7} />
        </pattern>
        <pattern id="wcGrass" width={16} height={12} patternUnits="userSpaceOnUse">
          <path d="M3 10 l1.5 -4 l1.5 4 M10 6 l1.5 -4 l1.5 4" stroke="rgba(112,215,206,0.4)" strokeWidth={0.8} fill="none" />
        </pattern>
        <radialGradient id="wcSun">
          <stop offset="0" stopColor="rgba(242,207,85,0.35)" />
          <stop offset="1" stopColor="rgba(242,207,85,0)" />
        </radialGradient>
      </defs>
      <g ref={ref} className="wc">
        {/* sky: sun, drifting clouds, birds */}
        <circle cx={640} cy={104} r={120} fill="url(#wcSun)" />
        <g className="wc-spin" style={{ transformOrigin: '640px 104px' }}>
          {Array.from({ length: 12 }, (_, k) => {
            const a = (k / 12) * Math.PI * 2;
            return <line key={k} x1={640 + Math.cos(a) * 52} y1={104 + Math.sin(a) * 52} x2={640 + Math.cos(a) * 66} y2={104 + Math.sin(a) * 66} stroke="var(--yellow)" strokeWidth={2} strokeLinecap="round" />;
          })}
        </g>
        <circle cx={640} cy={104} r={40} fill="rgba(242,207,85,0.15)" stroke="var(--yellow)" strokeWidth={2.4} />
        {[
          { x: 300, y: 90, s: 1, c: 'wc-cloud1' },
          { x: 1000, y: 70, s: 0.8, c: 'wc-cloud2' },
        ].map((c) => (
          <g key={c.x} className={c.c}>
            <path d={`M${c.x} ${c.y} a ${28 * c.s} ${22 * c.s} 0 0 1 ${50 * c.s} -10 a ${30 * c.s} ${26 * c.s} 0 0 1 ${56 * c.s} 6 a ${22 * c.s} ${18 * c.s} 0 0 1 ${20 * c.s} 26 h ${-126 * c.s} a ${14 * c.s} ${14 * c.s} 0 0 1 0 -22 z`} fill="rgba(255,255,255,0.05)" stroke={W3} strokeWidth={1.2} />
          </g>
        ))}
        {[0, 1, 2].map((k) => (
          <g key={k} className="wc-bird" style={{ animationDelay: `${k * -5.5}s` }}>
            <path d={`M${-40 + k * 26} ${150 + k * 22} q 8 -8 14 0 q 6 -8 14 0`} fill="none" stroke={W6} strokeWidth={1.8} strokeLinecap="round" />
          </g>
        ))}
        {/* distant hills, drawn as contour lines */}
        {[0, 1, 2].map((k) => (
          <path key={k} d={`M0 ${380 + k * 28} C 300 ${330 + k * 30}, 600 ${400 + k * 20}, 900 ${360 + k * 26} S 1400 ${350 + k * 30}, 1600 ${392 + k * 24}`} fill="none" stroke={k ? W1 : W3} strokeWidth={k ? 0.9 : 1.2} />
        ))}
        {/* ground: click to plant */}
        <rect x={0} y={GROUND} width={1600} height={90} fill="url(#wcGrass)" />
        <rect x={0} y={420} width={1600} height={140} fill="transparent" style={{ cursor: 'copy' }} onClick={plant} />
        <line x1={0} y1={GROUND} x2={1600} y2={GROUND} stroke={W3} strokeWidth={1.2} />
        {/* the path so far */}
        <path d={PATH} fill="none" stroke="rgba(242,207,85,0.18)" strokeWidth={16} strokeLinecap="round" pointerEvents="none" />
        <path className="wc-walk" d={PATH} fill="none" stroke="var(--yellow)" strokeWidth={2.2} strokeDasharray="2 12" strokeLinecap="round" pointerEvents="none" />
        {STOPS.map((s) => (
          <g key={s.label} className="wc-pin" pointerEvents="all">
            <path d={`M${s.x} ${s.y} c -12 -16, -12 -30, 0 -34 c 12 4, 12 18, 0 34 z`} fill="var(--coral)" />
            <circle cx={s.x} cy={s.y - 23} r={4.5} fill="rgb(20,55,128)" />
            <T x={s.x} y={s.y - 46} size={16} fill={W} anchor="middle" mono>
              {s.label.toUpperCase()}
            </T>
          </g>
        ))}
        {/* where the path arrives: a signpost */}
        <g className="wc-sign" pointerEvents="all">
          <line x1={928} y1={GROUND} x2={928} y2={384} stroke={W} strokeWidth={3} />
          <path d="M916 384 h 160 l 14 16 l -14 16 h -160 z" fill="rgb(52,72,110)" stroke="var(--yellow)" strokeWidth={2} />
          <T x={998} y={406} size={15} fill="var(--yellow)" anchor="middle" weight={700} mono>
            UBC
          </T>
        </g>
        {/* trees visitors planted */}
        {trees.map((t) => (
          <g key={t.id} transform={`translate(${t.x} ${GROUND}) scale(${t.k})`} pointerEvents="none">
            <g className="wc-grow">
              <path d={SMALL_CANOPY} fill="url(#wcLeaf)" stroke="var(--cyan)" strokeWidth={1.4} vectorEffect="non-scaling-stroke" />
              <path d="M-3 0 L -1.5 -40 L 1.5 -40 L 3 0 z" fill="rgb(170,190,220)" />
              <ellipse cx={-8} cy={1} rx={26} ry={3} fill="rgba(5,18,52,0.5)" />
            </g>
          </g>
        ))}
        {/* the big tree */}
        <g transform={`translate(1420 ${GROUND})`} pointerEvents="none">
          <ellipse cx={-50} cy={2} rx={170} ry={8} fill="rgba(5,18,52,0.5)" />
          <g className="wc-sway">
            <path d={BIG_BACK} fill="rgba(112,215,206,0.1)" stroke="var(--cyan)" strokeWidth={1} opacity={0.7} />
            <path d={BIG_CANOPY} fill="url(#wcLeaf)" stroke="var(--cyan)" strokeWidth={1.8} />
            {['M0 -150 Q -40 -190, -90 -230', 'M0 -160 Q 30 -200, 80 -270', 'M-2 -170 Q -8 -240, -20 -320', 'M2 -180 Q 60 -200, 110 -215', 'M-40 -195 Q -70 -250, -60 -290'].map((d) => (
              <path key={d} d={d} fill="none" stroke="rgb(190,205,230)" strokeWidth={2.4} strokeLinecap="round" />
            ))}
          </g>
          <path d="M-12 0 C -10 -60, -8 -120, -5 -168 L 5 -168 C 8 -120, 10 -60, 12 0 z" fill="rgb(170,190,220)" stroke={W} strokeWidth={1} />
        </g>
        {LEAVES.map((l) => (
          <ellipse key={l.x} className="wc-leaf" cx={l.x} cy={300} rx={5} ry={2.6} fill="var(--cyan)" style={{ animationDelay: `${-l.d}s`, animationDuration: `${l.s}s` }} pointerEvents="none" />
        ))}
        {/* the bench: one figure, one open seat */}
        <g>
          <rect x={1120} y={428} width={210} height={8} rx={2} fill="rgba(255,255,255,0.25)" stroke={W} strokeWidth={1.4} />
          <rect x={1120} y={402} width={210} height={6} rx={2} fill="none" stroke={W6} strokeWidth={1.4} />
          {[1130, 1320].map((x) => (
            <line key={x} x1={x} y1={402} x2={x} y2={GROUND} stroke={W} strokeWidth={2.4} />
          ))}
          {/* seated figure */}
          <g fill="var(--coral)">
            <circle cx={1170} cy={378} r={8} />
            <path d="M1161 390 Q 1170 386, 1179 390 L 1182 428 L 1158 428 z" />
            <path d="M1158 428 h 34 l 2 6 v 30 h -7 v -26 h -29 z" />
          </g>
          {/* open seat */}
          <g className="wc-seat" onMouseEnter={() => setSeat(true)} onMouseLeave={() => setSeat(false)} style={{ cursor: 'pointer' }}>
            <rect x={1218} y={330} width={96} height={104} rx={10} fill={seat ? 'rgba(242,207,85,0.12)' : 'rgba(242,207,85,0.03)'} stroke="var(--yellow)" strokeWidth={2} strokeDasharray="6 6" />
            <T x={1266} y={318} size={18} fill="var(--yellow)" anchor="middle" weight={600}>
              {seat ? 'Welcome!' : 'a seat for you'}
            </T>
          </g>
          {/* speech bubble */}
          <g className="wc-bubble" style={{ transformOrigin: '1080px 340px' }}>
            <path d="M1014 290 h 136 a 14 14 0 0 1 14 14 v 26 a 14 14 0 0 1 -14 14 h -2 l 8 16 l -24 -16 h -118 a 14 14 0 0 1 -14 -14 v -26 a 14 14 0 0 1 14 -14 z" fill="rgba(20,55,128,0.95)" stroke={W} strokeWidth={1.4} />
            <T x={1075} y={324} size={20} fill={W} anchor="middle" weight={600}>
              Let’s talk!
            </T>
          </g>
        </g>
        {/* hint and counter */}
        <T x={24} y={34} size={15} fill={W6} mono>
          CLICK THE GROUND TO PLANT A TREE
        </T>
        <T x={24} y={58} size={15} fill="var(--cyan)" mono>
          {trees.length ? `TREES PLANTED TOGETHER: ${trees.length}` : 'THE CONVERSATION STARTS HERE'}
        </T>
      </g>
    </Svg>
  );
}

/** A friendly opening scene: architecture on one side, landscape on the other, and Roman with his design tools in between. */
export function Hello() {
  const G = 290;
  const tag = (x: number, text: string) => (
    <g>
      <line x1={x} y1={G + 8} x2={x} y2={G + 18} stroke="var(--yellow)" strokeWidth={1.4} />
      <T x={x} y={G + 40} size={17} fill="var(--yellow)" anchor="middle" weight={700} mono>
        {text}
      </T>
    </g>
  );
  return (
    <Svg vb="0 0 1600 340" label="A friendly opening scene: an architectural building on the left, a landscape with trees and a pond on the right, and Roman in between waving hello beside a drafting easel with a design tool on it.">
      <defs>
        <pattern id="hiLeaf" width={10} height={10} patternUnits="userSpaceOnUse">
          <rect width={10} height={10} fill="rgba(112,215,206,0.16)" />
          <path d="M1 4 a 2 2 0 0 1 3 0 M5 8 a 2 2 0 0 1 3 0" fill="none" stroke="rgba(112,215,206,0.6)" strokeWidth={0.7} />
        </pattern>
        <pattern id="hiPoche" width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={7} stroke="rgba(255,255,255,0.4)" strokeWidth={1} />
        </pattern>
        <radialGradient id="hiSun">
          <stop offset="0" stopColor="rgba(242,207,85,0.35)" />
          <stop offset="1" stopColor="rgba(242,207,85,0)" />
        </radialGradient>
      </defs>
      <g className="wc">
        {/* sky */}
        <circle cx={1500} cy={70} r={80} fill="url(#hiSun)" />
        <g className="wc-spin" style={{ transformOrigin: '1500px 70px' }}>
          {Array.from({ length: 12 }, (_, k) => {
            const a = (k / 12) * Math.PI * 2;
            return <line key={k} x1={1500 + Math.cos(a) * 36} y1={70 + Math.sin(a) * 36} x2={1500 + Math.cos(a) * 46} y2={70 + Math.sin(a) * 46} stroke="var(--yellow)" strokeWidth={2} strokeLinecap="round" />;
          })}
        </g>
        <circle cx={1500} cy={70} r={28} fill="rgba(242,207,85,0.15)" stroke="var(--yellow)" strokeWidth={2.4} />
        <g className="wc-cloud1">
          <path d="M560 60 a 28 22 0 0 1 50 -10 a 30 26 0 0 1 56 6 a 22 18 0 0 1 20 26 h -126 a 14 14 0 0 1 0 -22 z" fill="rgba(255,255,255,0.05)" stroke={W3} strokeWidth={1.2} />
        </g>
        {[0, 1].map((k) => (
          <g key={k} className="wc-bird" style={{ animationDelay: `${k * -7}s` }}>
            <path d={`M${-40 + k * 30} ${50 + k * 22} q 8 -8 14 0 q 6 -8 14 0`} fill="none" stroke={W6} strokeWidth={1.8} strokeLinecap="round" />
          </g>
        ))}
        {/* landscape contours behind the trees */}
        {[0, 1, 2].map((k) => (
          <path key={k} d={`M960 ${262 - k * 18} C 1100 ${236 - k * 20}, 1300 ${250 - k * 16}, 1600 ${226 - k * 18}`} fill="none" stroke={k ? W1 : W3} strokeWidth={k ? 0.9 : 1.2} />
        ))}
        <line x1={0} y1={G} x2={1600} y2={G} stroke={W} strokeWidth={2} />

        {/* ARCHITECTURE: a pavilion in elevation */}
        <g>
          <rect x={120} y={146} width={330} height={12} fill="url(#hiPoche)" stroke={W} strokeWidth={2} />
          <rect x={140} y={158} width={280} height={132} fill="rgba(255,255,255,0.05)" stroke={W} strokeWidth={2} />
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <rect x={156 + k * 64} y={176} width={52} height={64} fill="rgba(112,215,206,0.12)" stroke="var(--cyan)" strokeWidth={1.2} />
              <line x1={182 + k * 64} y1={176} x2={182 + k * 64} y2={240} stroke="var(--cyan)" strokeWidth={0.8} />
              <line x1={160 + k * 64} y1={232} x2={176 + k * 64} y2={184} stroke="rgba(255,255,255,0.3)" strokeWidth={0.8} />
            </g>
          ))}
          <rect x={262} y={248} width={36} height={42} fill="rgba(242,207,85,0.15)" stroke={W} strokeWidth={1.4} />
          <circle cx={290} cy={270} r={2} fill={W} />
          <rect x={420} y={204} width={64} height={86} fill="rgba(255,255,255,0.04)" stroke={W} strokeWidth={1.6} />
          <rect x={434} y={220} width={36} height={40} fill="rgba(112,215,206,0.12)" stroke="var(--cyan)" strokeWidth={1} />
          {/* dimension line */}
          <line x1={140} y1={122} x2={420} y2={122} stroke={W6} strokeWidth={1} />
          {[140, 420].map((x) => (
            <line key={x} x1={x - 5} y1={127} x2={x + 5} y2={117} stroke={W6} strokeWidth={1.4} />
          ))}
          <T x={280} y={114} size={13} fill={W6} anchor="middle" mono>
            14.0 m
          </T>
          {tag(300, 'ARCHITECTURE')}
        </g>

        {/* COMPUTATIONAL TOOLS: Roman at a drafting easel with a node graph */}
        <g>
          <line x1={760} y1={250} x2={736} y2={G} stroke={W} strokeWidth={2} />
          <line x1={860} y1={250} x2={884} y2={G} stroke={W} strokeWidth={2} />
          <rect x={720} y={140} width={180} height={112} rx={6} fill="rgba(13,40,96,0.95)" stroke={W} strokeWidth={2} />
          {[[738, 160], [738, 206], [800, 182], [850, 170], [850, 214]].map(([x, y], k) => (
            <rect key={k} x={x} y={y} width={34} height={20} rx={3} fill={k === 2 ? 'rgba(242,207,85,0.25)' : 'rgba(112,215,206,0.18)'} stroke={k === 2 ? 'var(--yellow)' : 'var(--cyan)'} strokeWidth={1.2} />
          ))}
          <path d="M772 170 C 786 170, 786 192, 800 192 M772 216 C 786 216, 786 192, 800 192 M834 192 C 842 192, 842 180, 850 180 M834 192 C 842 192, 842 224, 850 224" fill="none" stroke={W6} strokeWidth={1.2} />
          <line x1={738} y1={240} x2={882} y2={240} stroke={W3} strokeWidth={2} />
          <circle className="hi-slide" cx={790} cy={240} r={5} fill="var(--yellow)" />
          {/* Roman, waving */}
          <g transform={`translate(660 ${G})`} fill="var(--coral)">
            <circle cx={0} cy={-62} r={10} />
            <path d="M-11 -48 Q 0 -52, 11 -48 L 13 -22 L 8 -22 L 7 0 L 2 0 L 0 -20 L -2 0 L -7 0 L -8 -22 L -13 -22 z" />
            <path d="M11 -46 L 30 -30 L 27 -26 L 8 -40 z" />
            <g className="hi-wave" style={{ transformOrigin: '-10px -46px' }}>
              <path d="M-8 -46 L -26 -74 L -31 -71 L -13 -42 z" />
              <circle cx={-29} cy={-76} r={4} />
            </g>
          </g>
          <g className="wc-bubble" style={{ transformOrigin: '600px 160px' }}>
            <path d="M540 120 h 118 a 14 14 0 0 1 14 14 v 26 a 14 14 0 0 1 -14 14 h -30 l 10 20 l -30 -20 h -68 a 14 14 0 0 1 -14 -14 v -26 a 14 14 0 0 1 14 -14 z" fill="rgba(20,55,128,0.95)" stroke={W} strokeWidth={1.4} />
            <T x={598} y={154} size={22} fill={W} anchor="middle" weight={600}>
              Hello!
            </T>
          </g>
          {tag(780, 'COMPUTATIONAL TOOLS')}
        </g>

        {/* LANDSCAPE: trees, planting and a pond */}
        <g>
          <ellipse cx={1360} cy={G - 2} rx={90} ry={9} fill="rgba(112,215,206,0.25)" stroke="var(--cyan)" strokeWidth={1.4} />
          <path d="M1300 286 q 10 -4 20 0 M1350 290 q 10 -4 20 0" fill="none" stroke="var(--cyan)" strokeWidth={1} />
          {[[1040, 0.7], [1480, 0.62], [1540, 0.5]].map(([x, k]) => (
            <g key={x} transform={`translate(${x} ${G}) scale(${k})`}>
              <ellipse cx={-8} cy={1} rx={26} ry={3} fill="rgba(5,18,52,0.5)" />
              <path d={SMALL_CANOPY} fill="url(#hiLeaf)" stroke="var(--cyan)" strokeWidth={1.4} vectorEffect="non-scaling-stroke" />
              <path d="M-3 0 L -1.5 -40 L 1.5 -40 L 3 0 z" fill="rgb(170,190,220)" />
            </g>
          ))}
          <g transform={`translate(1190 ${G}) scale(0.6)`}>
            <ellipse cx={-50} cy={2} rx={170} ry={8} fill="rgba(5,18,52,0.5)" />
            <g className="wc-sway">
              <path d={BIG_BACK} fill="rgba(112,215,206,0.1)" stroke="var(--cyan)" strokeWidth={1} opacity={0.7} vectorEffect="non-scaling-stroke" />
              <path d={BIG_CANOPY} fill="url(#hiLeaf)" stroke="var(--cyan)" strokeWidth={1.8} vectorEffect="non-scaling-stroke" />
            </g>
            <path d="M-12 0 C -10 -60, -8 -120, -5 -168 L 5 -168 C 8 -120, 10 -60, 12 0 z" fill="rgb(170,190,220)" stroke={W} strokeWidth={1} vectorEffect="non-scaling-stroke" />
          </g>
          {[[1100, 13], [1122, 9], [1268, 12], [1440, 10]].map(([x, r]) => (
            <path key={x} d={`M${x! - r!} ${G} a ${r} ${r! * 0.85} 0 0 1 ${r! * 2} 0 z`} fill="rgba(112,215,206,0.2)" stroke="var(--cyan)" strokeWidth={1.2} />
          ))}
          {tag(1260, 'LANDSCAPE')}
        </g>
      </g>
    </Svg>
  );
}

export const WELCOME_RATIO = { welcome: 1600 / 560, hello: 1600 / 340 } as const;
