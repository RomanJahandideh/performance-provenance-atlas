import { useState, type ReactNode } from 'react';
import { BG, Glyph, RoleBox, Svg, T, W, W1, W3, W6, col, wrap } from './framework';
import { Chip, FADE, activate, useActive, useKeys } from './interact';
import { win, useT } from './useT';
import { goToStep } from '../lib/stepper';
import { STEPS } from '../data/steps';
import { AGENDA_TRAIL, BRANCHES, EX_EFFECTS, EX_LAYERS, EX_PARCELS, EX_STATES, LV_STOPS, PRINCIPLE, RT_SCENARIOS, RT_STATES, type DirectionState, type ExLayer } from '../data/branches';

/*
 * The future-research section: a navigational overview and three proposed
 * directions. Each direction has at most three presentation states (the
 * problem, the proposed system, the human decision); the problem and the human
 * role stay visible in every state, and nothing essential is hidden or faint.
 * Everything appears within about half a second of arrival, including deep
 * links and reduced motion. All values are illustrative.
 */

const HEADER = 'PROPOSED RESEARCH DIRECTION · CONCEPTUAL ILLUSTRATION · VALUES ILLUSTRATIVE';

function StateChips({ states, s, set }: { states: readonly DirectionState[]; s: number; set: (k: number) => void }) {
  return (
    <>
      {states.map((st, k) => (
        <Chip key={st.key} x={20 + k * 250} y={48} w={236} label={st.label} keyHint={st.key} on={s === k} onSelect={() => set(k)} title={`State ${st.key}: ${st.label}`} />
      ))}
    </>
  );
}

/** The state text panel on the right: one heading, one short paragraph. */
function StatePanel({ x, w, st, colour }: { x: number; w: number; st: DirectionState; colour: string }) {
  return (
    <g key={st.key}>
      <T x={x} y={140} size={18} fill={colour} weight={700} mono>
        {st.heading}
      </T>
      <T x={x} y={180} size={25} lh={1.32}>
        {wrap(st.text, Math.floor(w / 12.6)).join('\n')}
      </T>
    </g>
  );
}

/** The human role, always visible. */
function HumanStrip({ x, y, w, h = 64, text }: { x: number; y: number; w: number; h?: number; text: string }) {
  return (
    <g>
      <RoleBox x={x} y={y} w={w} h={h} role="human" />
      <T x={x + 22} y={y + h / 2 + 8} size={22} weight={600}>
        {text}
      </T>
    </g>
  );
}

// ── Overview: a navigational map, not a comparison ─────────────────────────
const NODE_GLYPH: Record<string, (cx: number, cy: number) => ReactNode> = {
  redteam: (cx, cy) => (
    <g>
      <rect x={cx - 34} y={cy - 22} width={68} height={44} fill="none" stroke={W6} />
      <ellipse cx={cx + 6} cy={cy + 8} rx={24} ry={10} fill="var(--orange)" opacity={0.6} />
      <path d={`M${cx - 26} ${cy - 14} l6 6 l-6 6 l-6 -6 z`} fill="var(--coral)" />
    </g>
  ),
  externality: (cx, cy) => (
    <g>
      {[-1, 0, 1].map((c) => [-1, 0].map((r) => <rect key={`${c}${r}`} x={cx + c * 24 - 11} y={cy + r * 24 - 1} width={22} height={22} fill={c === 0 && r === 0 ? 'rgba(255,255,255,0.3)' : 'none'} stroke={W6} />))}
      <path d={`M${cx} ${cy - 2} L${cx} ${cy - 30}`} stroke="var(--orange)" strokeWidth={3} markerEnd="url(#fwArrow)" />
    </g>
  ),
  living: (cx, cy) => (
    <g>
      {[0, 1, 2].map((k) => (
        <circle key={k} cx={cx} cy={cy} r={10 + k * 11} fill="none" stroke={W6} opacity={1 - k * 0.25} />
      ))}
    </g>
  ),
};

export function Agenda() {
  const t = useT(700, 60);
  const active = useActive('agenda');
  const [focus, setFocus] = useState<number | null>(null);
  const open = (i: number) => {
    const idx = STEPS.findIndex((s) => s.id === BRANCHES[i]!.step);
    if (idx >= 0) goToStep(idx);
  };
  useKeys(active, { '1': () => setFocus(0), '2': () => setFocus(1), '3': () => setFocus(2), '0': () => setFocus(null) });
  const tw = 1560 / AGENDA_TRAIL.length;
  const xs = [300, 800, 1300];
  return (
    <Svg vb="0 0 1600 600" label="One research agenda: design intention, professional design tools, environmental simulation, verified evidence and human judgment. AI suggests, simulation calculates, people decide. Three possible branches: design risk, neighbourhood effects and change over time.">
      <T x={20} y={28} size={17} fill="var(--proposal)" weight={700} mono>
        PROPOSED PHD RESEARCH · ONE SHARED FOUNDATION
      </T>
      {AGENDA_TRAIL.map((s, i) => {
        const x = 20 + i * tw;
        return (
          <g key={s.n} opacity={win(t, i * 0.06, i * 0.06 + 0.3)}>
            {i < AGENDA_TRAIL.length - 1 && <line x1={x + tw - 30} y1={82} x2={x + tw - 8} y2={82} stroke={W6} strokeWidth={2.4} markerEnd="url(#fwArrow)" />}
            <RoleBox x={x} y={48} w={tw - 40} h={68} role={s.role} />
            <T x={x + 18} y={89} size={19} weight={600}>
              {s.n}
            </T>
          </g>
        );
      })}
      <g opacity={win(t, 0.3, 0.6)}>
        <Glyph x={40} y={178} role="ai" s={22} />
        <T x={64} y={190} size={34} weight={700}>
          {PRINCIPLE}
        </T>
      </g>
      {/* three selectable map nodes on one branching line */}
      <g opacity={win(t, 0.4, 0.75)}>
        <path d={`M800 116 L800 250 M${xs[0]} 250 L${xs[2]} 250`} fill="none" stroke={W3} strokeWidth={2} strokeDasharray="4 7" />
        {BRANCHES.map((b, i) => {
          const cx = xs[i]!;
          const f = focus === i;
          return (
            <g key={b.id} className="dg-btn" role="button" tabIndex={0} aria-label={`${b.scale}: ${b.name}. ${b.sentence} Press Enter to open.`} onMouseEnter={() => setFocus(i)} onMouseLeave={() => setFocus(null)} onFocus={() => setFocus(i)} onBlur={() => setFocus(null)} onClick={() => open(i)} onKeyDown={activate(() => open(i))}>
              <rect x={cx - 240} y={256} width={480} height={234} fill="transparent" />
              <line x1={cx} y1={250} x2={cx} y2={286} stroke={f ? 'var(--yellow)' : W3} strokeWidth={f ? 3 : 2} style={FADE} />
              <circle className="dg-ring" cx={cx} cy={346} r={70} fill="none" stroke="var(--yellow)" strokeWidth={3} />
              <circle cx={cx} cy={346} r={60} fill={f ? 'rgba(137,167,255,0.18)' : 'rgba(255,255,255,0.04)'} stroke="var(--proposal)" strokeWidth={f ? 3.4 : 2} strokeDasharray="3 7" strokeLinecap="round" style={FADE} />
              {NODE_GLYPH[b.id]!(cx, 346)}
              <T x={cx} y={442} size={19} anchor="middle" fill="var(--proposal)" weight={700} mono>
                {b.scale.toUpperCase()}
              </T>
              <T x={cx} y={474} size={24} anchor="middle" weight={600} fill={W}>
                {b.name}
              </T>
            </g>
          );
        })}
      </g>
      <g opacity={win(t, 0.6, 0.9)}>
        <rect x={20} y={510} width={1560} height={1} fill={W1} />
        <T x={800} y={556} size={focus === null ? 20 : 24} anchor="middle" fill={focus === null ? W6 : W} weight={focus === null ? 400 : 500}>
          {focus === null ? 'Three possible ways into the same agenda · hover, Tab or keys 1 · 2 · 3 · Enter or click opens a branch' : BRANCHES[focus]!.sentence}
        </T>
      </g>
    </Svg>
  );
}

// ── Direction: AI Design Red-Team ──────────────────────────────────────────
const RT_INTENT: readonly { label: string; x: number; y: number }[] = [
  { label: 'Trees', x: 770, y: 186 },
  { label: 'View axis', x: 520, y: 392 },
  { label: 'Public seating', x: 610, y: 506 },
  { label: 'Stone paving', x: 650, y: 446 },
  { label: 'Library access', x: 262, y: 300 },
];

/** A scalloped tree-canopy outline, as drawn in landscape plans. */
function canopy(cx: number, cy: number, r: number, lobes: number): string {
  const pts = Array.from({ length: lobes }, (_, i) => (i / lobes) * Math.PI * 2);
  let d = `M${cx + r} ${cy}`;
  pts.forEach((a, i) => {
    const b = ((i + 1) / lobes) * Math.PI * 2;
    const m = (a + b) / 2;
    d += ` Q ${(cx + Math.cos(m) * r * 1.16).toFixed(1)} ${(cy + Math.sin(m) * r * 1.16).toFixed(1)}, ${(cx + Math.cos(b) * r).toFixed(1)} ${(cy + Math.sin(b) * r).toFixed(1)}`;
  });
  return d + ' z';
}

export function RedTeam() {
  const t = useT(600, 40);
  const active = useActive('redteam');
  const [s, setS] = useState(0);
  useKeys(active, { '1': () => setS(0), '2': () => setS(1), '3': () => setS(2) });
  const st = RT_STATES[s]!;
  return (
    <Svg vb="0 0 1600 600" label={`AI Design Red-Team, a proposed research direction. ${st.heading}: ${st.text}`}>
      <defs>
        <pattern id="rtPaver" width={36} height={18} patternUnits="userSpaceOnUse">
          <rect width={36} height={18} fill="rgba(255,255,255,0.035)" />
          <path d="M0 0.5 H36 M0 9.5 H36 M0.5 0 V9 M18.5 9 V18" stroke="rgba(255,255,255,0.13)" strokeWidth={1} />
        </pattern>
        <pattern id="rtSlab" width={48} height={28} patternUnits="userSpaceOnUse">
          <rect width={48} height={28} fill="rgba(255,255,255,0.06)" />
          <path d="M0 0.5 H48 M0.5 0 V28" stroke="rgba(255,255,255,0.2)" strokeWidth={1} />
        </pattern>
        <pattern id="rtPoche" width={8} height={8} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={8} stroke="rgba(255,255,255,0.55)" strokeWidth={1.4} />
        </pattern>
        <pattern id="rtStipple" width={10} height={10} patternUnits="userSpaceOnUse">
          <rect width={10} height={10} fill="rgba(112,215,206,0.07)" />
          <circle cx={2} cy={3} r={0.9} fill="rgba(112,215,206,0.6)" />
          <circle cx={7} cy={8} r={0.7} fill="rgba(112,215,206,0.5)" />
        </pattern>
        <pattern id="rtGrass" width={12} height={12} patternUnits="userSpaceOnUse">
          <rect width={12} height={12} fill="rgba(112,215,206,0.08)" />
          <path d="M3 9 l1 -3 l1 3 M8 4 l1 -3 l1 3" stroke="rgba(112,215,206,0.55)" strokeWidth={0.8} fill="none" />
        </pattern>
        <radialGradient id="rtHot">
          <stop offset="0" stopColor="#ff5a36" stopOpacity={0.85} />
          <stop offset="0.55" stopColor="#e8924a" stopOpacity={0.45} />
          <stop offset="1" stopColor="#e8924a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <T x={20} y={28} size={16} fill="var(--proposal)" weight={700} mono>
        {HEADER}
      </T>
      <StateChips states={RT_STATES} s={s} set={setS} />
      {/* illustrative plaza plan, drawn in landscape-plan conventions */}
      <g opacity={win(t, 0, 0.4)}>
        <rect x={20} y={116} width={800} height={474} fill="rgba(255,255,255,0.02)" stroke={W3} />
        {/* existing contours, with spot levels */}
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <path key={k} d={`M20 ${142 + k * 88} C 240 ${118 + k * 88}, 540 ${186 + k * 88}, 820 ${134 + k * 88}`} fill="none" stroke={W1} strokeWidth={k % 2 ? 0.8 : 1.3} />
        ))}
        <T x={812} y={131} size={12} fill={W6} anchor="end" mono>
          +12.5
        </T>
        <T x={264} y={359} size={12} fill={W6} anchor="end" mono>
          +11.0
        </T>
        {/* lawn and shrub planting west of the plaza */}
        <rect x={40} y={364} width={212} height={150} rx={6} fill="url(#rtGrass)" stroke="rgba(112,215,206,0.45)" strokeWidth={1} />
        {[[78, 398, 13], [100, 420, 10], [72, 436, 9], [214, 392, 12], [230, 414, 9], [196, 490, 14], [222, 478, 10]].map(([cx, cy, r], k) => (
          <g key={k}>
            <circle cx={cx! + 3} cy={cy! + 3} r={r} fill="rgba(5,18,52,0.4)" />
            <circle cx={cx} cy={cy} r={r} fill="rgba(112,215,206,0.22)" stroke="var(--cyan)" strokeWidth={1} />
            <circle cx={cx} cy={cy} r={1.6} fill="var(--cyan)" />
          </g>
        ))}
        {/* building footprint: poché walls, entrance with steps */}
        <rect x={40} y={136} width={210} height={210} fill="url(#rtPoche)" stroke={W} strokeWidth={4} />
        <rect x={52} y={148} width={186} height={186} fill="rgb(20,55,128)" stroke={W6} strokeWidth={1} />
        <rect x={246} y={270} width={8} height={44} fill="rgb(20,55,128)" />
        {[0, 1, 2].map((k) => (
          <line key={k} x1={258 + k * 5} y1={268} x2={258 + k * 5} y2={316} stroke={W6} strokeWidth={1} />
        ))}
        <T x={64} y={180} size={20} fill={W} weight={600}>
          Library
        </T>
        <T x={64} y={204} size={12} fill={W6} mono>
          FFL +12.15
        </T>
        {/* plaza: running-bond stone paving inside a kerb */}
        <rect x={270} y={136} width={530} height={434} fill="url(#rtPaver)" />
        <rect x={270} y={136} width={530} height={434} fill="none" stroke={W6} strokeWidth={2} />
        <rect x={276} y={142} width={518} height={422} fill="none" stroke={W3} strokeWidth={0.8} />
        {/* tree trench under the canopy row, stippled groundcover */}
        <rect x={286} y={160} width={488} height={74} rx={4} fill="url(#rtStipple)" stroke="rgba(112,215,206,0.35)" strokeWidth={1} />
        {/* trees: shadow, scalloped canopy, branch structure, trunk, grate */}
        {[330, 430, 530, 630, 730].map((cx) => (
          <g key={cx}>
            <circle cx={cx + 9} cy={196 + 9} r={34} fill="rgba(5,18,52,0.45)" />
            <path d={canopy(cx, 196, 34, 14)} fill="rgba(112,215,206,0.18)" stroke="var(--cyan)" strokeWidth={1.4} />
            {Array.from({ length: 7 }, (_, k) => {
              const a = (k / 7) * Math.PI * 2 + 0.3;
              return <line key={k} x1={cx} y1={196} x2={cx + Math.cos(a) * 24} y2={196 + Math.sin(a) * 24} stroke="var(--cyan)" strokeWidth={0.8} opacity={0.7} />;
            })}
            <rect x={cx - 7} y={189} width={14} height={14} fill="none" stroke={W6} strokeWidth={0.8} />
            <circle cx={cx} cy={196} r={3} fill="var(--cyan)" />
          </g>
        ))}
        {/* raised planter with rain-garden planting */}
        <path d="M660 312 h120 v96 h-120 z" fill="url(#rtStipple)" stroke="rgba(112,215,206,0.45)" strokeWidth={1.2} />
        {[[690, 340], [730, 352], [760, 336], [708, 384], [748, 390]].map(([x, y], k) => (
          <g key={k}>
            <circle cx={x! + 2} cy={y! + 2} r={9} fill="rgba(5,18,52,0.35)" />
            <circle cx={x} cy={y} r={9} fill="rgba(112,215,206,0.24)" stroke="var(--cyan)" strokeWidth={0.9} />
          </g>
        ))}
        {/* larger slabs marking the seating terrace */}
        <rect x={316} y={500} width={472} height={56} fill="url(#rtSlab)" stroke={W3} strokeWidth={0.8} />
        {/* benches with slats and backrests */}
        {[330, 480, 630].map((bx) => (
          <g key={bx}>
            <rect x={bx} y={520} width={130} height={16} fill="rgba(255,255,255,0.18)" stroke={W} strokeWidth={1} />
            <line x1={bx} y1={538} x2={bx + 130} y2={538} stroke={W} strokeWidth={2} />
            {Array.from({ length: 12 }, (_, k) => (
              <line key={k} x1={bx + 10 * (k + 1)} y1={520} x2={bx + 10 * (k + 1)} y2={536} stroke={W6} strokeWidth={0.7} />
            ))}
          </g>
        ))}
        {/* protected view axis and library access */}
        <line x1={800} y1={470} x2={252} y2={292} stroke="var(--coral)" strokeWidth={2} strokeDasharray="9 7" />
        <rect x={244} y={276} width={12} height={32} fill="var(--coral)" />
        {/* north arrow and scale bar */}
        <g transform="translate(232 548)">
          <circle cx={0} cy={0} r={14} fill="none" stroke={W6} />
          <path d="M0 -12 L6 6 L0 2 L-6 6 z" fill={W} />
          <T x={0} y={-18} size={12} fill={W6} anchor="middle" mono>
            N
          </T>
        </g>
        <g>
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x={40 + k * 30} y={548} width={30} height={7} fill={k % 2 ? 'none' : W6} stroke={W6} strokeWidth={0.8} />
          ))}
          <T x={40} y={572} size={11} fill={W6} mono>
            0
          </T>
          <T x={160} y={572} size={11} fill={W6} anchor="end" mono>
            20 m
          </T>
        </g>
        <T x={804} y={584} size={15} fill={W6} anchor="end" mono>
          ILLUSTRATIVE SITE
        </T>
      </g>
      {/* state 1: the scenarios designers usually test, and what stays untested */}
      <g opacity={s === 0 ? 1 : 0} style={FADE}>
        <rect x={420} y={246} width={300} height={40} fill={BG} opacity={0.92} />
        <T x={432} y={273} size={20} fill={W}>
          ✓ Tested: typical summer day
        </T>
        {([[400, 470, 'heat + crowd'], [700, 340, 'drought'], [90, 400, 'cooling failure'], [300, 560, 'wind']] as const).map(([x, y, l]) => (
          <g key={l}>
            <circle cx={x} cy={y} r={18} fill="rgba(232,146,74,0.2)" stroke="var(--orange)" strokeWidth={2} strokeDasharray="4 4" />
            <T x={x} y={y + 7} size={20} anchor="middle" weight={700} fill="var(--orange)">
              ?
            </T>
            <rect x={x + 22} y={y - 12} width={l.length * 9.8 + 8} height={24} fill={BG} opacity={0.85} />
            <T x={x + 26} y={y + 6} size={16} fill="var(--orange)" mono>
              {l.toUpperCase()}
            </T>
          </g>
        ))}
      </g>
      {/* states 2 and 3: an AI-proposed scenario, a simulated weakness, a minimal repair */}
      <g opacity={s >= 1 ? 1 : 0} style={FADE}>
        <ellipse cx={545} cy={528} rx={s === 1 ? 240 : 130} ry={s === 1 ? 90 : 48} fill="url(#rtHot)" opacity={s === 1 ? 1 : 0.4} style={{ transition: 'all 300ms ease' }} />
        <rect x={322} y={498} width={446} height={52} rx={10} fill="rgba(200,185,255,0.14)" stroke={col('ai')} strokeWidth={2.4} strokeDasharray="8 6" />
        <rect x={330} y={466} width={250} height={28} fill={BG} opacity={0.9} />
        <T x={338} y={487} size={17} fill={col('ai')} mono>
          AI REPAIR: LIGHT CANOPY
        </T>
      </g>
      {/* protected intentions: always visible, emphasised in state 3 */}
      {RT_INTENT.map((p) => (
        <g key={p.label} opacity={s === 2 ? 1 : 0.8} style={FADE}>
          <Glyph x={p.x} y={p.y} role="human" s={s === 2 ? 22 : 18} />
          <rect x={p.x + 14} y={p.y - 15} width={p.label.length * 10.6 + 14} height={28} fill={BG} opacity={0.9} />
          <T x={p.x + 20} y={p.y + 7} size={18} fill="var(--coral)" weight={s === 2 ? 700 : 400} mono>
            {p.label.toUpperCase()}
          </T>
        </g>
      ))}
      {/* right panel: one state at a time */}
      <StatePanel x={860} w={720} st={st} colour={s === 0 ? 'var(--orange)' : s === 1 ? col('ai') : 'var(--coral)'} />
      <g opacity={s >= 1 ? 1 : 0} style={FADE}>
        <T x={860} y={352} size={17} fill={W6} mono>
          {`SCENARIO: ${RT_SCENARIOS[0].toUpperCase()}`}
        </T>
        <T x={860} y={388} size={19} fill={W}>
          Time outside comfort, before repair
        </T>
        <rect x={860} y={398} width={600} height={26} fill="var(--orange)" opacity={0.9} />
        <T x={860} y={452} size={19} fill={W}>
          After the repair, re-simulated
        </T>
        <rect x={860} y={462} width={260} height={26} fill="var(--cyan)" opacity={0.9} />
        <T x={1480} y={512} size={16} fill="var(--orange)" anchor="end" mono>
          ILLUSTRATIVE BARS · NOT A RESULT
        </T>
      </g>
      <g opacity={s === 0 ? 1 : 0} style={FADE}>
        <T x={860} y={352} size={17} fill={W6} mono>
          STRESS SCENARIOS THE AI COULD PROPOSE
        </T>
        <T x={860} y={388} size={20} fill={W} lh={1.4}>
          {RT_SCENARIOS.map((r) => `· ${r}`).join('\n')}
        </T>
      </g>
      <HumanStrip x={860} y={526} w={720} text="Designer decides: accept, revise or reject" />
    </Svg>
  );
}

// ── Direction: Neighbourhood Externality Co-Designer ───────────────────────
const LAYER_COLOUR: Record<ExLayer, string> = { Shadow: 'rgba(5,18,52,0.62)', Heat: 'var(--orange)', Glare: 'rgba(255,255,255,0.9)', Wind: 'var(--cyan)', Runoff: 'var(--proposal)' };
const PRIORITY_CONFLICT: Record<string, boolean> = { garden: true, school: true, plaza: true, site: true };

/** Building volumes relative to the site anchor: footprint offset, width, depth and an illustrative height. */
const TOWER_VOLUMES = [{ dx: -45, dy: 30, w: 90, d: 90, h: 280 }];
const ALT_VOLUMES = [
  { dx: -95, dy: 30, w: 190, d: 110, h: 60 },
  { dx: -30, dy: 66, w: 110, d: 66, h: 210 },
];
/** Shadow direction per unit of height: the sun in the south-west casts shadows to the north-east. */
const SUN = { x: 0.75, y: -1 };

/** The shadow of a box: its footprint swept along the sun vector (convex hull of base and offset base). */
function castShadow(x: number, y: number, w: number, d: number, h: number): string {
  const vx = SUN.x * h;
  const vy = SUN.y * h;
  const x1 = x + w;
  const y1 = y + d;
  // bottom-left, top-left, top-left+v, top-right+v, bottom-right+v, bottom-right
  return `M${x} ${y1} L${x} ${y} L${x + vx} ${y + vy} L${x1 + vx} ${y + vy} L${x1 + vx} ${y1 + vy} L${x1} ${y1} z`;
}

export function Externality() {
  const t = useT(600, 40);
  const active = useActive('externality');
  const [s, setS] = useState(0);
  const [layers, setLayers] = useState<Record<ExLayer, boolean>>({ Shadow: true, Heat: true, Glare: true, Wind: true, Runoff: true });
  const toggle = (l: ExLayer) => setLayers((v) => ({ ...v, [l]: !v[l] }));
  useKeys(active, { '1': () => setS(0), '2': () => setS(1), '3': () => setS(2), '4': () => toggle('Shadow'), '5': () => toggle('Heat'), '6': () => toggle('Glare'), '7': () => toggle('Wind'), '8': () => toggle('Runoff') });
  const alt = s === 2;
  const fx = EX_EFFECTS[alt ? 'alternative' : 'tower'];
  const st = EX_STATES[s]!;
  const site = EX_PARCELS.find((p) => p.id === 'site')!;
  const sc = { x: site.x + site.w / 2, y: site.y + 60 };
  const net = (pid: string) => EX_LAYERS.reduce((acc, l) => acc + (layers[l] ? (fx[l][pid] ?? 0) : 0), 0);
  const target = (pid: string) => {
    const p = EX_PARCELS.find((q) => q.id === pid)!;
    return { x: p.x + p.w / 2, y: p.y + p.h / 2 + 30 };
  };
  return (
    <Svg vb="0 0 1600 600" label={`Neighbourhood Externality Co-Designer, a proposed research direction. ${st.heading}: ${st.text} The system shows trade-offs; it does not calculate fairness.`}>
      <defs>
        <marker id="exArrow" viewBox="0 0 10 10" refX={8} refY={5} markerUnits="userSpaceOnUse" markerWidth={16} markerHeight={16} orient="auto">
          <path d="M0 0L10 5L0 10z" fill={W} />
        </marker>
      </defs>
      <T x={20} y={28} size={16} fill="var(--proposal)" weight={700} mono>
        {HEADER}
      </T>
      <StateChips states={EX_STATES} s={s} set={setS} />
      {EX_LAYERS.map((l, k) => (
        <Chip key={l} x={790 + k * 158} y={48} w={148} label={l} keyHint={String(k + 4)} kind="layer" size={18} on={layers[l]} onSelect={() => toggle(l)} title={`${l} layer`} />
      ))}
      {/* neighbourhood map: streets, parcels, footprints */}
      <g opacity={win(t, 0, 0.4)}>
        <rect x={20} y={116} width={960} height={474} fill="rgba(255,255,255,0.02)" stroke={W3} />
        <rect x={20} y={320} width={960} height={60} fill="rgba(255,255,255,0.07)" />
        <rect x={470} y={116} width={60} height={474} fill="rgba(255,255,255,0.07)" />
        <line x1={20} y1={350} x2={980} y2={350} stroke={W3} strokeDasharray="12 10" />
        <line x1={500} y1={116} x2={500} y2={590} stroke={W3} strokeDasharray="12 10" />
        <T x={960} y={344} size={15} fill={W6} anchor="end" mono>
          MAIN STREET
        </T>
        {/* building footprints and landscape */}
        <path d="M60 220 h160 v36 h-110 v54 h-50 z M280 220 h150 v90 h-50 v-54 h-100 z" fill="rgba(255,255,255,0.16)" stroke={W6} />
        {[0, 1, 2, 3].map((k) => (
          <line key={k} x1={556} y1={226 + k * 22} x2={716} y2={226 + k * 22} stroke="var(--cyan)" strokeWidth={6} opacity={0.35} />
        ))}
        <rect x={866} y={210} width={96} height={96} fill="rgba(255,255,255,0.16)" stroke={W6} />
        {[40, 100, 160].map((x) => (
          <rect key={x} x={x} y={470} width={46} height={100} fill="rgba(255,255,255,0.16)" stroke={W6} />
        ))}
        {[640, 740, 840, 940].map((x) => (
          <circle key={x} cx={x} cy={540} r={20} fill="rgba(112,215,206,0.14)" stroke="var(--cyan)" />
        ))}
        {EX_PARCELS.map((p) => {
          const v = p.id === 'site' ? 0 : net(p.id);
          const conflict = s === 1 && PRIORITY_CONFLICT[p.id];
          return (
            <g key={p.id}>
              <rect x={p.x} y={p.y} width={p.w} height={p.h} fill={p.id === 'site' ? 'rgba(255,255,255,0.06)' : v > 0.05 ? `rgba(232,146,74,${Math.min(0.32, 0.1 + v * 0.18)})` : v < -0.05 ? 'rgba(112,215,206,0.2)' : 'rgba(255,255,255,0.02)'} stroke={conflict ? 'var(--coral)' : W6} strokeWidth={conflict ? 3.2 : 1.3} strokeDasharray={p.id === 'site' ? undefined : '6 5'} style={FADE} />
              <path d={`M${p.x} ${p.y} h16 L${p.x} ${p.y + 16} z`} fill="var(--yellow)" opacity={0.9} />
              <rect x={p.x + 8} y={p.y + 8} width={Math.min(p.w - 16, Math.max(p.name.length * 10.4, p.priority.length * 9.4) + 20)} height={60} fill={BG} opacity={0.82} />
              <T x={p.x + 18} y={p.y + 34} size={20} weight={600}>
                {p.name}
              </T>
              <T x={p.x + 18} y={p.y + 58} size={15} fill={conflict ? 'var(--coral)' : W6} mono>
                {p.priority.toUpperCase()}
              </T>
            </g>
          );
        })}
      </g>
      {/* shadows first, cast from each actual volume: one sun direction, length ∝ height (illustrative) */}
      <g opacity={layers.Shadow ? 1 : 0} style={FADE}>
        {(alt ? ALT_VOLUMES : TOWER_VOLUMES).map((v) => (
          <path key={`${v.dx}-${v.h}`} d={castShadow(sc.x + v.dx, sc.y + v.dy, v.w, v.d, v.h)} fill={LAYER_COLOUR.Shadow} />
        ))}
      </g>
      {/* the project: a tall tower, or the AI-suggested stepped alternative */}
      {!alt ? (
        <rect x={sc.x - 45} y={sc.y + 30} width={90} height={90} fill="rgba(255,255,255,0.3)" stroke={W} strokeWidth={2.4} />
      ) : (
        <g>
          <rect x={sc.x - 95} y={sc.y + 30} width={190} height={110} fill="rgba(112,215,206,0.18)" stroke={col('ai')} strokeWidth={2.4} strokeDasharray="8 6" />
          <rect x={sc.x - 30} y={sc.y + 66} width={110} height={66} fill="rgba(255,255,255,0.24)" stroke={col('ai')} strokeDasharray="8 6" />
        </g>
      )}
      {/* effects that cross the boundary */}
      {EX_LAYERS.filter((l) => l !== 'Shadow').map((l, k) => (
        <g key={l} opacity={layers[l] ? 1 : 0} style={FADE}>
          {Object.entries(fx[l]).map(([pid, v]) => {
            const to = target(pid);
            const off = (k - 1.5) * 22;
            return <path key={pid} d={`M${sc.x + off} ${sc.y + 80} Q ${(sc.x + to.x) / 2} ${Math.min(sc.y, to.y) - 40}, ${to.x + off} ${to.y}`} fill="none" stroke={LAYER_COLOUR[l]} strokeWidth={2 + Math.abs(v ?? 0) * 5} strokeDasharray={(v ?? 0) < 0 ? '3 7' : l === 'Glare' ? '2 6' : undefined} strokeLinecap="round" markerEnd="url(#exArrow)" style={{ transition: 'all 300ms ease' }} />;
          })}
        </g>
      ))}
      {/* right panel */}
      <StatePanel x={1010} w={570} st={st} colour={s === 0 ? 'var(--orange)' : s === 1 ? 'var(--coral)' : col('ai')} />
      <T x={1010} y={356} size={16} fill={W6} mono>
        GAINS ← · → BURDENS · ILLUSTRATIVE
      </T>
      {EX_PARCELS.filter((p) => p.id !== 'site').map((p, i) => {
        const v = net(p.id);
        const y = 370 + i * 30;
        return (
          <g key={p.id}>
            <T x={1010} y={y + 20} size={18}>
              {p.name}
            </T>
            <line x1={1330} y1={y} x2={1330} y2={y + 28} stroke={W3} />
            <rect x={v >= 0 ? 1330 : 1330 + v * 150} y={y + 6} width={Math.abs(v) * 150} height={18} fill={v >= 0 ? 'var(--orange)' : 'var(--cyan)'} style={{ transition: 'all 300ms ease' }} />
          </g>
        );
      })}
      <HumanStrip x={1010} y={526} w={570} text="Shows trade-offs, not fairness: people decide" />
    </Svg>
  );
}

// ── Direction: Living Environment Co-Designer ──────────────────────────────
/** Illustrative heat-stress curves, 0 (comfortable) to 1, over 40 years. */
const staticCurve = (y: number) => 0.28 + 0.62 * (y / 40) - 0.12 * Math.max(0, (y - 28) / 12);
const adaptCurve = (y: number) => (y < 20 ? staticCurve(y) : y < 24 ? staticCurve(20) - (y - 20) * 0.07 : Math.max(0.3, staticCurve(20) - 0.28 - (y - 24) * 0.006));

/** A lobed, slightly irregular canopy outline (tree in section-elevation); trunk base at 0,0. */
function lobedCanopy(cx: number, cy: number, rx: number, ry: number, lobes: number, seed: number): string {
  const p = (i: number, m = 1) => {
    const a = (i / lobes) * Math.PI * 2;
    const j = 1 + 0.07 * Math.sin(i * 2.3 + seed);
    return [cx + Math.cos(a) * rx * j * m, cy + Math.sin(a) * ry * j * m] as const;
  };
  let d = `M${p(0)[0].toFixed(1)} ${p(0)[1].toFixed(1)}`;
  for (let i = 0; i < lobes; i++) {
    const c = p(i + 0.5, 1.14);
    const e = p(i + 1);
    d += ` Q ${c[0].toFixed(1)} ${c[1].toFixed(1)}, ${e[0].toFixed(1)} ${e[1].toFixed(1)}`;
  }
  return d + ' z';
}
const LV_CANOPY = lobedCanopy(0, -158, 80, 60, 17, 0.4);
const LV_CANOPY_BACK = lobedCanopy(14, -170, 66, 46, 13, 1.9);
const LV_BRANCHES = [
  'M0 -96 Q -18 -116, -44 -142',
  'M0 -100 Q 16 -122, 40 -160',
  'M-1 -104 Q -4 -150, -12 -192',
  'M1 -112 Q 30 -126, 58 -136',
  'M-22 -118 Q -36 -150, -30 -176',
  'M20 -128 Q 22 -160, 14 -186',
];
/** Scale figures, about 1.7 m tall; base at 0,0. */
const LV_STAND = 'M-4.5 -22 Q 0 -24, 4.5 -22 L 5.5 -10 L 3.4 -10 L 3 0 L 0.8 0 L 0 -9 L -0.8 0 L -3 0 L -3.4 -10 L -5.5 -10 z';
const LV_WALK = 'M-4 -22 Q 0 -24, 4.5 -22 L 6.5 -12 L 4.6 -11.5 L 6 0 L 3.6 0 L 0.5 -9 L -3 0 L -5.6 0 L -2.6 -11 L -5.5 -11 z';

export function Living() {
  const t = useT(600, 40);
  const active = useActive('living');
  const [s, setS] = useState(0);
  const [adaptive, setAdaptive] = useState(true);
  useKeys(active, { '1': () => setS(0), '2': () => setS(1), '3': () => setS(2), '4': () => setS(3), '5': () => setS(4), '6': () => setAdaptive(false), '7': () => setAdaptive(true) });
  const year = LV_STOPS[s]!.year;
  const growth = Math.min(1, year / 40);
  const ad = adaptive;
  const intervened = ad && year >= 20;
  const stress = (ad ? adaptCurve : staticCurve)(year);
  const moisture = intervened ? 0.75 : Math.max(0.2, 0.7 - year * 0.02);
  const people = stress > 0.66 ? 1 : stress > 0.5 ? 2 : 4;
  const cx0 = 870;
  const cx1 = 1540;
  const cy0 = 160;
  const cy1 = 400;
  const X = (yr: number) => cx0 + ((cx1 - cx0) * yr) / 40;
  const Y = (v: number) => cy1 - (cy1 - cy0) * v;
  const line = (f: (y: number) => number) => Array.from({ length: 81 }, (_, k) => k / 2).map((yr, k) => `${k ? 'L' : 'M'}${X(yr).toFixed(1)} ${Y(f(yr)).toFixed(1)}`).join(' ');
  const band = (f: (y: number) => number) => {
    const ys = Array.from({ length: 81 }, (_, k) => k / 2);
    const up = ys.map((yr) => `${X(yr).toFixed(1)} ${Y(Math.min(1, f(yr) + 0.02 + yr * 0.005)).toFixed(1)}`);
    const dn = [...ys].reverse().map((yr) => `${X(yr).toFixed(1)} ${Y(Math.max(0, f(yr) - 0.02 - yr * 0.005)).toFixed(1)}`);
    return `M${up.join(' L')} L${dn.join(' L')} z`;
  };
  const threshold = 0.66;
  return (
    <Svg vb="0 0 1600 600" label={`Living Environment Co-Designer, a proposed research direction. ${LV_STOPS[s]!.label}: ${LV_STOPS[s]!.note}. ${ad ? 'Adaptive pathway' : 'Static design'}. The system does not predict the future; it helps designers monitor change and prepare interventions.`}>
      <defs>
        <pattern id="lvPoche" width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={7} height={7} fill="rgba(255,255,255,0.1)" />
          <line x1={0} y1={0} x2={0} y2={7} stroke="rgba(255,255,255,0.5)" strokeWidth={1.2} />
        </pattern>
        <pattern id="lvEarth" width={24} height={14} patternUnits="userSpaceOnUse">
          <path d="M2 12 L10 2 M6 12 L14 2 M10 12 L18 2" stroke="rgba(255,255,255,0.22)" strokeWidth={0.9} />
        </pattern>
        <pattern id="lvLeaf" width={9} height={9} patternUnits="userSpaceOnUse">
          <rect width={9} height={9} fill="rgba(112,215,206,0.16)" />
          <path d="M1 4 a 2 2 0 0 1 3 0 M5 8 a 2 2 0 0 1 3 0" fill="none" stroke="rgba(112,215,206,0.55)" strokeWidth={0.7} />
        </pattern>
        <pattern id="lvHatch" width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={10} stroke="var(--orange)" strokeWidth={2.4} opacity={0.5} />
        </pattern>
      </defs>
      <T x={20} y={28} size={16} fill="var(--proposal)" weight={700} mono>
        {HEADER}
      </T>
      {LV_STOPS.map((st, k) => (
        <Chip key={st.label} x={20 + k * 156} y={48} w={146} label={st.label} keyHint={String(k + 1)} kind="time" size={18} on={s === k} onSelect={() => setS(k)} title={`Time: ${st.label}`} />
      ))}
      <Chip x={830} y={48} w={200} label="Static design" keyHint="6" size={18} on={!ad} onSelect={() => setAdaptive(false)} />
      <Chip x={1042} y={48} w={236} label="Adaptive pathway" keyHint="7" kind="ai" size={18} on={ad} onSelect={() => setAdaptive(true)} />
      {/* illustrative courtyard section, drawn in landscape-section conventions */}
      <g opacity={win(t, 0, 0.4)}>
        <rect x={20} y={116} width={800} height={474} fill="rgba(255,255,255,0.02)" stroke={W3} />
        <T x={40} y={150} size={22} fill={W} weight={600}>
          {`${LV_STOPS[s]!.label} · ${LV_STOPS[s]!.note}`}
        </T>
        {/* summer sun and sun-angle rays */}
        <g>
          {Array.from({ length: 10 }, (_, k) => {
            const a = (k / 10) * Math.PI * 2;
            return <line key={k} x1={760 + Math.cos(a) * 24} y1={200 + Math.sin(a) * 24} x2={760 + Math.cos(a) * 32} y2={200 + Math.sin(a) * 32} stroke="var(--yellow)" strokeWidth={1.6} />;
          })}
          <circle cx={760} cy={200} r={18} fill="rgba(242,207,85,0.12)" stroke="var(--yellow)" strokeWidth={2.4} />
          {[0, 1, 2].map((k) => (
            <line key={k} x1={736 - k * 6} y1={222 + k * 14} x2={560 - k * 60} y2={470 + k * 6} stroke="var(--yellow)" strokeWidth={1} strokeDasharray="2 6" opacity={0.45} />
          ))}
        </g>
        {/* earth below grade: section hatch */}
        <rect x={24} y={532} width={792} height={30} fill="url(#lvEarth)" />
        <line x1={24} y1={562} x2={816} y2={562} stroke={W3} strokeWidth={0.8} strokeDasharray="4 4" />
        {/* buildings cut in section: poché walls and slabs, glazing facing the courtyard */}
        {[
          { x: 30, y: 240, w: 110, h: 280, glass: 'right' },
          { x: 700, y: 270, w: 110, h: 250, glass: 'left' },
        ].map((b) => (
          <g key={b.x}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h + 14} fill="url(#lvPoche)" stroke={W} strokeWidth={2.4} />
            <rect x={b.x + 9} y={b.y + 12} width={b.w - 18} height={b.h - 12} fill="rgb(22,58,132)" />
            {Array.from({ length: Math.floor((b.h - 12) / 56) }, (_, k) => (
              <rect key={k} x={b.x + 9} y={b.y + 12 + (k + 1) * 56 - 5} width={b.w - 18} height={5} fill="url(#lvPoche)" stroke={W6} strokeWidth={0.6} />
            ))}
            {Array.from({ length: Math.floor((b.h - 12) / 56) }, (_, k) => {
              const gx = b.glass === 'right' ? b.x + b.w - 9 : b.x;
              return (
                <g key={`g${k}`}>
                  <rect x={gx} y={b.y + 24 + k * 56} width={9} height={30} fill="rgb(22,58,132)" />
                  <line x1={gx + 3} y1={b.y + 24 + k * 56} x2={gx + 3} y2={b.y + 54 + k * 56} stroke="var(--cyan)" strokeWidth={0.9} />
                  <line x1={gx + 6} y1={b.y + 24 + k * 56} x2={gx + 6} y2={b.y + 54 + k * 56} stroke="var(--cyan)" strokeWidth={0.9} />
                </g>
              );
            })}
            <line x1={b.x - 4} y1={b.y} x2={b.x + b.w + 4} y2={b.y} stroke={W} strokeWidth={3} />
          </g>
        ))}
        {/* heat stored above the paving */}
        <g opacity={Math.min(1, Math.max(0, (stress - 0.35) * 2.4))} style={FADE}>
          <rect x={140} y={482} width={560} height={38} fill="url(#lvHatch)" />
          {[0, 1, 2, 3, 4].map((k) => (
            <path key={k} d={`M${180 + k * 110} 514 q 6 -8 0 -16 q -6 -8 0 -16`} fill="none" stroke="var(--orange)" strokeWidth={1.6} />
          ))}
        </g>
        {/* paving in section: unit joints over a bedding course */}
        <rect x={140} y={520} width={560} height={12} fill={`rgba(255,255,255,${0.4 - growth * 0.25})`} style={FADE} />
        {Array.from({ length: 19 }, (_, k) => (
          <line key={k} x1={168 + k * 28} y1={520} x2={168 + k * 28} y2={532} stroke="rgba(5,18,52,0.6)" strokeWidth={1} />
        ))}
        <line x1={20} y1={520} x2={820} y2={520} stroke={W} strokeWidth={2.4} />
        {/* soil moisture held below the paving */}
        <rect x={140} y={540} width={560 * moisture} height={14} fill="var(--proposal)" opacity={0.75} style={{ transition: 'all 300ms ease' }} />
        <T x={140} y={578} size={16} fill={W6} mono>
          {`SOIL MOISTURE · ${intervened ? 'PERMEABLE PAVING' : year >= 18 ? 'WEATHERED PAVING STORES HEAT' : 'NEW PAVING'}`}
        </T>
        {/* shrubs at the building edges */}
        {[[156, 520, 15], [178, 520, 10], [684, 520, 15], [662, 520, 10]].map(([x, y, r], k) => (
          <path key={k} d={`M${x! - r!} ${y} a ${r} ${r! * 0.85} 0 0 1 ${r! * 2} 0 z`} fill="rgba(112,215,206,0.2)" stroke="var(--cyan)" strokeWidth={1.2} />
        ))}
        {/* trees in section-elevation: root ball, tapering trunk, branch frame, lobed canopy, cast shade */}
        {[250, 420, 590].map((tx) => {
          const k = (22 + 58 * growth) / 80;
          return (
            <g key={tx}>
              <ellipse cx={tx - 30 * k} cy={521} rx={72 * k} ry={4} fill="rgba(5,18,52,0.55)" style={{ transition: 'all 300ms ease' }} />
              <g style={{ transform: `translate(${tx}px, 520px) scale(${k})`, transition: 'transform 300ms ease' }}>
                <ellipse cx={0} cy={26} rx={38} ry={16} fill="rgba(112,215,206,0.06)" stroke="var(--cyan)" strokeWidth={1} strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
                {[-24, -12, 12, 24].map((rx) => (
                  <path key={rx} d={`M0 6 Q ${rx * 0.6} 16, ${rx} ${28 + Math.abs(rx) * 0.2}`} fill="none" stroke="var(--cyan)" strokeWidth={0.8} opacity={0.6} vectorEffect="non-scaling-stroke" />
                ))}
                <path d={LV_CANOPY_BACK} fill="rgba(112,215,206,0.1)" stroke="var(--cyan)" strokeWidth={0.8} opacity={0.7} vectorEffect="non-scaling-stroke" />
                <path d={LV_CANOPY} fill="url(#lvLeaf)" stroke="var(--cyan)" strokeWidth={1.6} vectorEffect="non-scaling-stroke" />
                <path d="M-6 0 C -5 -40, -4 -80, -3 -104 L 3 -104 C 4 -80, 5 -40, 6 0 z" fill="rgb(170,190,220)" stroke={W} strokeWidth={0.8} vectorEffect="non-scaling-stroke" />
                {LV_BRANCHES.map((d, i) => (
                  <path key={i} d={d} fill="none" stroke="rgb(190,205,230)" strokeWidth={1.6} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                ))}
              </g>
              {[-8, 0, 8].map((g) => (
                <path key={g} d={`M${tx + g - 3} 520 l 3 -7 l 3 7`} fill="none" stroke="var(--cyan)" strokeWidth={1} />
              ))}
            </g>
          );
        })}
        {/* designer-approved temporary shade: a tensile sail on two masts */}
        <g opacity={intervened && year < 40 ? 1 : 0} style={FADE}>
          <rect x={300} y={517} width={250} height={5} fill="rgba(200,185,255,0.35)" />
          <line x1={296} y1={350} x2={290} y2={520} stroke={col('ai')} strokeWidth={2} />
          <line x1={554} y1={362} x2={560} y2={520} stroke={col('ai')} strokeWidth={2} />
          <line x1={296} y1={350} x2={262} y2={520} stroke={col('ai')} strokeWidth={0.8} strokeDasharray="3 4" />
          <line x1={554} y1={362} x2={588} y2={520} stroke={col('ai')} strokeWidth={0.8} strokeDasharray="3 4" />
          <path d="M300 350 Q 425 372, 550 362 L 550 370 Q 425 384, 300 360 z" fill="rgba(200,185,255,0.3)" stroke={col('ai')} strokeDasharray="6 5" strokeWidth={2.2} />
          <T x={425} y={340} size={16} fill={col('ai')} anchor="middle" mono>
            TEMPORARY SHADE · DESIGNER-APPROVED
          </T>
        </g>
        {/* scale figures: courtyard users */}
        {Array.from({ length: people }, (_, k) => (
          <g key={k} transform={`translate(${[322, 360, 474, 512][k]} 520)`}>
            <circle cx={0} cy={-27} r={4.2} fill="var(--coral)" />
            <path d={k % 2 ? LV_WALK : LV_STAND} fill="var(--coral)" />
          </g>
        ))}
      </g>
      {/* illustrative heat-stress chart */}
      <T x={cx0} y={140} size={17} fill={W6} mono>
        HEAT STRESS IN SUMMER USE · ILLUSTRATIVE
      </T>
      <line x1={cx0} y1={cy1} x2={cx1} y2={cy1} stroke={W6} />
      <line x1={cx0} y1={cy0} x2={cx0} y2={cy1} stroke={W6} />
      {[0, 10, 20, 30, 40].map((yr) => (
        <T key={yr} x={X(yr)} y={cy1 + 26} size={16} fill={W6} anchor={yr === 40 ? 'end' : yr === 0 ? 'start' : 'middle'} mono>
          {yr === 0 ? 'NOW' : `${yr} YR`}
        </T>
      ))}
      <path d={band(ad ? adaptCurve : staticCurve)} fill="url(#lvHatch)" opacity={0.6} style={FADE} />
      <line x1={cx0} y1={Y(threshold)} x2={cx1} y2={Y(threshold)} stroke="var(--coral)" strokeWidth={2.4} strokeDasharray="9 6" />
      <T x={cx0 + 12} y={Y(threshold) - 10} size={16} fill="var(--coral)" mono>
        LIMIT CHOSEN BY THE DESIGNER
      </T>
      <path d={line(staticCurve)} fill="none" stroke={W} strokeWidth={ad ? 1.6 : 3.4} opacity={ad ? 0.45 : 1} style={FADE} />
      <path d={line(adaptCurve)} fill="none" stroke={col('ai')} strokeWidth={ad ? 3.4 : 1.6} strokeDasharray="10 6" opacity={ad ? 1 : 0.45} style={FADE} />
      <circle cx={X(18)} cy={Y(staticCurve(18))} r={8} fill="none" stroke="var(--coral)" strokeWidth={2.6} />
      <line x1={X(20)} y1={cy0} x2={X(20)} y2={cy1} stroke={col('ai')} strokeDasharray="3 5" opacity={ad ? 1 : 0.4} />
      <T x={X(20) + 10} y={cy0 + 18} size={16} fill={col('ai')} mono>
        INTERVENTION
      </T>
      <line x1={X(year)} y1={cy0 - 4} x2={X(year)} y2={cy1} stroke="var(--yellow)" strokeWidth={2.4} style={{ transition: 'all 300ms ease' }} />
      <circle cx={X(year)} cy={Y(stress)} r={8} fill="var(--yellow)" style={{ transition: 'all 300ms ease' }} />
      <T x={cx0} y={456} size={17} fill="var(--orange)" mono>
        HATCH = UNCERTAINTY, WIDER FURTHER AHEAD
      </T>
      <T x={cx0} y={484} size={18} fill={W} lh={1.28}>
        {wrap('Not a prediction: it helps designers monitor change, see when a chosen threshold is crossed, and prepare interventions.', 66).join('\n')}
      </T>
      <HumanStrip x={cx0} y={538} w={cx1 - cx0 + 40} h={52} text="Designer sets the limit and chooses the pathway" />
    </Svg>
  );
}

export const BRANCH_RATIO = { agenda: 1600 / 600, redteam: 1600 / 600, externality: 1600 / 600, living: 1600 / 600 } as const;
