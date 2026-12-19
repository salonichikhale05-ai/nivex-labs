import { useId } from 'react';
import './NivexAIVisual.css';

/* Geometry & content data for the hero ecosystem illustration. */

const r1 = (n) => Math.round(n * 10) / 10;

/* Nivex Labs brain mark, digitised from public/nivex-brain.svg (icon coords 0–178). */
const BRAIN_NODES = [
  [103.3, 77.3],
  [73.5, 99.4],
  [76.7, 62.1],
  [124.3, 58.9],
  [43.5, 107.0],
  [39.3, 57.3],
  [141.6, 85.8],
  [52.0, 82.7],
  [96.5, 39.4],
  [97.3, 111.8],
  [27.9, 85.8],
  [120.0, 99.4],
  [63.9, 38.4],
  [98.4, 139.6],
  [139.4, 112.4],
  [113.3, 124.3],
];
const BRAIN_EDGES = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 11],
  [1, 4],
  [1, 7],
  [1, 13],
  [2, 5],
  [2, 7],
  [2, 8],
  [3, 6],
  [3, 8],
  [4, 7],
  [4, 10],
  [5, 10],
  [5, 12],
  [6, 11],
  [6, 14],
  [7, 10],
  [8, 12],
  [9, 11],
  [9, 13],
  [9, 15],
  [14, 15],
];
const BRAIN_CENTER = [86.5, 88];

const N_STAR =
  'M 0 -8 L 2.2 -2.2 L 8 0 L 2.2 2.2 L 0 8 L -2.2 2.2 L -8 0 L -2.2 -2.2 Z';

const PANEL = {
  int: { w: 250, h: 164, corner: 'bl' },
  agent: { w: 252, h: 204, corner: 'br' },
  auto: { w: 248, h: 190, corner: 'bl' },
  ana: { w: 252, h: 204, corner: 'br' },
};

const N_PANELS = {
  int: {
    clipId: 'clip-int',
    ...PANEL.int,
    tab: 'INTEGRATIONS',
    title: 'Connected stack',
    status: 'LIVE',
  },
  agent: {
    clipId: 'clip-agent',
    ...PANEL.agent,
    tab: 'AI AGENT',
    title: 'Support agent',
    status: 'ACTIVE',
  },
  auto: {
    clipId: 'clip-auto',
    ...PANEL.auto,
    tab: 'AUTOMATION',
    title: 'Invoice flow',
    status: 'RUNNING',
  },
  ana: {
    clipId: 'clip-ana',
    ...PANEL.ana,
    tab: 'ANALYTICS',
    title: 'Live analytics',
    status: 'LIVE',
  },
};

const LINKS = [
  {
    d: 'M 322 336 C 286 300 272 236 264.1 151.2',
    dur: '5.2s',
    delay: '-0.6s',
    len: 18,
  },
  {
    d: 'M 482 332 C 512 306 528 248 535.1 172',
    dur: '4.6s',
    delay: '-2.4s',
    len: 16,
  },
  {
    d: 'M 294 468 C 278 482 264 502 256.9 528.6',
    dur: '4.2s',
    delay: '-1.4s',
    len: 20,
  },
  {
    d: 'M 500 478 C 518 502 526 548 536.4 593.6',
    dur: '5.6s',
    delay: '-3.4s',
    len: 18,
  },
];

const PORTS = [
  { x: 264.1, y: 151.2, delay: '0s' },
  { x: 535.1, y: 172.0, delay: '0.9s' },
  { x: 256.9, y: 528.6, delay: '1.8s' },
  { x: 536.4, y: 593.6, delay: '2.5s' },
];

const SIGNAL_ARCS = [
  { d: 'M 142 58 C 268 -6 530 -8 658 38', dur: '7s', delay: '-1.2s' },
  { d: 'M 138 690 C 264 742 532 742 662 700', dur: '8s', delay: '-3.4s' },
];

const FLOOR_LINES = (() => {
  const out = [];
  const cx = 400;
  const cy = 462;
  const L = 380;
  for (let i = -6; i <= 6; i++) {
    const o = i * 44;
    const px = cx - 0.5 * o;
    const py = cy + 0.866 * o;
    out.push(
      `M ${r1(px - 0.866 * L)} ${r1(py - 0.5 * L)} L ${r1(px + 0.866 * L)} ${r1(py + 0.5 * L)}`,
    );
    const qx = cx + 0.5 * o;
    const qy = cy + 0.866 * o;
    out.push(
      `M ${r1(qx + 0.866 * L)} ${r1(qy - 0.5 * L)} L ${r1(qx - 0.866 * L)} ${r1(qy + 0.5 * L)}`,
    );
  }
  return out;
})();

const GLYPHS = [
  ['M -3 -4.5 L -4 4.5', 'M 2.6 -4.5 L 1.6 4.5', 'M -5.6 -1.5 H 5.4', 'M -5.2 1.5 H 5.8'],
  ['M -6 -4.4 H 6 V 4.4 H -6 Z', 'M -5.6 -3.6 L 0 0.9 L 5.6 -3.6'],
  [
    'M -5.5 -4 V 4',
    'M 5.5 -4 V 4',
    'M -5.5 -4 C -5.5 -6.4 5.5 -6.4 5.5 -4',
    'M -5.5 0 C -5.5 -2.4 5.5 -2.4 5.5 0',
    'M -5.5 4 C -5.5 1.6 5.5 1.6 5.5 4',
  ],
  ['M -6 -3.8 H 6 V 3.8 H -6 Z', 'M -6 -1.6 H 6', 'M -3 2 H -0.4'],
  ['M -2.4 -4 L -6.4 0 L -2.4 4', 'M 2.4 -4 L 6.4 0 L 2.4 4'],
  ['M -5.6 -4.6 H 5.6 V 2.4 H -1.4 L -4.4 5.4 V 2.4 H -5.6 Z'],
];

const INT_TILES = [
  { x: 16, y: 56, side: 'l' },
  { x: 16, y: 85, side: 'l' },
  { x: 16, y: 114, side: 'l' },
  { x: 196, y: 56, side: 'r' },
  { x: 196, y: 85, side: 'r' },
  { x: 196, y: 114, side: 'r' },
];

const AGENT_STEPS = [
  { label: 'Classify intent', time: '0.4s', done: true },
  { label: 'Retrieve context', time: '1.2s', done: true },
  { label: 'Draft reply', time: '2.1s', done: true },
  { label: 'Send & resolve', time: 'now', done: false },
];

const ANA_BARS = [15, 20, 18, 27, 23, 34, 29, 44, 37, 41];
const ANA_HOT = 7;
const ANA_TREND = ANA_BARS.map((h, i) => [28 + i * 22, 152 - h - 7]);

function platePath(w, h, corner, r = 14, c = 28) {
  if (corner === 'br') {
    return `M ${r} 0 H ${w - r} Q ${w} 0 ${w} ${r} V ${h - c} L ${w - c} ${h} H ${r} Q 0 ${h} 0 ${h - r} V ${r} Q 0 0 ${r} 0 Z`;
  }
  return `M ${r} 0 H ${w - r} Q ${w} 0 ${w} ${r} V ${h - r} Q ${w} ${h} ${w - r} ${h} H ${c} L 0 ${h - c} V ${r} Q 0 0 ${r} 0 Z`;
}

function smoothPath(pts, t = 0.18) {
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1x = p1[0] + (p2[0] - p0[0]) * t;
    const c1y = p1[1] + (p2[1] - p0[1]) * t;
    const c2x = p2[0] - (p3[0] - p1[0]) * t;
    const c2y = p2[1] - (p3[1] - p1[1]) * t;
    d += ` C ${r1(c1x)} ${r1(c1y)} ${r1(c2x)} ${r1(c2y)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

function Defs({ p, clip }) {
  const gid = (n) => `${p}-${n}`;
  const url = (n) => `url(#${p}-${n})`;
  const blurs = [2, 3, 6, 8, 12, 16];
  return (
    <defs>
      {/* — Ambient light — */}
      <radialGradient id={gid('aura')} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#8A5CFF" stopOpacity="0.5" />
        <stop offset="40%" stopColor="#5A2BD8" stopOpacity="0.22" />
        <stop offset="72%" stopColor="#3E1CA8" stopOpacity="0.07" />
        <stop offset="100%" stopColor="#3E1CA8" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={gid('floorGlow')} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#7B4FF0" stopOpacity="0.5" />
        <stop offset="55%" stopColor="#5B2ED6" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#5B2ED6" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={gid('contact')} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#D3C2FF" stopOpacity="0.85" />
        <stop offset="40%" stopColor="#8C63FF" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#6B3BE8" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={gid('floorFade')} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
        <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={gid('beam')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#B9A2FF" stopOpacity="0" />
        <stop offset="22%" stopColor="#9A78FF" stopOpacity="0.34" />
        <stop offset="68%" stopColor="#7C52F0" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#6B3BE8" stopOpacity="0" />
      </linearGradient>

      {/* — Slabs — */}
      <linearGradient id={gid('baseTop')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#5238B8" />
        <stop offset="48%" stopColor="#2F2074" />
        <stop offset="100%" stopColor="#1B1342" />
      </linearGradient>
      <linearGradient id={gid('baseLeft')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#221A52" />
        <stop offset="100%" stopColor="#0C0920" />
      </linearGradient>
      <linearGradient id={gid('baseRight')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#362685" />
        <stop offset="100%" stopColor="#140E36" />
      </linearGradient>
      <radialGradient id={gid('baseSheen')} cx="50%" cy="42%" r="62%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.2" />
        <stop offset="60%" stopColor="#B9A2FF" stopOpacity="0.05" />
        <stop offset="100%" stopColor="#B9A2FF" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={gid('midTop')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#7F5BF5" />
        <stop offset="45%" stopColor="#4B31B4" />
        <stop offset="100%" stopColor="#2A1B66" />
      </linearGradient>
      <linearGradient id={gid('midLeft')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2B2068" />
        <stop offset="100%" stopColor="#130E34" />
      </linearGradient>
      <linearGradient id={gid('midRight')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#5A3ECB" />
        <stop offset="100%" stopColor="#241862" />
      </linearGradient>
      <linearGradient id={gid('midSheen')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
        <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.02" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={gid('topTop')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#B396FF" />
        <stop offset="42%" stopColor="#7349EC" />
        <stop offset="66%" stopColor="#5532C4" />
        <stop offset="100%" stopColor="#39238F" />
      </linearGradient>
      <linearGradient id={gid('topLeft')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4530A2" />
        <stop offset="100%" stopColor="#1B1250" />
      </linearGradient>
      <linearGradient id={gid('topRight')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#8058F5" />
        <stop offset="100%" stopColor="#32207C" />
      </linearGradient>
      <linearGradient id={gid('topSheen')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.3" />
        <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.04" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={gid('edge')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E2D6FF" stopOpacity="0.85" />
        <stop offset="45%" stopColor="#A78BFF" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#A78BFF" stopOpacity="0.08" />
      </linearGradient>

      {/* — Brand marks, lime, links — */}
      <linearGradient id={gid('medal')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#B294FF" />
        <stop offset="40%" stopColor="#8259E3" />
        <stop offset="100%" stopColor="#5A34CC" />
      </linearGradient>
      <radialGradient id={gid('medSheen')} cx="0.33" cy="0.26" r="0.78">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
        <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={gid('medGlow')} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#9A6CFF" stopOpacity="0.6" />
        <stop offset="55%" stopColor="#6B3BE8" stopOpacity="0.24" />
        <stop offset="100%" stopColor="#6B3BE8" stopOpacity="0" />
      </radialGradient>
      <linearGradient
        id={gid('brainLime')}
        gradientUnits="userSpaceOnUse"
        x1="40"
        y1="38"
        x2="135"
        y2="140"
      >
        <stop offset="0%" stopColor="#DBFF45" />
        <stop offset="50%" stopColor="#C1F812" />
        <stop offset="100%" stopColor="#A8EC00" />
      </linearGradient>
      <linearGradient id={gid('lime')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#E7FF9A" />
        <stop offset="50%" stopColor="#C6E85C" />
        <stop offset="100%" stopColor="#9CCB2C" />
      </linearGradient>
      <linearGradient id={gid('link')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#C9B6FF" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#7C55EE" stopOpacity="0.45" />
      </linearGradient>
      <radialGradient id={gid('portGlow')} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#D9FF7A" stopOpacity="0.65" />
        <stop offset="50%" stopColor="#C6E85C" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#C6E85C" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={gid('shardV')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E4DAFF" />
        <stop offset="100%" stopColor="#7A55EE" stopOpacity="0.25" />
      </linearGradient>
      <linearGradient id={gid('shardL')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#EDFFB0" />
        <stop offset="100%" stopColor="#C6E85C" stopOpacity="0.2" />
      </linearGradient>

      {/* — Glass panels — */}
      <linearGradient id={gid('glass')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#2A2154" stopOpacity="0.96" />
        <stop offset="42%" stopColor="#181330" stopOpacity="0.97" />
        <stop offset="100%" stopColor="#0E0C1E" stopOpacity="0.98" />
      </linearGradient>
      <linearGradient id={gid('glassHi')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
        <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.03" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={gid('glassHead')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#A78BFF" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#A78BFF" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={gid('panelEdge')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4B36A0" />
        <stop offset="50%" stopColor="#291C62" />
        <stop offset="100%" stopColor="#150F35" />
      </linearGradient>
      <linearGradient id={gid('panelStroke')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
        <stop offset="30%" stopColor="#C9B8FF" stopOpacity="0.4" />
        <stop offset="70%" stopColor="#8E6DF5" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#6F52D9" stopOpacity="0.12" />
      </linearGradient>
      <linearGradient id={gid('topLine')} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
        <stop offset="30%" stopColor="#FFFFFF" stopOpacity="0.55" />
        <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={gid('hub')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#C9B4FF" />
        <stop offset="40%" stopColor="#7E52F2" />
        <stop offset="100%" stopColor="#4A1CC4" />
      </linearGradient>
      <linearGradient id={gid('aiCard')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#8259F5" />
        <stop offset="45%" stopColor="#5A2EE0" />
        <stop offset="100%" stopColor="#3C15A8" />
      </linearGradient>
      <linearGradient id={gid('bar')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#B79EFF" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#6A48DE" stopOpacity="0.28" />
      </linearGradient>
      <linearGradient id={gid('barHot')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ECFFA8" />
        <stop offset="55%" stopColor="#C6E85C" />
        <stop offset="100%" stopColor="#9BCB2B" stopOpacity="0.6" />
      </linearGradient>
      <linearGradient id={gid('trend')} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#A78BFF" />
        <stop offset="55%" stopColor="#BFA7FF" />
        <stop offset="100%" stopColor="#C6E85C" />
      </linearGradient>

      {/* — Filters — */}
      {blurs.map((n) => (
        <filter
          key={n}
          id={gid(`blur${n}`)}
          filterUnits="userSpaceOnUse"
          x="-120"
          y="-120"
          width="1040"
          height="1000"
        >
          <feGaussianBlur stdDeviation={n} />
        </filter>
      ))}

      {/* — Masks & clips — */}
      <mask id={gid('floorMask')} maskUnits="userSpaceOnUse" x="20" y="180" width="760" height="580">
        <ellipse cx="400" cy="462" rx="372" ry="246" fill={url('floorFade')} />
      </mask>
      <clipPath id={gid('refl')}>
        <path d="M 400 304 L 478 349 L 400 394 L 322 349 Z" />
      </clipPath>
      {Object.entries(clip).map(([key, cfg]) => (
        <clipPath key={key} id={gid(cfg.clipId)}>
          <path d={platePath(cfg.w, cfg.h, cfg.corner)} />
        </clipPath>
      ))}
    </defs>
  );
}

function Comet({ link }) {
  const dash = {
    strokeDasharray: `${link.len} ${100 - link.len}`,
    animationDuration: link.dur,
    animationDelay: link.delay,
  };
  return (
    <g>
      <path
        d={link.d}
        pathLength="100"
        fill="none"
        stroke="#D9FF7A"
        strokeWidth="8"
        strokeLinecap="round"
        className="nv-comet-halo"
        style={dash}
      />
      <path
        d={link.d}
        pathLength="100"
        fill="none"
        stroke="#F4FFC8"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="nv-comet"
        style={dash}
      />
    </g>
  );
}

function Port({ p, x, y, delay }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="15" fill={`url(#${p}-portGlow)`} />
      <circle r="5.4" fill="#0D0A20" stroke="#C6E85C" strokeOpacity="0.75" strokeWidth="1.2" />
      <circle r="2.6" fill="#E2FF9A" />
      <circle
        r="5.4"
        fill="none"
        stroke="#C6E85C"
        strokeWidth="1.1"
        className="nv-port-ring"
        style={{ '--nv-pd': delay }}
      />
    </g>
  );
}

function Shard({ p, x, y, rot = 0, tone = 'v', size = 1, dur = '7s', delay = '0s' }) {
  const fill = `url(#${p}-${tone === 'l' ? 'shardL' : 'shardV'})`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <g className="nv-drift" style={{ animationDuration: dur, animationDelay: delay }}>
        <path
          d="M 0 -9 L 7 0 L 0 9 L -7 0 Z"
          fill={fill}
          transform={`scale(${size})`}
        />
        <path
          d="M 0 -9 L 0 9"
          stroke="#FFFFFF"
          strokeOpacity="0.35"
          strokeWidth="0.8"
          transform={`scale(${size})`}
        />
      </g>
    </g>
  );
}

function Sparkle({ x, y, r, tone = '#D9CCFF', dur = '4s', delay = '0s' }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="nv-sparkle" style={{ animationDuration: dur, animationDelay: delay }}>
        <circle r={r * 0.9} fill={tone} opacity="0.22" />
        <path d={N_STAR} fill={tone} transform={`scale(${r / 8})`} />
      </g>
    </g>
  );
}

function BrainNetwork({ p, full = true, mono = false }) {
  const paint = mono ? '#FFFFFF' : `url(#${p}-brainLime)`;
  const edgeW = full ? 3.9 : 5.8;
  const nodeR = full ? 7.7 : 10.6;
  return (
    <g>
      {full && (
        <g stroke="#1C0F45" fill="#1C0F45">
          {BRAIN_EDGES.map(([i, j]) => (
            <line
              key={`o-${i}-${j}`}
              x1={BRAIN_NODES[i][0]}
              y1={BRAIN_NODES[i][1]}
              x2={BRAIN_NODES[j][0]}
              y2={BRAIN_NODES[j][1]}
              strokeWidth="9.4"
              strokeLinecap="round"
            />
          ))}
          {BRAIN_NODES.map(([x, y], i) => (
            <circle key={`on-${i}`} cx={x} cy={y} r="10.4" stroke="none" />
          ))}
        </g>
      )}
      {BRAIN_EDGES.map(([i, j]) => (
        <line
          key={`e-${i}-${j}`}
          x1={BRAIN_NODES[i][0]}
          y1={BRAIN_NODES[i][1]}
          x2={BRAIN_NODES[j][0]}
          y2={BRAIN_NODES[j][1]}
          stroke={paint}
          strokeWidth={edgeW}
          strokeLinecap="round"
        />
      ))}
      {BRAIN_NODES.map(([x, y], i) => (
        <circle key={`n-${i}`} cx={x} cy={y} r={nodeR} fill={paint} />
      ))}
    </g>
  );
}

function PanelFrame({ p, cfg, children }) {
  const { w, h, corner, clipId, tab, title, status } = cfg;
  const d = platePath(w, h, corner);
  const tabW = Math.round(tab.length * 6.1 + 32);
  const pillW = Math.round(status.length * 5.7 + 30);
  const pillX = w - 16 - pillW;
  return (
    <g>
      {/* cast shadow */}
      <path d={d} transform="translate(0 18)" fill="#03020A" opacity="0.55" filter={`url(#${p}-blur12)`} />
      {/* outer glow */}
      <path d={d} fill="none" stroke="#8C6BFF" strokeOpacity="0.32" strokeWidth="4" filter={`url(#${p}-blur8)`} />
      {/* slab thickness */}
      <path d={d} transform="translate(0 6)" fill={`url(#${p}-panelEdge)`} />
      {/* glass face */}
      <path d={d} fill={`url(#${p}-glass)`} />
      {/* sheen + header tint, clipped to the plate */}
      <g clipPath={`url(#${p}-${clipId})`}>
        <path d={`M 0 0 H ${w} L ${w * 0.6} 0 L ${w * 0.2} ${h} H 0 Z`} fill={`url(#${p}-glassHi)`} />
        <rect x="0" y="0" width={w} height="50" fill={`url(#${p}-glassHead)`} />
        <circle cx={w - 44} cy="2" r="64" fill="#7C55EE" opacity="0.1" />
      </g>
      <path d={d} fill="none" stroke={`url(#${p}-panelStroke)`} strokeWidth="1.3" />
      <path d={`M 22 1.2 H ${w - 22}`} stroke={`url(#${p}-topLine)`} strokeWidth="1.2" strokeLinecap="round" />
      <path d={`M 1 42.5 H ${w - 1}`} stroke="#FFFFFF" strokeOpacity="0.08" />

      {/* straddling tab */}
      <g transform="translate(16 -11)">
        <rect width={tabW} height="22" rx="11" fill="#17122E" stroke={`url(#${p}-panelStroke)`} strokeWidth="1.1" />
        <circle cx="13" cy="11" r="2.4" fill="#C6E85C" />
        <text x="21" y="14" className="nv-m" fontSize="8.4" letterSpacing="1.05" fill="#CFC2FF">
          {tab}
        </text>
      </g>

      {/* header */}
      <text x="18" y="30.5" className="nv-d" fontSize="17" fontWeight="600" letterSpacing="-0.2" fill="#F5F2FF">
        {title}
      </text>
      <g transform={`translate(${pillX} 13)`}>
        <rect width={pillW} height="19" rx="9.5" fill="#C6E85C" fillOpacity="0.1" stroke="#C6E85C" strokeOpacity="0.32" />
        <circle cx="11" cy="9.5" r="2.3" fill="#C6E85C" />
        <text x="17" y="12.3" className="nv-m" fontSize="8" letterSpacing="0.9" fill="#D4F06A">
          {status}
        </text>
      </g>

      {children}
    </g>
  );
}

function Backdrop({ p }) {
  return (
    <g>
      <g mask={`url(#${p}-floorMask)`} className="nv-in" style={{ '--nv-d': '0.05s' }}>
        {FLOOR_LINES.map((d) => (
          <path key={d} d={d} stroke="#9F86FF" strokeOpacity="0.2" strokeWidth="1" fill="none" />
        ))}
      </g>
      <g className="nv-in" style={{ '--nv-d': '0.1s' }}>
        <ellipse cx="400" cy="514" rx="272" ry="152" fill={`url(#${p}-floorGlow)`} className="nv-breathe" />
      </g>
      {SIGNAL_ARCS.map((a, i) => (
        <g key={a.d} className="nv-in" style={{ '--nv-d': `${0.2 + i * 0.12}s` }}>
          <path
            d={a.d}
            fill="none"
            stroke="#A78BFF"
            strokeOpacity="0.24"
            strokeWidth="1.1"
            strokeDasharray="1 10"
            strokeLinecap="round"
            className="nv-dash"
            style={{ animationDuration: a.dur, animationDelay: a.delay, '--nv-dashsum': 11 }}
          />
          <circle
            cx={i === 0 ? 142 : 138}
            cy={i === 0 ? 58 : 690}
            r="3"
            fill="#C6E85C"
            className="nv-pulse"
            style={{ '--nv-pd': `${i * 0.8}s` }}
          />
          <circle cx={i === 0 ? 658 : 662} cy={i === 0 ? 38 : 700} r="3.5" fill="#B9A2FF" />
        </g>
      ))}
    </g>
  );
}

function CoreScene({ p }) {
  return (
    <g>
      <g className="nv-in" style={{ '--nv-d': '0.12s' }}>
        <circle cx="400" cy="392" r="300" fill={`url(#${p}-aura)`} className="nv-breathe" />
      </g>

      <g className="nv-in" style={{ '--nv-d': '0.16s' }}>
        <ellipse
          cx="400"
          cy="560"
          rx="150"
          ry="28"
          fill={`url(#${p}-contact)`}
          filter={`url(#${p}-blur12)`}
          className="nv-breathe nv-breathe--slow"
        />
        <g className="nv-beam" filter={`url(#${p}-blur6)`}>
          <path d="M 366 252 L 434 252 L 500 436 L 300 436 Z" fill={`url(#${p}-beam)`} />
          <path d="M 382 262 L 392 262 L 364 412 L 348 412 Z" fill="#FFFFFF" opacity="0.07" />
          <path d="M 416 262 L 425 262 L 450 412 L 437 412 Z" fill="#FFFFFF" opacity="0.05" />
        </g>
      </g>

      {/* Base slab */}
      <g className="nv-in" style={{ '--nv-d': '0.2s' }}>
        <ellipse cx="400" cy="462" rx="152" ry="82" fill="#03020C" opacity="0.55" filter={`url(#${p}-blur12)`} />
        <path d="M 272 452 L 400 525.9 L 400 541.9 L 272 468 Z" fill={`url(#${p}-baseLeft)`} />
        <path d="M 400 525.9 L 528 452 L 528 468 L 400 541.9 Z" fill={`url(#${p}-baseRight)`} />
        <path d="M 400 525.9 V 541.9" stroke="#8B6BFF" strokeOpacity="0.5" strokeWidth="1" />
        <path d="M 400 378.1 L 528 452 L 400 525.9 L 272 452 Z" fill={`url(#${p}-baseTop)`} />
        <path d="M 400 378.1 L 528 452 L 400 525.9 L 272 452 Z" fill={`url(#${p}-baseSheen)`} />
        <path d="M 272 452 L 400 525.9 L 528 452" fill="none" stroke={`url(#${p}-edge)`} strokeWidth="1.4" />
        <path
          d="M 400 378.1 L 528 452 L 400 525.9 L 272 452 Z"
          fill="none"
          stroke={`url(#${p}-edge)`}
          strokeWidth="1.2"
        />
        <path
          d="M 400 388.6 L 509.4 452 L 400 515.4 L 290.6 452 Z"
          fill="none"
          stroke="#CDBBFF"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
        <g stroke="#C6E85C" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round">
          <path d="M 286 452 H 297" />
          <path d="M 503 452 H 514" />
        </g>
        <ellipse cx="400" cy="448" rx="120" ry="64" fill="#04021A" opacity="0.55" filter={`url(#${p}-blur8)`} />
      </g>

      {/* Mid slab */}
      <g className="nv-in" style={{ '--nv-d': '0.28s' }}>
        <g
          className="nv-float"
          style={{ '--nv-float-dur': '7.4s', '--nv-float-delay': '-1.4s', '--nv-float-amp': '3px' }}
        >
          <path d="M 296 400 L 400 460 L 400 475 L 296 415 Z" fill={`url(#${p}-midLeft)`} />
          <path d="M 400 460 L 504 400 L 504 415 L 400 475 Z" fill={`url(#${p}-midRight)`} />
          <path d="M 400 460 V 475" stroke="#8B6BFF" strokeOpacity="0.45" strokeWidth="1" />
          <path d="M 400 340 L 504 400 L 400 460 L 296 400 Z" fill={`url(#${p}-midTop)`} />
          <path d="M 400 340 L 504 400 L 400 460 Z" fill={`url(#${p}-midSheen)`} />
          <path d="M 296 400 L 400 460 L 504 400" fill="none" stroke={`url(#${p}-edge)`} strokeWidth="1.3" />
          <path
            d="M 400 340 L 504 400 L 400 460 L 296 400 Z"
            fill="none"
            stroke={`url(#${p}-edge)`}
            strokeWidth="1.2"
          />
          <path
            d="M 400 349 L 487.7 400 L 400 451 L 312.3 400 Z"
            fill="none"
            stroke="#CDBBFF"
            strokeOpacity="0.26"
            strokeWidth="1"
          />
          <path
            d="M 380 435.5 L 400 447 L 420 435.5"
            fill="none"
            stroke="#D9FF7A"
            strokeOpacity="0.7"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="348" cy="428" r="2.4" fill="#C6E85C" className="nv-pulse" />
          <circle cx="452" cy="428" r="2.4" fill="#C6E85C" className="nv-pulse" style={{ '--nv-pd': '1.1s' }} />
          <ellipse cx="402" cy="398" rx="84" ry="30" fill="#030116" opacity="0.5" filter={`url(#${p}-blur6)`} />
        </g>
      </g>

      {/* Top slab + hologram identity */}
      <g className="nv-in" style={{ '--nv-d': '0.36s' }}>
        <g
          className="nv-float"
          style={{ '--nv-float-dur': '6.2s', '--nv-float-delay': '-2.4s', '--nv-float-amp': '5px' }}
        >
          <path d="M 322 349 L 400 394 L 400 407 L 322 362 Z" fill={`url(#${p}-topLeft)`} />
          <path d="M 400 394 L 478 349 L 478 362 L 400 407 Z" fill={`url(#${p}-topRight)`} />
          <path d="M 400 394 V 407" stroke="#A78BFF" strokeOpacity="0.5" strokeWidth="1" />
          <path d="M 400 304 L 478 349 L 400 394 L 322 349 Z" fill={`url(#${p}-topTop)`} />
          <path d="M 400 304 L 478 349 L 400 394 Z" fill={`url(#${p}-topSheen)`} />
          <path d="M 322 349 L 400 394 L 478 349" fill="none" stroke={`url(#${p}-edge)`} strokeWidth="1.4" />
          <path
            d="M 400 304 L 478 349 L 400 394 L 322 349 Z"
            fill="none"
            stroke={`url(#${p}-edge)`}
            strokeWidth="1.3"
          />
          <path
            d="M 400 311.8 L 463.8 349 L 400 386.2 L 336.2 349 Z"
            fill="none"
            stroke="#ECDFFF"
            strokeOpacity="0.36"
            strokeWidth="1"
          />

          {/* mirrored brain-mark glow on the top face */}
          <g clipPath={`url(#${p}-refl)`} opacity="0.34">
            <g transform="translate(0 741) scale(1 -1)" filter={`url(#${p}-blur2)`}>
              <circle cx="400" cy="328" r="41" fill="#8059E3" />
              <g transform="translate(400 328) scale(0.48) translate(-86.5 -88)">
                <BrainNetwork p={p} />
              </g>
            </g>
          </g>

          {/* holo pad */}
          <ellipse cx="400" cy="368" rx="46" ry="17" fill="#0D0830" opacity="0.6" filter={`url(#${p}-blur3)`} />
          <ellipse cx="400" cy="368.5" rx="34" ry="10" fill="#1A1048" stroke="#A78BFF" strokeOpacity="0.4" />
          <ellipse cx="400" cy="368.5" rx="19" ry="5.5" fill="#C6E85C" opacity="0.35" filter={`url(#${p}-blur3)`} />

          {/* Nivex Labs brain medallion */}
          <circle cx="400" cy="328" r="64" fill={`url(#${p}-medGlow)`} className="nv-breathe nv-breathe--slow" />
          <g className="nv-n-glow" filter={`url(#${p}-blur6)`} opacity="0.85">
            <g transform="translate(400 328) scale(0.48) translate(-86.5 -88)">
              <BrainNetwork p={p} full={false} />
            </g>
          </g>
          {/* coin extrusion */}
          <circle cx="404.6" cy="333.4" r="41" fill="#1F0A66" />
          <circle cx="402.4" cy="330.8" r="41" fill="#4A1FC2" />
          <circle cx="401.1" cy="329.3" r="41" fill="#6E41E8" />
          {/* violet face */}
          <circle cx="400" cy="328" r="41" fill={`url(#${p}-medal)`} />
          <circle cx="400" cy="328" r="41" fill={`url(#${p}-medSheen)`} />
          <circle cx="400" cy="328" r="37" fill="none" stroke="#FFFFFF" strokeOpacity="0.22" />
          <circle cx="400" cy="328" r="41" fill="none" stroke={`url(#${p}-edge)`} strokeWidth="1.5" />
          <path
            d="M 367.8 307.9 A 38 38 0 0 1 414.2 292.8"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.6"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* lime neural brain */}
          <g transform="translate(400 328) scale(0.48) translate(-86.5 -88)">
            <BrainNetwork p={p} />
          </g>

          {/* lime identity dot */}
          <circle cx="432" cy="296.5" r="6.2" fill="#C6E85C" opacity="0.6" filter={`url(#${p}-blur3)`} />
          <circle cx="432" cy="296.5" r="6" fill={`url(#${p}-lime)`} />
          <circle cx="430.4" cy="294.9" r="1.6" fill="#FFFFFF" opacity="0.75" />
          <circle cx="432" cy="296.5" r="6" fill="none" stroke="#C6E85C" strokeWidth="1.2" className="nv-ping" />
          <circle
            cx="432"
            cy="296.5"
            r="6"
            fill="none"
            stroke="#C6E85C"
            strokeWidth="1"
            className="nv-ping"
            style={{ '--nv-pd': '1.5s' }}
          />
        </g>
      </g>

      {/* floating shards & sparkles */}
      <g className="nv-in" style={{ '--nv-d': '0.46s' }}>
        <Shard p={p} x={120} y={330} rot={-14} tone="v" size={1.05} dur="7.5s" delay="-1s" />
        <Shard p={p} x={668} y={358} rot={22} tone="l" size={0.95} dur="8.2s" delay="-3s" />
        <Shard p={p} x={298} y={112} rot={18} tone="v" size={0.8} dur="6.8s" delay="-2s" />
        <Shard p={p} x={488} y={642} rot={-20} tone="l" size={0.9} dur="7.8s" delay="-4.4s" />
        <Shard p={p} x={350} y={668} rot={12} tone="v" size={0.7} dur="7.2s" delay="-0.4s" />
        <Sparkle x={212} y={268} r={8} tone="#D9FF7A" dur="4.4s" delay="-0.6s" />
        <Sparkle x={606} y={304} r={6} tone="#D8C9FF" dur="5s" delay="-2.2s" />
        <Sparkle x={318} y={226} r={5} tone="#FFFFFF" dur="3.8s" delay="-1.2s" />
        <Sparkle x={494} y={236} r={6} tone="#D9FF7A" dur="4.8s" delay="-3s" />
        <Sparkle x={612} y={462} r={6} tone="#D8C9FF" dur="5.4s" delay="-1.8s" />
        <Sparkle x={64} y={356} r={6} tone="#B9A2FF" dur="4.6s" delay="-2.8s" />
        <Sparkle x={688} y={294} r={5} tone="#D9FF7A" dur="4.2s" delay="-0.9s" />
        <Sparkle x={330} y={684} r={5} tone="#B9A2FF" dur="5.2s" delay="-3.6s" />
        <Sparkle x={468} y={710} r={4} tone="#FFFFFF" dur="4.4s" delay="-1.5s" />
        <Sparkle x={744} y={478} r={5} tone="#D9FF7A" dur="4.9s" delay="-2.5s" />
      </g>
    </g>
  );
}

function Connections({ p }) {
  return (
    <g className="nv-in" style={{ '--nv-d': '0.48s' }}>
      {LINKS.map((l) => (
        <g key={l.d}>
          <path
            d={l.d}
            fill="none"
            stroke="#7B5CE6"
            strokeOpacity="0.4"
            strokeWidth="6"
            strokeLinecap="round"
            filter={`url(#${p}-blur3)`}
          />
          <path d={l.d} fill="none" stroke={`url(#${p}-link)`} strokeWidth="1.5" strokeLinecap="round" />
          <path
            d={l.d}
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.5"
            strokeWidth="1"
            strokeDasharray="2 10"
            strokeLinecap="round"
            className="nv-dash nv-dash--slow"
          />
        </g>
      ))}
      {LINKS.map((l) => (
        <Comet key={`c-${l.d}`} link={l} />
      ))}
    </g>
  );
}

function IntegrationsBody({ p, cfg }) {
  return (
    <PanelFrame p={p} cfg={cfg}>
      {/* hub spokes */}
      <g stroke="#9C82FF" strokeOpacity="0.4" strokeWidth="1.2" fill="none">
        <path d="M 54 70 C 72 70 86 84 105 92" />
        <path d="M 54 99 H 105" />
        <path d="M 54 128 C 72 128 86 114 105 106" />
        <path d="M 196 70 C 178 70 164 84 145 92" />
        <path d="M 196 99 H 145" />
        <path d="M 196 128 C 178 128 164 114 145 106" />
      </g>
      {/* travelling signals on the spokes */}
      <circle cx="79" cy="77" r="2" fill="#C6E85C" className="nv-pulse" />
      <circle cx="128" cy="99" r="2" fill="#C6E85C" className="nv-pulse" style={{ '--nv-pd': '0.7s' }} />
      <circle cx="80" cy="122" r="2" fill="#C6E85C" className="nv-pulse" style={{ '--nv-pd': '1.4s' }} />
      <circle cx="171" cy="77" r="2" fill="#B9A2FF" className="nv-pulse" style={{ '--nv-pd': '0.4s' }} />
      <circle cx="172" cy="121" r="2" fill="#B9A2FF" className="nv-pulse" style={{ '--nv-pd': '1.1s' }} />

      {/* integration tiles */}
      {INT_TILES.map((t, i) => (
        <g key={`${t.x}-${t.y}`} transform={`translate(${t.x} ${t.y})`}>
          <rect width="38" height="28" rx="9" fill="#1B1636" stroke="#A78BFF" strokeOpacity="0.26" />
          <path d="M 7 1 H 31" stroke="#FFFFFF" strokeOpacity="0.1" strokeLinecap="round" />
          <g
            transform="translate(19 14)"
            fill="none"
            stroke="#C9B8FF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {GLYPHS[i].map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        </g>
      ))}

      {/* Nivex hub */}
      <circle cx="125" cy="99" r="30" fill="#7C55EE" opacity="0.3" filter={`url(#${p}-blur8)`} />
      <rect x="105" y="79" width="40" height="40" rx="12" fill={`url(#${p}-hub)`} stroke="#E4DAFF" strokeOpacity="0.5" />
      <rect x="107" y="81" width="36" height="15" rx="7.5" fill="#FFFFFF" opacity="0.12" />
      <g transform="translate(125 99) scale(0.232) translate(-84.75 -89)">
        <BrainNetwork p={p} full={false} mono />
      </g>
      <circle cx="137.5" cy="85.5" r="3.4" fill="#C6E85C" stroke="#2A1B66" strokeWidth="1.4" />
    </PanelFrame>
  );
}

function AgentBody({ p, cfg }) {
  const rows = [62, 86, 110, 134];
  return (
    <PanelFrame p={p} cfg={cfg}>
      {AGENT_STEPS.map((s, i) => {
        const cy = rows[i];
        return (
          <g key={s.label}>
            {s.done ? (
              <>
                <circle
                  cx="26"
                  cy={cy}
                  r="8"
                  fill="#C6E85C"
                  fillOpacity="0.14"
                  stroke="#C6E85C"
                  strokeOpacity="0.55"
                />
                <path
                  d={`M 22.5 ${cy + 0.2} L 25.1 ${cy + 2.8} L 29.7 ${cy - 2.6}`}
                  fill="none"
                  stroke="#D6FF6B"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            ) : (
              <>
                <circle cx="26" cy={cy} r="8" fill="#8C6BFF" fillOpacity="0.1" stroke="#8C6BFF" strokeOpacity="0.32" />
                <circle
                  cx="26"
                  cy={cy}
                  r="8"
                  fill="none"
                  stroke="#C6E85C"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeDasharray="13 38"
                  className="nv-spin"
                />
                <circle cx="26" cy={cy} r="2" fill="#C6E85C" />
              </>
            )}
            <text x="44" y={cy + 3.8} fontSize="10.6" fontWeight="500" fill={s.done ? '#E9E5F8' : '#FFFFFF'}>
              {s.label}
            </text>
            <text
              x="234"
              y={cy + 3.2}
              textAnchor="end"
              className="nv-m"
              fontSize="8.4"
              letterSpacing="0.4"
              fill={s.done ? '#8B84AA' : '#C6E85C'}
            >
              {s.time}
            </text>
          </g>
        );
      })}

      <path d="M 18 152 H 234" stroke="#FFFFFF" strokeOpacity="0.08" />

      {/* streaming progress */}
      <rect x="18" y="160" width="216" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.07" />
      <rect x="18" y="160" width="216" height="5" rx="2.5" fill={`url(#${p}-lime)`} className="nv-prog" />

      {/* footer: confidence gauge, live status, handle time */}
      <circle cx="32" cy="183" r="13" fill="#120E28" stroke="#A78BFF" strokeOpacity="0.2" strokeWidth="3.4" />
      <circle
        cx="32"
        cy="183"
        r="13"
        fill="none"
        stroke="#C6E85C"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeDasharray="62 82"
        transform="rotate(-90 32 183)"
      />
      <text x="32" y="185.8" textAnchor="middle" className="nv-d" fontSize="7.6" fontWeight="600" fill="#F3F0FF">
        76%
      </text>
      <text x="56" y="180.5" className="nv-d" fontSize="12" fontWeight="600" fill="#F4F1FF">
        Drafting reply
      </text>
      <circle cx="58.5" cy="190" r="2.1" fill="#C6E85C" className="nv-typing" />
      <circle cx="65.5" cy="190" r="2.1" fill="#C6E85C" className="nv-typing" style={{ animationDelay: '0.16s' }} />
      <circle cx="72.5" cy="190" r="2.1" fill="#C6E85C" className="nv-typing" style={{ animationDelay: '0.32s' }} />
      <text x="212" y="180" textAnchor="end" className="nv-m" fontSize="9.4" letterSpacing="0.3" fill="#D5CAF7">
        4.2s
      </text>
      <text x="212" y="191" textAnchor="end" className="nv-m" fontSize="7" letterSpacing="0.9" fill="#7F77A3">
        AVG HANDLE
      </text>
    </PanelFrame>
  );
}

function AutomationBody({ p, cfg }) {
  return (
    <PanelFrame p={p} cfg={cfg}>
      {/* trigger */}
      <rect x="14" y="52" width="124" height="28" rx="9" fill="#191433" stroke="#A78BFF" strokeOpacity="0.28" />
      <path d="M 29.4 58.4 L 23.4 67 H 27.8 L 26.9 74.4 L 33.2 65.2 H 28.6 Z" fill="#C6E85C" />
      <text x="40" y="69.6" fontSize="10.2" fontWeight="500" fill="#EFECFB">
        New invoice
      </text>
      <text x="234" y="69.4" textAnchor="end" className="nv-m" fontSize="8" letterSpacing="0.6" fill="#8B84AA">
        WEBHOOK · 0.2s
      </text>
      <path
        d="M 76 80 V 90"
        stroke="#A78BFF"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeDasharray="2 3"
        className="nv-dash"
      />

      {/* AI reasoning card */}
      <rect x="16" y="93" width="220" height="44" rx="12" fill="#3C15A8" opacity="0.6" filter={`url(#${p}-blur8)`} />
      <rect
        x="14"
        y="90"
        width="220"
        height="44"
        rx="10"
        fill={`url(#${p}-aiCard)`}
        stroke="#CDBBFF"
        strokeOpacity="0.55"
        strokeWidth="1.1"
      />
      <rect x="15" y="91" width="218" height="16" rx="8" fill="#FFFFFF" opacity="0.1" />
      <g className="nv-pulse" style={{ '--nv-pd': '0.2s' }}>
        <path d={N_STAR} fill="#E7FF9A" transform="translate(32 112) scale(0.86)" />
      </g>
      <text x="48" y="109.8" className="nv-d" fontSize="11.6" fontWeight="600" fill="#FFFFFF">
        AI extracts &amp; validates
      </text>
      <text x="48" y="123.8" fontSize="8.8" fill="#DCD1FF">
        Line items · 12 fields · 99.2%
      </text>
      <rect
        x="193"
        y="101.5"
        width="30"
        height="18"
        rx="9"
        fill="#FFFFFF"
        fillOpacity="0.16"
        stroke="#FFFFFF"
        strokeOpacity="0.32"
      />
      <text x="208" y="113.8" textAnchor="middle" className="nv-m" fontSize="8.2" letterSpacing="0.6" fill="#FFFFFF">
        AI
      </text>

      {/* branches to outcomes */}
      <path
        d="M 66 134 V 142"
        stroke="#A78BFF"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeDasharray="2 3"
        className="nv-dash"
      />
      <path
        d="M 182 134 V 142"
        stroke="#A78BFF"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeDasharray="2 3"
        className="nv-dash nv-dash--late"
      />

      {/* outcomes */}
      <g>
        <rect x="14" y="142" width="104" height="25" rx="8" fill="#17122E" stroke="#C6E85C" strokeOpacity="0.32" />
        <circle cx="29" cy="154.5" r="5.6" fill="#C6E85C" fillOpacity="0.16" stroke="#C6E85C" strokeOpacity="0.55" />
        <path
          d="M 26.5 154.6 L 28.5 156.6 L 31.7 152.9"
          fill="none"
          stroke="#D6FF6B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="40" y="158.1" fontSize="9.6" fontWeight="500" fill="#EDE9FA">
          ERP synced
        </text>
      </g>
      <g>
        <rect x="130" y="142" width="104" height="25" rx="8" fill="#17122E" stroke="#C6E85C" strokeOpacity="0.32" />
        <circle cx="145" cy="154.5" r="5.6" fill="#C6E85C" fillOpacity="0.16" stroke="#C6E85C" strokeOpacity="0.55" />
        <path
          d="M 142.5 154.6 L 144.5 156.6 L 147.7 152.9"
          fill="none"
          stroke="#D6FF6B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="156" y="158.1" fontSize="9.6" fontWeight="500" fill="#EDE9FA">
          Notify finance
        </text>
      </g>
    </PanelFrame>
  );
}

function AnalyticsBody({ p, cfg }) {
  const trend = smoothPath(ANA_TREND, 0.2);
  const end = ANA_TREND[ANA_TREND.length - 1];
  return (
    <PanelFrame p={p} cfg={cfg}>
      <text x="18" y="77" className="nv-d" fontSize="26" fontWeight="600" letterSpacing="-0.6" fill="#F6F3FF">
        +38.4%
      </text>
      <path d="M 20.5 89.5 L 24 84 L 27.5 89.5 Z" fill="#C6E85C" />
      <text x="32" y="90" fontSize="9.2" fontWeight="600" fill="#C6E85C">
        12.6% QoQ
      </text>
      <text x="234" y="90" textAnchor="end" className="nv-m" fontSize="7.4" letterSpacing="0.9" fill="#8B84AA">
        LAST 10 WKS
      </text>

      {/* chart grid */}
      <g stroke="#FFFFFF" strokeOpacity="0.07" strokeDasharray="2 5">
        <path d="M 16 118 H 236" />
        <path d="M 16 135 H 236" />
      </g>
      <path d="M 16 152.5 H 236" stroke="#FFFFFF" strokeOpacity="0.1" />

      {/* bars */}
      {ANA_BARS.map((h, i) => {
        const x = 22 + i * 22;
        const hot = i === ANA_HOT;
        return (
          <g key={i}>
            <rect
              x={x}
              y={152 - h}
              width="12"
              height={h}
              rx="3.5"
              fill={hot ? `url(#${p}-barHot)` : `url(#${p}-bar)`}
              className={hot ? 'nv-bar-glow' : undefined}
            />
            {hot && (
              <rect
                x={x}
                y={152 - h}
                width="12"
                height={h}
                rx="3.5"
                fill="none"
                stroke="#ECFFA8"
                strokeOpacity="0.6"
                strokeWidth="0.8"
              />
            )}
          </g>
        );
      })}

      {/* trend line */}
      <path
        d={trend}
        fill="none"
        stroke="#C6E85C"
        strokeOpacity="0.4"
        strokeWidth="4"
        strokeLinecap="round"
        filter={`url(#${p}-blur3)`}
      />
      <path d={trend} fill="none" stroke={`url(#${p}-trend)`} strokeWidth="1.9" strokeLinecap="round" />
      <circle cx={end[0]} cy={end[1]} r="7" fill="#C6E85C" fillOpacity="0.22" className="nv-pulse" />
      <circle cx={end[0]} cy={end[1]} r="3" fill="#E7FF9A" stroke="#101405" strokeWidth="1" />

      {/* KPI row */}
      <text x="18" y="173" className="nv-m" fontSize="7.2" letterSpacing="1" fill="#8B84AA">
        AUTOMATED
      </text>
      <text x="18" y="190" className="nv-d" fontSize="13.5" fontWeight="600" fill="#F2EFFF">
        312 hrs
      </text>
      <text x="204" y="173" textAnchor="end" className="nv-m" fontSize="7.2" letterSpacing="1" fill="#8B84AA">
        ACTIVE FLOWS
      </text>
      <text x="204" y="190" textAnchor="end" className="nv-d" fontSize="13.5" fontWeight="600" fill="#F2EFFF">
        6 live
      </text>
    </PanelFrame>
  );
}

export default function NivexAIVisual() {
  const p = `nva${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <div className="nv-root">
      <svg
        className="nv-svg"
        viewBox="0 0 800 748"
        role="img"
        aria-labelledby={`${p}-title ${p}-desc`}
      >
        <title id={`${p}-title`}>The Nivex AI ecosystem</title>
        <desc id={`${p}-desc`}>
          The lime Nivex Labs brain mark on a violet medallion, hovering above a levitating
          three-tier core connected by glowing paths to glass panels for integrations, an AI
          support agent, invoice automation and live analytics.
        </desc>

        <Defs p={p} clip={N_PANELS} />
        <Backdrop p={p} />
        <CoreScene p={p} />
        <Connections p={p} />

        {/* Integrations — top left */}
        <g className="nv-in" style={{ '--nv-d': '0.4s' }}>
          <g transform="translate(14 70) rotate(-2.2 125 82)">
            <g
              className="nv-float"
              style={{ '--nv-float-dur': '10s', '--nv-float-delay': '-2s', '--nv-float-amp': '6px' }}
            >
              <IntegrationsBody p={p} cfg={N_PANELS.int} />
            </g>
          </g>
        </g>

        {/* AI Agent — top right */}
        <g className="nv-in" style={{ '--nv-d': '0.48s' }}>
          <g transform="translate(536 44) rotate(1.8 126 102)">
            <g
              className="nv-float"
              style={{ '--nv-float-dur': '11s', '--nv-float-delay': '-6s', '--nv-float-amp': '6px' }}
            >
              <AgentBody p={p} cfg={N_PANELS.agent} />
            </g>
          </g>
        </g>

        {/* Automation — bottom left */}
        <g className="nv-in" style={{ '--nv-d': '0.56s' }}>
          <g transform="translate(10 474) rotate(-1.6 124 95)">
            <g
              className="nv-float"
              style={{ '--nv-float-dur': '9.4s', '--nv-float-delay': '-4s', '--nv-float-amp': '5px' }}
            >
              <AutomationBody p={p} cfg={N_PANELS.auto} />
            </g>
          </g>
        </g>

        {/* Analytics — bottom right */}
        <g className="nv-in" style={{ '--nv-d': '0.64s' }}>
          <g transform="translate(536 504) rotate(2 126 102)">
            <g
              className="nv-float"
              style={{ '--nv-float-dur': '10.6s', '--nv-float-delay': '-7.5s', '--nv-float-amp': '6px' }}
            >
              <AnalyticsBody p={p} cfg={N_PANELS.ana} />
            </g>
          </g>
        </g>

        <g className="nv-in" style={{ '--nv-d': '0.72s' }}>
          {PORTS.map((pt) => (
            <Port key={`${pt.x}-${pt.y}`} p={p} x={pt.x} y={pt.y} delay={pt.delay} />
          ))}
        </g>
      </svg>
    </div>
  );
}
