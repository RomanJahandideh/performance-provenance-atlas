import type { ReactElement } from 'react';
import type { DiagramId } from '../data/types';
import { useT, win } from './useT';
import { iso, isoBoxFaces, pts } from './iso';
import { Hello, Welcome, WELCOME_RATIO } from './welcome';
import { Agenda, BRANCH_RATIO, Externality, Living, RedTeam } from './branches';
import { PmgFlow, PROJECT_RATIO, ZlaFlow } from './projects';
import { Colophon, COLOPHON_RATIO } from './colophon';
import { Architecture, AtlasFull, AtlasOpen, Branches, Capability, Confluence, Dir1, Dir2, Dir3, FRAMEWORK_RATIO, Gap, Loop, Platform, ProvenanceChain, Roles, Route, RqMap, Scenario, Soa } from './framework';

/*
 * Diagrams drawn in one sheet language: thin white linework on blue, yellow
 * for the active path, cyan for computed results, orange for limits.
 * Every diagram fits its own viewBox, so nothing can spill into other panels.
 */

const Y = 'var(--yellow)';
const C = 'var(--cyan)';
const O = 'var(--orange)';
const R = 'var(--red)';
const W = 'rgba(255,255,255,0.9)';
const W5 = 'rgba(255,255,255,0.45)';
const W2 = 'rgba(255,255,255,0.18)';
const FILL = 'rgba(255,255,255,0.06)';

function Label({ x, y, children, fill = W5, size = 15, anchor = 'start', weight = 400 }: { x: number; y: number; children: React.ReactNode; fill?: string; size?: number; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  return (
    <text x={x} y={y} fill={fill} fontSize={size} textAnchor={anchor} fontWeight={weight} className="dg-mono">
      {children}
    </text>
  );
}

function Box({ x, y, w, h, stroke = W5, fill = FILL, dash }: { x: number; y: number; w: number; h: number; stroke?: string; fill?: string; dash?: string }) {
  return <rect x={x} y={y} width={w} height={h} fill={fill} stroke={stroke} strokeWidth={1.4} strokeDasharray={dash} />;
}

function Svg({ vb, children }: { vb: string; children: React.ReactNode }) {
  return (
    <svg viewBox={vb} className="dg" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <defs>
        <marker id="arY" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill={Y} />
        </marker>
        <marker id="arW" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill={W5} />
        </marker>
        <pattern id="hatchO" width={8} height={8} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={8} stroke={O} strokeWidth={1.4} opacity={0.7} />
        </pattern>
      </defs>
      {children}
    </svg>
  );
}

// ── 01 · Research site plan (title + closing) ───────────────────────────────
function Site() {
  const t = useT(3200, 300);
  const plots = [
    { x: 0, y: 0, w: 150, d: 150, label: 'FOUNDATIONS', sub: 'Tabriz · Istanbul · SFU', h: 18, color: W },
    { x: 190, y: 0, w: 150, d: 150, label: 'PERCEPTION + BODY', sub: 'eCAADe · ISS · BioTerrarium', h: 34, color: C },
    { x: 380, y: 0, w: 150, d: 150, label: 'RESEARCH PROJECTS', sub: 'rules → geometry → evidence', h: 50, color: C },
    { x: 570, y: 0, w: 150, d: 150, label: 'PROPOSED PHD', sub: 'performance provenance', h: 0, color: Y },
  ];
  const ox = 128;
  const oy = 120;
  return (
    <Svg vb="0 0 760 600">
      <g transform={`translate(${ox},${oy}) scale(0.84)`}>
        {plots.map((p, i) => {
          const g = win(t, i * 0.18, i * 0.18 + 0.3);
          const proposed = p.h === 0;
          const base = [iso(p.x, p.y), iso(p.x + p.w, p.y), iso(p.x + p.w, p.y + p.d), iso(p.x, p.y + p.d)];
          const mass = isoBoxFaces(p.w * 0.55, p.d * 0.55, p.h * g);
          const o = iso(p.x + p.w * 0.22, p.y + p.d * 0.22);
          const tag = iso(p.x + p.w, p.y - 6);
          return (
            <g key={p.label} opacity={0.15 + 0.85 * g}>
              <polygon points={pts(base)} fill={proposed ? 'rgba(242,207,85,0.06)' : 'rgba(255,255,255,0.05)'} stroke={proposed ? Y : W5} strokeWidth={1.3} strokeDasharray={proposed ? '4 7' : '7 6'} />
              {!proposed && (
                <g transform={`translate(${o.x},${o.y})`}>
                  <polygon points={mass.left} fill="rgba(255,255,255,0.10)" stroke={W} strokeWidth={1.3} />
                  <polygon points={mass.right} fill="rgba(255,255,255,0.20)" stroke={W} strokeWidth={1.3} />
                  <polygon points={mass.top} fill="rgba(255,255,255,0.28)" stroke={p.color} strokeWidth={1.5} />
                </g>
              )}
              {proposed && (
                <g transform={`translate(${o.x},${o.y})`}>
                  <polygon points={isoBoxFaces(p.w * 0.55, p.d * 0.55, 0).base} fill="none" stroke={Y} strokeWidth={1.6} strokeDasharray="3 6" />
                </g>
              )}
              <g transform={`translate(${tag.x + 6},${tag.y - 44}) rotate(-30)`}>
                <rect x={-4} y={-15} width={p.label.length * 9.4 + 8} height={21} fill="rgba(13,40,96,0.95)" stroke={p.color} strokeWidth={1.1} />
                <Label x={0} y={1} fill={p.color} size={13} weight={500}>
                  {p.label}
                </Label>
              </g>
            </g>
          );
        })}
        {/* yellow route linking the platforms */}
        <polyline
          points={pts(plots.map((p) => iso(p.x + p.w / 2, p.y + p.d / 2, p.h * 0.6)))}
          fill="none"
          stroke={Y}
          strokeWidth={2.4}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - win(t, 0.55, 1)}
        />
        {plots.map((p, i) => {
          const c = iso(p.x + p.w / 2, p.y + p.d / 2, p.h * 0.6);
          return <circle key={i} cx={c.x} cy={c.y} r={6} fill={Y} opacity={win(t, 0.6 + i * 0.08, 0.7 + i * 0.08)} />;
        })}
      </g>
      <Label x={36} y={575} size={13}>
        SPATIAL DESIGN → INTERACTIVE SYSTEMS → COMPUTATIONAL DESIGN → PROPOSED
      </Label>
    </Svg>
  );
}

// ── 05 · eCAADe transparency sweep ──────────────────────────────────────────
function Depth() {
  const t = useT(4200, 500);
  const tr = Math.round(10 + 80 * t);
  const flipped = tr >= 60;
  return (
    <Svg vb="0 0 700 820">
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={60} y1={230 + i * 90} x2={640} y2={230 + i * 90} stroke={W2} strokeDasharray="4 8" />
      ))}
      <Label x={60} y={200} size={14}>
        DEPTH JUDGED BY 60 PEOPLE · WHICH ONE IS NEARER?
      </Label>
      <circle cx={220} cy={410} r={92} fill="rgb(244,123,92)" fillOpacity={(100 - tr) / 100} stroke="var(--coral)" strokeWidth={2} />
      <circle cx={480} cy={410} r={92} fill="rgb(20,45,110)" fillOpacity={Math.max(0.15, (100 - tr) / 100)} stroke={C} strokeWidth={2} />
      <Label x={220} y={540} anchor="middle" size={15} fill={W}>
        WARM · BRIGHT
      </Label>
      <Label x={480} y={540} anchor="middle" size={15} fill={W}>
        COOL · DARK
      </Label>
      <g style={{ transition: 'transform .6s var(--ease)' }} transform={`translate(${flipped ? 480 : 220},0)`}>
        <line x1={0} y1={300} x2={0} y2={262} stroke={flipped ? C : 'var(--coral)'} strokeWidth={3} markerEnd="url(#arY)" />
        <Label x={0} y={250} anchor="middle" size={16} fill={flipped ? C : 'var(--coral)'} weight={600}>
          NEARER
        </Label>
      </g>
      {/* transparency meter */}
      <line x1={60} y1={660} x2={640} y2={660} stroke={W2} strokeWidth={6} strokeLinecap="round" />
      <line x1={60} y1={660} x2={60 + 580 * ((tr - 10) / 80)} y2={660} stroke={Y} strokeWidth={6} strokeLinecap="round" />
      <line x1={60 + 580 * (50 / 80)} y1={645} x2={60 + 580 * (50 / 80)} y2={675} stroke={W5} strokeWidth={1.5} />
      <Label x={60 + 580 * (50 / 80)} y={700} anchor="middle" size={13}>
        60%
      </Label>
      <Label x={60} y={740} size={22} fill={W} weight={600}>
        Transparency {tr}%
      </Label>
      <Label x={640} y={740} anchor="end" size={16} fill={flipped ? Y : W5} weight={600}>
        {flipped ? 'the rule flips' : 'warm reads nearer'}
      </Label>
    </Svg>
  );
}

// ── 09 · Retrieve → answer → verify ─────────────────────────────────────────
function Pipeline() {
  const t = useT(3200, 400);
  const stages = ['RETRIEVE', 'ANSWER', 'VERIFY'];
  const sub = ['finds relevant clauses', 'uses only those clauses', 'checks its own evidence'];
  const clauses = ['USES', 'LOT', 'SETBACKS', 'HEIGHT', 'STOREYS', 'FSR', 'SIZE', 'OPEN SPACE', 'PARKING', 'TREES'];
  return (
    <Svg vb="0 0 1160 540">
      {/* question */}
      <g opacity={win(t, 0, 0.12)}>
        <Box x={30} y={60} w={230} h={96} stroke={W5} />
        <Label x={46} y={92} size={13}>
          QUESTION
        </Label>
        <Label x={46} y={122} size={15} fill={W}>
          What is the max
        </Label>
        <Label x={46} y={142} size={15} fill={W}>
          building height?
        </Label>
      </g>
      {stages.map((s, i) => {
        const x = 320 + i * 270;
        const on = win(t, 0.12 + i * 0.16, 0.24 + i * 0.16);
        return (
          <g key={s} opacity={0.2 + 0.8 * on}>
            <line x1={x - 58} y1={108} x2={x - 6} y2={108} stroke={Y} strokeWidth={2} markerEnd="url(#arY)" opacity={on} />
            <Box x={x} y={60} w={210} h={96} stroke={on > 0.5 ? C : W5} fill="rgba(112,215,206,0.08)" />
            <Label x={x + 105} y={104} anchor="middle" size={18} fill={on > 0.5 ? C : W5} weight={600}>
              {s}
            </Label>
            <Label x={x + 105} y={134} anchor="middle" size={13}>
              {sub[i]}
            </Label>
          </g>
        );
      })}
      {/* clause shelf */}
      <Label x={320} y={200} size={13}>
        BYLAW · 10 ADDRESSABLE CLAUSES
      </Label>
      {clauses.map((c, i) => {
        const x = 320 + (i % 5) * 112;
        const y = 244 + Math.floor(i / 5) * 62;
        const hit = i === 3 && t > 0.3;
        return (
          <g key={c} opacity={win(t, 0.05 + i * 0.02, 0.2 + i * 0.02)}>
            <Box x={x} y={y} w={100} h={48} stroke={hit ? Y : W2} fill={hit ? 'rgba(242,207,85,0.18)' : FILL} />
            <Label x={x + 10} y={y + 20} size={11}>
              C{String(i + 1).padStart(2, '0')}
            </Label>
            <Label x={x + 10} y={y + 38} size={12} fill={hit ? Y : W5}>
              {c}
            </Label>
          </g>
        );
      })}
      {/* answer */}
      <g opacity={win(t, 0.7, 0.9)}>
        <Box x={900} y={244} w={240} h={150} stroke={C} fill="rgba(112,215,206,0.10)" />
        <Label x={916} y={274} size={13} fill={C}>
          ANSWER · GROUNDED ✓
        </Label>
        <Label x={916} y={306} size={16} fill={W}>
          11.5 m and
        </Label>
        <Label x={916} y={328} size={16} fill={W}>
          three storeys
        </Label>
        <Label x={916} y={356} size={13}>
          quoted from clause C04
        </Label>
        <Label x={916} y={378} size={13}>
          verified · nothing missed
        </Label>
        {/* evidence link: answer → clause C04, routed above the shelf */}
        <polyline points="1020,244 1020,212 706,212 706,240" fill="none" stroke={Y} strokeWidth={1.6} strokeDasharray="5 6" markerEnd="url(#arY)" />
      </g>
      <Label x={30} y={500} size={14}>
        THREE SEPARATE AI CALLS. THE ANSWER CAN ONLY USE THE CLAUSES THAT WERE FOUND.
      </Label>
    </Svg>
  );
}

// ── 10 · Unsupported question stops ─────────────────────────────────────────
function NotCovered() {
  const t = useT(3000, 400);
  return (
    <Svg vb="0 0 560 860">
      <g opacity={win(t, 0, 0.12)}>
        <Box x={40} y={30} w={480} h={110} />
        <Label x={60} y={60} size={17}>
          QUESTION
        </Label>
        <Label x={60} y={94} size={22} fill={W}>
          How many storeys may a
        </Label>
        <Label x={60} y={124} size={22} fill={W}>
          laneway house have?
        </Label>
      </g>
      <line x1={280} y1={140} x2={280} y2={190} stroke={Y} strokeWidth={2} markerEnd="url(#arY)" opacity={win(t, 0.12, 0.2)} />
      <g opacity={win(t, 0.15, 0.3)}>
        <Box x={60} y={192} w={440} h={92} stroke={C} fill="rgba(112,215,206,0.08)" />
        <Label x={280} y={220} anchor="middle" size={18} fill={C} weight={600}>
          RETRIEVE
        </Label>
        <Label x={280} y={246} anchor="middle" size={17}>
          laneway house: allowed,
        </Label>
        <Label x={280} y={270} anchor="middle" size={17}>
          but no storey limit stated
        </Label>
      </g>
      {/* severed path */}
      <g opacity={win(t, 0.35, 0.5)}>
        <line x1={280} y1={284} x2={280} y2={340} stroke={O} strokeWidth={2} strokeDasharray="5 6" />
        <line x1={258} y1={300} x2={302} y2={340} stroke={O} strokeWidth={4} />
        <line x1={302} y1={300} x2={258} y2={340} stroke={O} strokeWidth={4} />
      </g>
      {['ANSWER', 'VERIFY'].map((s, i) => (
        <g key={s} opacity={0.5 * win(t, 0.4, 0.55)}>
          <Box x={110} y={360 + i * 110} w={340} h={84} stroke={W2} fill="none" dash="6 6" />
          <Label x={280} y={408 + i * 110} anchor="middle" size={20} fill={W5}>
            {s}: not reached
          </Label>
        </g>
      ))}
      {/* stamp */}
      <g opacity={win(t, 0.62, 0.8)} transform={`translate(280,${700}) rotate(-5) scale(${0.9 + 0.1 * win(t, 0.62, 0.8)})`}>
        <rect x={-250} y={-70} width={500} height={140} fill="rgba(232,146,74,0.12)" stroke={O} strokeWidth={3} />
        <Label x={0} y={-10} anchor="middle" size={42} fill={O} weight={700}>
          NOT COVERED
        </Label>
        <Label x={0} y={30} anchor="middle" size={18} fill={W}>
          “not covered by the
        </Label>
        <Label x={0} y={54} anchor="middle" size={18} fill={W}>
          provided source”
        </Label>
      </g>
    </Svg>
  );
}

// ── 11 · Deterministic site check ───────────────────────────────────────────
function SiteCheck() {
  const t = useT(3600, 400);
  const k = 9.5;
  const Wl = 10 * k;
  const D = 37 * k;
  const ss = 1.2 * k;
  const fs = 4.9 * k;
  const rs = 10.7 * k;
  const floors = t > 0.62 ? 2 : 1;
  const grow = win(t, 0.25, 0.5);
  const h = (floors === 2 ? 2 : grow) * 38;
  const mass = isoBoxFaces(Wl - 2 * ss, D - fs - rs, Math.max(2, h));
  const o = iso(ss, fs);
  return (
    <Svg vb="0 0 560 860">
      <g transform="translate(340,150)">
        <polygon points={pts([iso(0, 0), iso(Wl, 0), iso(Wl, D), iso(0, D)])} fill={FILL} stroke={W} strokeWidth={1.5} />
        <polygon
          points={pts([iso(ss, fs), iso(Wl - ss, fs), iso(Wl - ss, D - rs), iso(ss, D - rs)])}
          fill="none"
          stroke={C}
          strokeWidth={1.4}
          strokeDasharray="6 5"
          opacity={win(t, 0.05, 0.25)}
        />
        <g transform={`translate(${o.x},${o.y})`} opacity={win(t, 0.2, 0.3)}>
          <polygon points={mass.left} fill="rgba(112,215,206,0.18)" stroke={C} strokeWidth={1.4} />
          <polygon points={mass.right} fill="rgba(112,215,206,0.30)" stroke={C} strokeWidth={1.4} />
          <polygon points={mass.top} fill={floors === 2 ? 'rgba(242,207,85,0.35)' : 'rgba(112,215,206,0.45)'} stroke={floors === 2 ? Y : C} strokeWidth={1.6} />
        </g>
        <Label x={-310} y={-90} size={13}>
          LOT 10 × 37 M · SETBACKS 4.9 / 1.2 / 10.7
        </Label>
      </g>
      <g transform="translate(40,560)">
        <Label x={0} y={0} size={15}>
          (10 − 2×1.2) × (37 − 4.9 − 10.7)
        </Label>
        <Label x={0} y={34} size={15}>
          = 7.6 × 21.4
        </Label>
        <Label x={0} y={82} size={34} fill={C} weight={700}>
          {(162.6 * win(t, 0.1, 0.4)).toFixed(1)} m²
        </Label>
        <Label x={0} y={128} size={16} fill={floors === 2 ? Y : W5}>
          FSR {floors === 2 ? '1.00 · rental condition' : '0.70 · base'}
        </Label>
        <Label x={0} y={160} size={22} fill={W} weight={600}>
          → {floors === 2 ? 'two floors' : 'one floor'}
        </Label>
        <Label x={0} y={210} size={13}>
          COMPUTED IN CODE. THE AI ONLY EXPLAINS IT.
        </Label>
      </g>
    </Svg>
  );
}

// ── 12 · Bylaw → 8 constraints ──────────────────────────────────────────────
function Constraints() {
  const t = useT(3200, 300);
  const rows = [
    ['front setback', '4.9 m', 3],
    ['side setbacks', '1.2 m', 3],
    ['rear setback', '10.7 m', 3],
    ['max height', '11.5 m', 3],
    ['max FSR', '0.70 / 1.00', 3],
    ['lot width', '10.0 m', 0],
    ['lot depth', '37.0 m', 0],
    ['floor height', 'input', 0],
  ] as const;
  return (
    <Svg vb="0 0 560 860">
      <Label x={30} y={50} size={13}>
        AI EXTRACTS · EACH VALUE KEEPS ITS SOURCE + CONFIDENCE
      </Label>
      {rows.map(([name, val, conf], i) => {
        const on = win(t, i * 0.09, i * 0.09 + 0.12);
        const active = on > 0 && on < 1;
        return (
          <g key={name} opacity={on} transform={`translate(${30 + (1 - on) * 20},${80 + i * 82})`}>
            <Box x={0} y={0} w={500} h={66} stroke={active ? Y : W2} fill={active ? 'rgba(242,207,85,0.12)' : FILL} />
            <Label x={20} y={40} size={18} fill={W}>
              {name}
            </Label>
            <Label x={300} y={40} size={18} fill={conf ? C : W5} weight={600}>
              {val}
            </Label>
            {conf > 0 ? (
              [0, 1, 2].map((b) => <rect key={b} x={448 + b * 12} y={42 - (b + 1) * 8} width={8} height={(b + 1) * 8} fill={Y} />)
            ) : (
              <Label x={484} y={40} size={11} anchor="end">
                INPUT
              </Label>
            )}
          </g>
        );
      })}
      <Label x={30} y={760} size={14} fill={W5}>
        Sourced from the Vancouver R1-1 preset.
      </Label>
      <Label x={30} y={790} size={14} fill={W5}>
        A second AI call reviews every value.
      </Label>
    </Svg>
  );
}

// ── 13 · Envelope with the rental storey ────────────────────────────────────
function Envelope() {
  const t = useT(4000, 500);
  const K = 10;
  const LW = 10 * K;
  const LD = 37 * K;
  const IF = 4.9 * K;
  const IS = 1.2 * K;
  const IR = 10.7 * K;
  const BW = LW - 2 * IS;
  const BD = LD - IF - IR;
  const FH = 3.83 * K;
  const planes = win(t, 0.05, 0.3);
  const ext = win(t, 0.3, 0.6);
  const third = win(t, 0.72, 0.92);
  const mass = isoBoxFaces(BW, BD, Math.max(2, FH * 2 * ext));
  const top3 = isoBoxFaces(BW, BD, FH * 2 + FH * third);
  const o = iso(IS, IF);
  const plane = (a: { x: number; y: number }, b: { x: number; y: number }, label: string) => (
    <g>
      <polygon points={`${a.x},${a.y} ${b.x},${b.y} ${b.x},${b.y - FH * 3.2 * planes} ${a.x},${a.y - FH * 3.2 * planes}`} fill="rgba(112,215,206,0.07)" stroke={C} strokeWidth={1.1} strokeDasharray="8 6" />
      <Label x={a.x - 8} y={a.y - FH * 3.2 * planes + 4} size={21} fill={C} anchor="end">
        {label}
      </Label>
    </g>
  );
  return (
    <Svg vb="0 0 560 860">
      <g transform="translate(380,250)">
        <polygon points={pts([iso(0, 0), iso(LW, 0), iso(LW, LD), iso(0, LD)])} fill={FILL} stroke={W} strokeWidth={1.5} />
        {plane(iso(0, IF), iso(LW, IF), 'front 4.9 m')}
        {plane(iso(0, LD - IR), iso(LW, LD - IR), 'rear 10.7 m')}
        <g transform={`translate(${o.x},${o.y})`}>
          {third > 0 && (
            <g>
              <polygon points={top3.left} fill="rgba(242,207,85,0.16)" stroke={Y} strokeWidth={1.4} />
              <polygon points={top3.right} fill="rgba(242,207,85,0.24)" stroke={Y} strokeWidth={1.4} />
              <polygon points={top3.top} fill="rgba(242,207,85,0.38)" stroke={Y} strokeWidth={1.6} />
            </g>
          )}
          <polygon points={mass.left} fill="rgba(255,255,255,0.14)" stroke={W} strokeWidth={1.4} />
          <polygon points={mass.right} fill="rgba(255,255,255,0.26)" stroke={W} strokeWidth={1.4} />
          {third === 0 && <polygon points={mass.top} fill="rgba(112,215,206,0.25)" stroke={W} strokeWidth={1.4} />}
        </g>
      </g>
      <g transform="translate(40,640)">
        <Label x={0} y={0} size={21}>
          FLOOR-SPACE RATIO
        </Label>
        <Label x={0} y={44} size={36} fill={third > 0.5 ? Y : W} weight={700}>
          {third > 0.5 ? '1.00' : '0.70'}
        </Label>
        <Label x={110} y={42} size={20} fill={third > 0.5 ? Y : W5}>
          {third > 0.5 ? 'rental → +1 storey' : 'base · two storeys'}
        </Label>
        <Label x={0} y={96} size={19}>
          SETBACKS, FOOTPRINT AND AREA
        </Label>
        <Label x={0} y={122} size={19}>
          ARE COMPUTED BY CODE
        </Label>
      </g>
    </Svg>
  );
}

// ── 14 · AI-classified urban block ──────────────────────────────────────────
function Block() {
  const t = useT(3000, 500);
  const uses = [
    ['res', 'res', 'com'],
    ['res', 'park', 'com'],
    ['res', 'res', 'adm'],
  ] as const;
  const col: Record<string, string> = { res: W, com: C, adm: 'var(--proposal)', park: 'var(--lime)' };
  const ht: Record<string, number> = { res: 44, com: 70, adm: 92, park: 4 };
  const cell = 66;
  return (
    <Svg vb="0 0 430 560">
      <g transform="translate(215,90)">
        {uses.flatMap((row, j) =>
          row.map((u, i) => {
            const g = win(t, (i + j) * 0.08, (i + j) * 0.08 + 0.4);
            const f = isoBoxFaces(cell - 14, cell - 14, Math.max(2, ht[u]! * g));
            const o = iso(i * cell, j * cell);
            const c = col[u]!;
            return (
              <g key={`${i}${j}`} transform={`translate(${o.x},${o.y})`} opacity={0.2 + 0.8 * g}>
                <polygon points={f.left} fill="rgba(255,255,255,0.08)" stroke={c} strokeWidth={1.2} />
                <polygon points={f.right} fill="rgba(255,255,255,0.16)" stroke={c} strokeWidth={1.2} />
                <polygon points={f.top} fill="rgba(255,255,255,0.22)" stroke={c} strokeWidth={1.4} />
              </g>
            );
          }),
        )}
      </g>
      {[
        ['residential', W],
        ['commercial', C],
        ['administrative', 'var(--proposal)'],
        ['park', 'var(--lime)'],
      ].map(([n, c], i) => (
        <g key={n} transform={`translate(30,${420 + i * 30})`}>
          <rect width={14} height={14} fill="none" stroke={c} strokeWidth={2} />
          <Label x={24} y={12} size={14} fill={W}>
            {n}
          </Label>
        </g>
      ))}
    </Svg>
  );
}

// ── 15 · View-corridor section ──────────────────────────────────────────────
function Corridor() {
  const t = useT(4600, 500);
  const gx0 = 90;
  const gx1 = 1080;
  const ground = 700;
  const c0 = 650;
  const c1 = 170;
  const s0 = 640;
  const s1 = 980;
  const ceilAt = (x: number) => c0 + ((x - gx0) / (gx1 - gx0)) * (c1 - c0);
  const draw = win(t, 0, 0.18);
  const flat = win(t, 0.2, 0.42);
  const trim = win(t, 0.5, 0.85);
  const flatY = ceilAt(s0);
  const strips = 10;
  const sw = (s1 - s0) / strips;
  return (
    <Svg vb="0 0 1160 860">
      <line x1={40} y1={ground} x2={1120} y2={ground} stroke={W} strokeWidth={2} />
      <circle cx={gx0} cy={ground - 14} r={12} fill="none" stroke={Y} strokeWidth={2} />
      <circle cx={gx0} cy={ground - 14} r={4} fill={Y} />
      <Label x={gx0 + 20} y={ground - 8} size={21} fill={Y}>
        PROTECTED VIEWPOINT
      </Label>
      {/* sloped ceiling */}
      <line x1={gx0} y1={c0} x2={gx0 + (gx1 - gx0) * draw} y2={c0 + (c1 - c0) * draw} stroke={Y} strokeWidth={2.6} />
      <g opacity={win(t, 0.12, 0.2)} transform={`rotate(-25.9 ${gx0 + 90} ${ceilAt(gx0 + 90) - 16})`}>
        <Label x={gx0 + 90} y={ceilAt(gx0 + 90) - 16} size={22} fill={Y}>
          the view ceiling rises with distance
        </Label>
      </g>
      {/* flat cap line */}
      <g opacity={flat > 0 ? 1 - 0.6 * trim : 0}>
        <line x1={s0 - 20} y1={flatY} x2={s1 + 30} y2={flatY} stroke={W5} strokeWidth={2} strokeDasharray="12 8" />
        <Label x={s1 + 40} y={flatY + 5} size={21} fill={W5}>
          flat cap
        </Label>
      </g>
      {/* building */}
      <rect x={s0} y={ground - (ground - flatY) * flat} width={s1 - s0} height={(ground - flatY) * flat} fill="rgba(255,255,255,0.10)" stroke={W} strokeWidth={1.6} opacity={1 - trim} />
      {Array.from({ length: strips }, (_, i) => {
        const x = s0 + i * sw;
        const top = flatY + (ceilAt(x + sw) - flatY) * trim;
        return trim > 0 ? <rect key={i} x={x} y={top} width={sw} height={ground - top} fill="rgba(112,215,206,0.16)" stroke={C} strokeWidth={1.3} /> : null;
      })}
      {Array.from({ length: 17 }, (_, i) => {
        const y = ground - ((i + 1) * (ground - ceilAt(s1))) / 18;
        const xEnd = Math.min(s1, Math.max(s0, gx0 + ((y - c0) / (c1 - c0)) * (gx1 - gx0)));
        return trim > 0.3 ? <line key={i} x1={s0} y1={y} x2={xEnd} y2={y} stroke={C} strokeWidth={0.8} opacity={0.6} /> : null;
      })}
      {/* live counters */}
      <g transform="translate(90,90)">
        <Label x={0} y={0} size={21}>
          FLOORS
        </Label>
        <Label x={0} y={56} size={56} fill={trim > 0 ? C : W} weight={700}>
          {String(trim > 0.5 ? 18 : 10)}
        </Label>
        <Label x={190} y={0} size={21}>
          FLOOR AREA
        </Label>
        <Label x={190} y={56} size={56} fill={trim > 0 ? C : W} weight={700}>
          {trim > 0.5 ? '25,608 m²' : '18,360 m²'}
        </Label>
      </g>
      <g opacity={win(t, 0.86, 1)} transform="translate(90,230)">
        <Label x={0} y={0} size={44} fill={Y} weight={700}>
          +39.5% recovered
        </Label>
      </g>
      <Label x={40} y={772} size={21}>
        CORRIDOR SHAPE: CITY OF VANCOUVER OPEN DATA.
      </Label>
      <Label x={40} y={806} size={21} fill={O}>
        BASE HEIGHT AND SLOPE ARE PLACEHOLDERS.
      </Label>
    </Svg>
  );
}

// ── 16 · Rotation study ─────────────────────────────────────────────────────
function Rotation() {
  const t = useT(4200, 500);
  const deg = Math.round(90 * t);
  const step = Math.min(6, Math.floor(t * 7));
  return (
    <Svg vb="0 0 560 860">
      <g transform="translate(280,250)">
        <circle r={150} fill="none" stroke={W2} strokeDasharray="4 8" />
        {Array.from({ length: 7 }, (_, i) => {
          const a = ((i * 15 - 90) * Math.PI) / 180;
          return <circle key={i} cx={Math.cos(a) * 150} cy={Math.sin(a) * 150} r={5} fill={i <= step ? Y : W2} />;
        })}
        <rect x={-110} y={-70} width={220} height={140} fill="rgba(112,215,206,0.14)" stroke={C} strokeWidth={2} transform={`rotate(${deg})`} />
        <Label x={0} y={8} anchor="middle" size={26} fill={W} weight={700}>
          {deg}°
        </Label>
      </g>
      <g transform="translate(40,480)">
        <Label x={0} y={0} size={13}>
          TOTAL FLOOR AREA
        </Label>
        <line x1={0} y1={36} x2={480} y2={36} stroke={W2} strokeWidth={6} />
        <line x1={0} y1={36} x2={480 * t} y2={36} stroke={C} strokeWidth={6} />
        <Label x={480} y={70} anchor="end" size={16} fill={C}>
          changes by only 0.02%
        </Label>
        <Label x={0} y={130} size={13}>
          FLOOR COUNT
        </Label>
        <Label x={0} y={186} size={48} fill={W} weight={700}>
          {t > 0.55 ? '17' : '18'}
        </Label>
        <Label x={90} y={186} size={16} fill={W5}>
          floors, arranged differently
        </Label>
        <Label x={0} y={260} size={14} fill={W5}>
          So the angle can be chosen for program,
        </Label>
        <Label x={0} y={286} size={14} fill={W5}>
          silhouette or daylight instead.
        </Label>
      </g>
    </Svg>
  );
}

// ── 17 · One round of the agent loop over deterministic evaluators ─────────
const L = 'var(--lilac)';
const EMA_METRICS = [
  { n: 'SOLAR', v: 0.72 },
  { n: 'CARBON', v: 0.55 },
  { n: 'WIND', v: 0.64 },
  { n: 'FLOOR AREA', v: 0.86 },
];
const EMA_LOOP = 'M190 670 H 34 V 120 H 182';

function Agents() {
  const t = useT(3600, 400);
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const colX = (i: number) => 140 + i * 140;
  return (
    <Svg vb="0 0 700 860">
      <Label x={60} y={44} size={16} fill={W5}>
        ONE ROUND OF THE LOOP
      </Label>
      {/* feedback loop back to the generator */}
      <path d={EMA_LOOP} fill="none" stroke={Y} strokeWidth={2} strokeDasharray="8 7" markerEnd="url(#arY)" opacity={win(t, 0.8, 1)} className={t >= 1 ? 'dg-flow' : undefined} />
      <text x={22} y={400} fill={Y} fontSize={15} className="dg-mono" transform="rotate(-90 22 400)" textAnchor="middle" opacity={win(t, 0.8, 1)}>
        NEXT ROUND
      </text>
      {!reduced && t >= 1 && (
        <circle r={7} fill={Y}>
          <animateMotion dur="4.5s" repeatCount="indefinite" path="M350 170 V 210 M350 420 V 620 M190 670 H 34 V 120 H 182" />
        </circle>
      )}

      {/* generator */}
      <g opacity={win(t, 0, 0.15)}>
        <rect x={190} y={70} width={320} height={100} rx={6} fill="rgba(13,40,96,0.95)" stroke={L} strokeWidth={2} strokeDasharray="7 5" />
        <path d="M222 140 l 24 -12 l 24 12 l -24 12 z" fill="rgba(255,255,255,0.35)" stroke={W} />
        <path d="M222 140 v -34 l 24 -12 v 34 z" fill="rgba(255,255,255,0.18)" stroke={W} />
        <path d="M246 128 v -34 l 24 12 v 34 z" fill="rgba(255,255,255,0.08)" stroke={W} />
        <Label x={296} y={114} size={22} fill={L} weight={700}>
          GENERATOR
        </Label>
        <Label x={296} y={144} size={17} fill={W5}>
          proposes a massing
        </Label>
      </g>
      <line x1={350} y1={170} x2={350} y2={206} stroke={W} strokeWidth={2} markerEnd="url(#arW)" opacity={win(t, 0.1, 0.2)} />

      {/* deterministic evaluators: code calculates the scores */}
      <g opacity={win(t, 0.15, 0.3)}>
        <rect x={64} y={210} width={612} height={210} rx={6} fill="rgba(112,215,206,0.08)" stroke={C} strokeWidth={2} />
        <Label x={84} y={242} size={18} fill={C} weight={700}>
          DETERMINISTIC EVALUATORS · CODE
        </Label>
        {EMA_METRICS.map((m, i) => {
          const x = colX(i);
          const h = 110 * m.v * win(t, 0.25 + i * 0.05, 0.5 + i * 0.05);
          return (
            <g key={m.n}>
              <rect x={x - 22} y={268} width={44} height={110} fill="rgba(255,255,255,0.05)" stroke={W2} />
              <rect x={x - 22} y={378 - h} width={44} height={h} fill={C} opacity={0.75} />
              <Label x={x} y={404} anchor="middle" size={m.n.length > 6 ? 13 : 15} fill={W}>
                {m.n}
              </Label>
            </g>
          );
        })}
      </g>

      {/* AI critics read the scores */}
      {EMA_METRICS.map((m, i) => {
        const x = colX(i);
        const on = win(t, 0.4 + i * 0.06, 0.55 + i * 0.06);
        return (
          <g key={m.n} opacity={on}>
            <line x1={x} y1={420} x2={x} y2={466} stroke={W5} strokeWidth={1.6} markerEnd="url(#arW)" />
            <rect x={x - 62} y={470} width={124} height={74} rx={37} fill="rgba(13,40,96,0.95)" stroke={L} strokeWidth={2} strokeDasharray="6 5" />
            <Label x={x} y={503} anchor="middle" size={m.n.length > 6 ? 13 : 16} fill={L} weight={700}>
              {m.n}
            </Label>
            <Label x={x} y={526} anchor="middle" size={14} fill={W5}>
              critic
            </Label>
            <path d={`M${x} 544 C ${x} 590, 350 580, 350 616`} fill="none" stroke={W5} strokeWidth={1.4} markerEnd={i === 1 ? 'url(#arW)' : undefined} />
          </g>
        );
      })}

      {/* orchestrator */}
      <g opacity={win(t, 0.65, 0.8)}>
        <rect x={190} y={620} width={320} height={100} rx={6} fill="rgba(242,207,85,0.1)" stroke={Y} strokeWidth={2.4} />
        <Label x={350} y={662} anchor="middle" size={22} fill={Y} weight={700}>
          ORCHESTRATOR
        </Label>
        <Label x={350} y={692} anchor="middle" size={17} fill={W5}>
          picks next direction
        </Label>
      </g>

      {/* legend */}
      <g opacity={win(t, 0.85, 1)}>
        <rect x={64} y={760} width={22} height={14} rx={3} fill="none" stroke={L} strokeDasharray="4 3" strokeWidth={1.6} />
        <Label x={94} y={773} size={14}>
          AGENT (LANGUAGE MODEL)
        </Label>
        <rect x={360} y={760} width={22} height={14} fill="rgba(112,215,206,0.3)" stroke={C} strokeWidth={1.6} />
        <Label x={390} y={773} size={14}>
          DETERMINISTIC CODE
        </Label>
      </g>
      <Label x={350} y={830} anchor="middle" size={20} fill={W}>
        AGENTS READ THE SCORES. CODE CALCULATES THEM.
      </Label>
    </Svg>
  );
}

// ── 18 · Best score found per run, against the target ───────────────────────
const EMA_RUNS = {
  nsga: [
    { v0: 0.74, vmax: 0.975, tau: 55 },
    { v0: 0.76, vmax: 0.985, tau: 70 },
    { v0: 0.73, vmax: 0.968, tau: 48 },
    { v0: 0.75, vmax: 0.98, tau: 95 },
    { v0: 0.74, vmax: 0.935, tau: 60 },
  ],
  random: [
    { v0: 0.75, vmax: 0.92, tau: 35 },
    { v0: 0.73, vmax: 0.905, tau: 45 },
    { v0: 0.76, vmax: 0.962, tau: 28 },
    { v0: 0.74, vmax: 0.915, tau: 50 },
    { v0: 0.72, vmax: 0.895, tau: 40 },
  ],
};

function Seeds() {
  const t = useT(4200, 500);
  const left = 84;
  const right = 530;
  const top = 160;
  const bottom = 560;
  const X = (e: number) => left + ((right - left) * e) / 200;
  const Yv = (v: number) => bottom - ((bottom - top) * (v - 0.7)) / 0.3;
  const target = 0.95;
  const value = (r: { v0: number; vmax: number; tau: number }, e: number) => r.v0 + (r.vmax - r.v0) * (1 - Math.exp(-e / r.tau));
  const stairs = (r: { v0: number; vmax: number; tau: number }) => {
    let d = `M${X(0)} ${Yv(r.v0).toFixed(1)}`;
    for (let e = 10; e <= 200; e += 10) d += ` H ${X(e).toFixed(1)} V ${Yv(value(r, e)).toFixed(1)}`;
    return d;
  };
  const hit = (r: { v0: number; vmax: number; tau: number }) => {
    for (let e = 10; e <= 200; e += 10) if (value(r, e) >= target) return e;
    return null;
  };
  const series = (runs: typeof EMA_RUNS.nsga, colour: string, base: number) =>
    runs.map((r, i) => {
      const p = win(t, base + i * 0.04, base + 0.55 + i * 0.04);
      const e = hit(r);
      return (
        <g key={`${colour}${i}`}>
          <path d={stairs(r)} fill="none" stroke={colour} strokeWidth={2.4} opacity={0.85} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
          {e !== null && <circle cx={X(e)} cy={Yv(target)} r={7} fill={colour} stroke="rgb(13,40,96)" strokeWidth={2} opacity={win(t, base + 0.5 + i * 0.04, base + 0.6 + i * 0.04)} />}
        </g>
      );
    });
  const tally = (n: number, colour: string, y: number, name: string) => (
    <g>
      <Label x={left} y={y + 7} size={20} fill={colour} weight={700}>
        {name}
      </Label>
      {[0, 1, 2, 3, 4].map((k) => (
        <circle key={k} cx={left + 196 + k * 34} cy={y} r={11} fill={k < n ? colour : 'none'} stroke={colour} strokeWidth={2} opacity={win(t, 0.75 + k * 0.03, 0.85 + k * 0.03)} />
      ))}
      <Label x={right} y={y + 7} anchor="end" size={22} fill={colour} weight={700}>
        {`${n}/5`}
      </Label>
    </g>
  );
  return (
    <Svg vb="0 0 560 860">
      <Label x={left - 60} y={52} size={18}>
        200 EVALUATIONS · 1,080 DESIGNS
      </Label>
      <Label x={left - 60} y={80} size={14} fill={W5}>
        BEST SCORE FOUND PER RUN · 5 RUNS EACH
      </Label>
      {/* axes and grid */}
      <rect x={left} y={top} width={right - left} height={bottom - top} fill={FILL} stroke={W2} />
      {[0.7, 0.8, 0.9, 1].map((v) => (
        <g key={v}>
          <line x1={left} y1={Yv(v)} x2={right} y2={Yv(v)} stroke={W2} strokeWidth={0.8} />
          <Label x={left - 10} y={Yv(v) + 5} anchor="end" size={13}>
            {`${Math.round(v * 100)}%`}
          </Label>
        </g>
      ))}
      {[0, 50, 100, 150, 200].map((e) => (
        <Label key={e} x={X(e)} y={bottom + 24} anchor="middle" size={13}>
          {String(e)}
        </Label>
      ))}
      <Label x={right} y={bottom + 48} anchor="end" size={13}>
        EVALUATIONS →
      </Label>
      {/* target band */}
      <rect x={left} y={top} width={right - left} height={Yv(target) - top} fill="rgba(242,207,85,0.07)" />
      <line x1={left} y1={Yv(target)} x2={right} y2={Yv(target)} stroke={Y} strokeWidth={2} strokeDasharray="10 7" />
      <Label x={left + 8} y={top + 24} size={15} fill={Y}>
        TARGET: 95% OF THE BEST
      </Label>
      {series(EMA_RUNS.random, W5, 0.05)}
      {series(EMA_RUNS.nsga, C, 0.15)}
      {/* tally */}
      <line x1={left} y1={620} x2={right} y2={620} stroke={W2} />
      {tally(4, C, 660, 'NSGA-II')}
      {tally(1, W, 708, 'Random')}
      <g opacity={win(t, 0.85, 1)}>
        <Label x={left - 60} y={790} size={24} fill={R} weight={700}>
          Not faster,
        </Label>
        <Label x={left - 60} y={824} size={24} fill={C} weight={700}>
          but more reliable
        </Label>
        <Label x={right} y={850} anchor="end" size={12} fill={W5}>
          CURVES ILLUSTRATIVE · HIT COUNTS MEASURED
        </Label>
      </g>
    </Svg>
  );
}

// ── 19 · Pareto line ────────────────────────────────────────────────────────
function Pareto() {
  const t = useT(3000, 600);
  return (
    <Svg vb="0 0 560 420">
      <line x1={70} y1={360} x2={520} y2={360} stroke={W5} markerEnd="url(#arW)" />
      <line x1={70} y1={360} x2={70} y2={40} stroke={W5} markerEnd="url(#arW)" />
      <Label x={520} y={392} anchor="end" size={13}>
        BETTER WIND COMFORT →
      </Label>
      <Label x={60} y={32} size={13}>
        ↑ MORE FLOOR AREA
      </Label>
      <line x1={110} y1={80} x2={110 + 360 * t} y2={80 + 240 * t} stroke={C} strokeWidth={1.4} strokeDasharray="4 6" />
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={i} cx={110 + i * 40} cy={80 + i * 26.7} r={8} fill="rgba(13,40,96,1)" stroke={C} strokeWidth={2.4} opacity={win(t, i * 0.08, i * 0.08 + 0.15)} />
      ))}
      <Label x={300} y={78} size={15} fill={W}>
        10 best trade-offs
      </Label>
      <Label x={300} y={102} size={15} fill={C}>
        r = −1.000
      </Label>
    </Svg>
  );
}

// ── 20 · The chain ──────────────────────────────────────────────────────────
function Chain() {
  const t = useT(3600, 400);
  const stages = [
    { n: 'REGULATION', p: 'Zoning Assistant' },
    { n: 'EVIDENCE', p: 'Zoning Assistant' },
    { n: 'GEOMETRY', p: 'Massing Generator' },
    { n: 'PERFORMANCE', p: 'View Corridor' },
    { n: 'CRITIQUE', p: 'Massing Agents' },
    { n: 'DECISION', p: 'the designer' },
  ];
  const x0 = 110;
  const step = 290;
  return (
    <Svg vb="0 0 1780 560">
      {stages.map((s, i) => {
        const x = x0 + i * step;
        const on = win(t, i * 0.13, i * 0.13 + 0.15);
        const human = i === 5;
        const c = human ? 'var(--coral)' : Y;
        return (
          <g key={s.n} opacity={0.15 + 0.85 * on}>
            {i < 5 && (
              <line x1={x + 70} y1={200} x2={x + 70 + (step - 140) * win(t, i * 0.13 + 0.1, i * 0.13 + 0.2)} y2={200} stroke={Y} strokeWidth={3} markerEnd="url(#arY)" />
            )}
            <circle cx={x} cy={200} r={58} fill="rgba(13,40,96,0.95)" stroke={c} strokeWidth={3} />
            <Label x={x} y={207} anchor="middle" size={15} fill={c} weight={700}>
              {String(i + 1).padStart(2, '0')}
            </Label>
            <Label x={x} y={120} anchor="middle" size={20} fill={c} weight={700}>
              {s.n}
            </Label>
            <line x1={x} y1={262} x2={x} y2={330} stroke={W2} strokeDasharray="4 6" />
            <rect x={x - 118} y={334} width={236} height={64} fill={FILL} stroke={W5} />
            <Label x={x} y={373} anchor="middle" size={16} fill={W}>
              {s.p}
            </Label>
          </g>
        );
      })}
      <Label x={x0 - 58} y={500} size={15} fill={W5}>
        EACH PROJECT ADDS ONE LINK. THE DESIGNER MAKES THE FINAL DECISION.
      </Label>
    </Svg>
  );
}

// ── eCAADe figure 1, redrawn as vectors: four transparency levels ─────────────
function Spheres() {
  const t = useT(2400, 300);
  const levels = [10, 40, 60, 90];
  return (
    <Svg vb="0 0 1000 320">
      <defs>
        <radialGradient id="sph" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#e8f6ff" />
          <stop offset="45%" stopColor="#5fb4f5" />
          <stop offset="100%" stopColor="#1f5fc4" />
        </radialGradient>
        <pattern id="checker" width={24} height={24} patternUnits="userSpaceOnUse">
          <rect width={24} height={24} fill="rgba(255,255,255,0.10)" />
          <rect width={12} height={12} fill="rgba(255,255,255,0.22)" />
          <rect x={12} y={12} width={12} height={12} fill="rgba(255,255,255,0.22)" />
        </pattern>
      </defs>
      <rect x={20} y={20} width={960} height={230} fill="url(#checker)" />
      {levels.map((lv, i) => {
        const cx = 140 + i * 240;
        const on = win(t, i * 0.18, i * 0.18 + 0.35);
        return (
          <g key={lv} opacity={on}>
            <circle cx={cx} cy={135} r={88 * (0.85 + 0.15 * on)} fill="url(#sph)" fillOpacity={1 - lv / 100} stroke={W5} strokeWidth={1.2} />
            <Label x={cx} y={300} anchor="middle" size={26} fill={W} weight={600}>
              {lv}%
            </Label>
          </g>
        );
      })}
    </Svg>
  );
}

// ── eCAADe figure 2, redrawn as vectors: twelve colour conditions ──────────────
function Colours() {
  const t = useT(2400, 300);
  const rows = [
    [['Red', '#9a0403'], ['Magenta', '#7101ec'], ['Yellow', '#576216'], ['Green', '#299609'], ['Blue', '#1d37fe'], ['Cyan', '#208567']],
    [['Dark red', '#30121a'], ['Dark magenta', '#3a1950'], ['Dark yellow', '#15150d'], ['Dark green', '#17230d'], ['Dark blue', '#0001bd'], ['Dark cyan', '#1b2b2a']],
  ];
  return (
    <Svg vb="0 0 1000 440">
      {rows.map((row, r) =>
        row.map(([name, hex], i) => {
          const cx = 90 + i * 164;
          const cy = 90 + r * 210;
          const on = win(t, (r * 6 + i) * 0.05, (r * 6 + i) * 0.05 + 0.3);
          return (
            <g key={name} opacity={on}>
              <circle cx={cx} cy={cy} r={62} fill={hex} stroke={W5} strokeWidth={1.2} />
              <Label x={cx} y={cy + 96} anchor="middle" size={19} fill={W}>
                {name}
              </Label>
            </g>
          );
        }),
      )}
    </Svg>
  );
}

// ── The path, drawn as one horizontal line toward the PhD ──────────────────────
function Journey() {
  const t = useT(2600, 300);
  const stops = [
    { a: 'Making things', b: 'Childhood' },
    { a: 'NODET', b: '2004 to 2011' },
    { a: 'Architecture', b: 'Tabriz, 2011 to 2016' },
    { a: 'Landscape', b: 'ITU, 2020 to 2024' },
    { a: 'Computation', b: 'SFU, since 2025' },
    { a: 'PhD', b: 'next' },
  ];
  const x0 = 150;
  const dx = 260;
  const y = 135;
  const end = x0 + dx * (stops.length - 1);
  const reach = x0 + (end - x0) * t;
  return (
    <Svg vb="0 0 1600 270">
      <line x1={x0} y1={y} x2={end} y2={y} stroke={W2} strokeWidth={3} />
      <line x1={x0} y1={y} x2={Math.min(reach, end - dx)} y2={y} stroke={W} strokeWidth={3} />
      <line x1={end - dx} y1={y} x2={Math.max(end - dx, reach)} y2={y} stroke={Y} strokeWidth={3} strokeDasharray="10 9" />
      {stops.map((s, i) => {
        const x = x0 + i * dx;
        const on = reach >= x - 1 || t >= 1 ? 1 : 0.2;
        const last = i === stops.length - 1;
        return (
          <g key={s.a} opacity={on}>
            <circle cx={x} cy={y} r={last ? 20 : 11} fill={last ? 'none' : W} stroke={last ? Y : W} strokeWidth={3} />
            {last && <circle cx={x} cy={y} r={8} fill={Y} />}
            <Label x={x} y={y - 44} anchor="middle" size={24} fill={last ? Y : W} weight={600}>
              {s.a}
            </Label>
            <Label x={x} y={y + 58} anchor="middle" size={18} fill={W5}>
              {s.b.toUpperCase()}
            </Label>
          </g>
        );
      })}
    </Svg>
  );
}

/** Width over height of every diagram's viewBox, so layouts can size them exactly. */
export const DIAGRAM_RATIO: Record<DiagramId, number> = {
  site: 760 / 600,
  depth: 700 / 820,
  pipeline: 1160 / 540,
  notcovered: 560 / 860,
  sitecheck: 560 / 860,
  constraints: 560 / 860,
  envelope: 560 / 860,
  block: 430 / 560,
  corridor: 1160 / 860,
  rotation: 560 / 860,
  agents: 700 / 860,
  seeds: 560 / 860,
  pareto: 560 / 420,
  chain: 1780 / 560,
  provenance: 1160 / 860,
  spheres: 1000 / 320,
  colours: 1000 / 440,
  journey: 1600 / 270,
  ...FRAMEWORK_RATIO,
  ...BRANCH_RATIO,
  ...WELCOME_RATIO,
  ...PROJECT_RATIO,
  ...COLOPHON_RATIO,
};

const MAP: Record<DiagramId, () => ReactElement> = {
  site: Site,
  depth: Depth,
  pipeline: Pipeline,
  notcovered: NotCovered,
  sitecheck: SiteCheck,
  constraints: Constraints,
  envelope: Envelope,
  block: Block,
  corridor: Corridor,
  rotation: Rotation,
  agents: Agents,
  seeds: Seeds,
  pareto: Pareto,
  chain: Chain,
  provenance: ProvenanceChain,
  spheres: Spheres,
  colours: Colours,
  journey: Journey,
  'atlas-open': AtlasOpen,
  'atlas-full': AtlasFull,
  capability: Capability,
  roles: Roles,
  gap: Gap,
  architecture: Architecture,
  scenario: Scenario,
  rqmap: RqMap,
  route: Route,
  confluence: Confluence,
  soa: Soa,
  loop: Loop,
  branches: Branches,
  platform: Platform,
  agenda: Agenda,
  colophon: Colophon,
  zlaflow: ZlaFlow,
  pmgflow: PmgFlow,
  redteam: RedTeam,
  externality: Externality,
  living: Living,
  welcome: Welcome,
  hello: Hello,
  dir1: Dir1,
  dir2: Dir2,
  dir3: Dir3,
};

export function Diagram({ id }: { id: DiagramId }) {
  const D = MAP[id];
  return <D />;
}
