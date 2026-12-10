"use client";

import { useEffect, useRef, useState } from "react";

// Top-down simulation of D1 driving itself around a mapped flat. The lidar
// sweep builds the map as it goes; the chair slows and stops for anything in
// its path (a person walking past, a box the visitor drops), then waits or
// finds a way around. Everything here is illustrative, not a recording.

const W = 12, H = 8; // metres
const CELL = 0.2;
const GW = W / CELL, GH = H / CELL;
const R = 0.42; // chair clearance radius
const VMAX = 0.9; // m/s (sim speed)
const SLOW = 1.5, STOP = 0.75;

type Rect = [number, number, number, number]; // x0,y0,x1,y1
type Box = { x: number; y: number };
type Person = { x: number; y: number; vx: number; vy: number; left: number };
type Goal = { key: string; label: string; x: number; y: number };

const WALLS: Rect[] = [
  [0, 0, W, 0.12], [0, H - 0.12, W, H], [0, 0, 0.12, H], [W - 0.12, 0, W, H],
  // wall between living room and the two rooms on the right, with two doorways
  [7, 0, 7.12, 1.3], [7, 2.7, 7.12, 5.3], [7, 6.7, 7.12, H],
  // wall between kitchen and bedroom
  [7, 3.94, W, 4.06],
];
const FURNITURE: Rect[] = [
  [0.4, 5.9, 3.6, 7.5], // sofa
  [3.4, 1.9, 5.0, 3.1], // table
  [11.1, 0.4, 11.85, 3.6], // kitchen counter
  [9.9, 5.4, 11.85, 7.85], // bed
];
const GOALS: Goal[] = [
  { key: "kitchen", label: "Kitchen", x: 9.4, y: 2.0 },
  { key: "bedroom", label: "Bedroom", x: 8.6, y: 6.0 },
  { key: "living", label: "Living room", x: 1.8, y: 2.0 },
];
const LABELS: [string, number, number][] = [["Living room", 3.5, 4.4], ["Kitchen", 9.4, 3.4], ["Bedroom", 8.4, 7.5]];

const inRect = (x: number, y: number, r: Rect, pad = 0) => x > r[0] - pad && x < r[2] + pad && y > r[1] - pad && y < r[3] + pad;
const STATIC = [...WALLS, ...FURNITURE];
const BOX = 0.3; // half-size

function solidAt(x: number, y: number, boxes: Box[], people: Person[]) {
  if (x <= 0 || y <= 0 || x >= W || y >= H) return true;
  for (const r of STATIC) if (inRect(x, y, r)) return true;
  for (const b of boxes) if (Math.abs(x - b.x) < BOX && Math.abs(y - b.y) < BOX) return true;
  for (const p of people) if ((x - p.x) ** 2 + (y - p.y) ** 2 < 0.09) return true;
  return false;
}

function blockedGrid(boxes: Box[]) {
  const g = new Uint8Array(GW * GH);
  for (let j = 0; j < GH; j++)
    for (let i = 0; i < GW; i++) {
      const x = (i + 0.5) * CELL, y = (j + 0.5) * CELL;
      let b = x < R || y < R || x > W - R || y > H - R;
      if (!b) for (const r of STATIC) if (inRect(x, y, r, R)) { b = true; break; }
      if (!b) for (const bx of boxes) if (Math.abs(x - bx.x) < BOX + R && Math.abs(y - bx.y) < BOX + R) { b = true; break; }
      g[j * GW + i] = b ? 1 : 0;
    }
  return g;
}

function lineFree(g: Uint8Array, ax: number, ay: number, bx: number, by: number) {
  const n = Math.ceil(Math.hypot(bx - ax, by - ay) / (CELL / 2));
  for (let k = 0; k <= n; k++) {
    const x = ax + ((bx - ax) * k) / n, y = ay + ((by - ay) * k) / n;
    const i = Math.floor(x / CELL), j = Math.floor(y / CELL);
    if (i < 0 || j < 0 || i >= GW || j >= GH || g[j * GW + i]) return false;
  }
  return true;
}

function plan(sx: number, sy: number, gx: number, gy: number, boxes: Box[]): [number, number][] | null {
  const g = blockedGrid(boxes);
  const si = Math.floor(sx / CELL) + Math.floor(sy / CELL) * GW;
  const gi = Math.floor(gx / CELL) + Math.floor(gy / CELL) * GW;
  g[si] = 0;
  if (g[gi]) return null;
  const cost = new Float32Array(GW * GH).fill(Infinity);
  const prev = new Int32Array(GW * GH).fill(-1);
  const open: number[] = [si];
  cost[si] = 0;
  const h = (k: number) => Math.hypot((k % GW) - (gi % GW), Math.floor(k / GW) - Math.floor(gi / GW));
  const closed = new Uint8Array(GW * GH);
  while (open.length) {
    let bi = 0;
    for (let k = 1; k < open.length; k++) if (cost[open[k]] + h(open[k]) < cost[open[bi]] + h(open[bi])) bi = k;
    const c = open.splice(bi, 1)[0];
    if (c === gi) break;
    if (closed[c]) continue;
    closed[c] = 1;
    const ci = c % GW, cj = Math.floor(c / GW);
    for (let dj = -1; dj <= 1; dj++)
      for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue;
        const ni = ci + di, nj = cj + dj;
        if (ni < 0 || nj < 0 || ni >= GW || nj >= GH) continue;
        const n = nj * GW + ni;
        if (g[n] || closed[n]) continue;
        if (di && dj && (g[cj * GW + ni] || g[nj * GW + ci])) continue;
        const nc = cost[c] + (di && dj ? Math.SQRT2 : 1);
        if (nc < cost[n]) { cost[n] = nc; prev[n] = c; open.push(n); }
      }
  }
  if (prev[gi] < 0) return null;
  const cells: [number, number][] = [];
  for (let k = gi; k >= 0; k = prev[k]) cells.unshift([((k % GW) + 0.5) * CELL, (Math.floor(k / GW) + 0.5) * CELL]);
  cells[cells.length - 1] = [gx, gy];
  // shortcut: keep only the points needed for straight, clear segments
  const out: [number, number][] = [[sx, sy]];
  let a = 0;
  while (a < cells.length - 1) {
    let b = cells.length - 1;
    while (b > a + 1 && !lineFree(g, out[out.length - 1][0], out[out.length - 1][1], cells[b][0], cells[b][1])) b--;
    out.push(cells[b]);
    a = b;
  }
  return out;
}

export default function D1NavSim() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState("Mapping the flat. Heading to the kitchen.");
  const [goalKey, setGoalKey] = useState("kitchen");
  const api = useRef<{ go: (k: string) => void; person: () => boolean } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let raf = 0, visible = false, lastT = 0;
    const s = {
      x: 1.8, y: 2.0, th: 0, v: 0,
      goal: GOALS[0], path: [] as [number, number][], wp: 1,
      boxes: [] as Box[], people: [] as Person[],
      mapped: new Uint8Array(GW * GH),
      mode: "drive" as "drive" | "wait" | "arrived" | "stuck",
      waitT: 0, blockedBy: "" as "" | "box" | "person",
      autoPerson: true, autoNext: 0, msg: "",
    };
    const say = (m: string) => { if (m !== s.msg) { s.msg = m; setStatus(m); } };

    const replan = () => {
      const p = plan(s.x, s.y, s.goal.x, s.goal.y, s.boxes);
      if (!p) { s.mode = "stuck"; s.path = []; say("No clear way through. Waiting for the path to clear."); return false; }
      s.path = p; s.wp = 1; s.mode = "drive";
      return true;
    };
    const go = (k: string) => {
      s.goal = GOALS.find((g) => g.key === k)!;
      setGoalKey(k);
      s.autoNext = 0;
      if (replan()) say(`Driving to the ${s.goal.label.toLowerCase()}.`);
    };
    const freeAt = (x: number, y: number) => x > 0.4 && y > 0.4 && x < W - 0.4 && y < H - 0.4 && !STATIC.some((r) => inRect(x, y, r, 0.3));
    // Someone steps across the route a couple of metres ahead, from whichever side is open.
    const person = () => {
      if (s.mode !== "drive" || s.wp >= s.path.length) return false;
      for (const ahead of [2.2, 1.8, 2.6, 1.5]) {
        let ax = s.x, ay = s.y, left = ahead, k = s.wp;
        while (k < s.path.length && left > 0) {
          const [bx, by] = s.path[k];
          const d = Math.hypot(bx - ax, by - ay);
          if (d >= left) { ax += ((bx - ax) * left) / d; ay += ((by - ay) * left) / d; left = 0; break; }
          left -= d; ax = bx; ay = by; k++;
        }
        if (left > 0) continue;
        const [tx, ty] = s.path[Math.min(k, s.path.length - 1)];
        const hd = Math.atan2(ty - ay, tx - ax);
        const nx = -Math.sin(hd), ny = Math.cos(hd);
        for (const side of [1, -1]) {
          const sx = ax + nx * side * 1.3, sy = ay + ny * side * 1.3;
          const ex = ax - nx * side * 1.3, ey = ay - ny * side * 1.3;
          if (freeAt(sx, sy) && freeAt(ax, ay) && freeAt(ex, ey) && freeAt((sx + ax) / 2, (sy + ay) / 2) && freeAt((ex + ax) / 2, (ey + ay) / 2)) {
            s.people.push({ x: sx, y: sy, vx: -nx * side * 0.55, vy: -ny * side * 0.55, left: 2.6 });
            return true;
          }
        }
      }
      return false;
    };
    api.current = { go, person };
    replan();

    const resize = () => {
      const w = canvas.clientWidth, dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(((w * H) / W) * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const onClick = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * W, y = ((e.clientY - r.top) / r.height) * H;
      const hit = s.boxes.findIndex((b) => Math.abs(x - b.x) < BOX + 0.1 && Math.abs(y - b.y) < BOX + 0.1);
      if (hit >= 0) { s.boxes.splice(hit, 1); if (s.mode === "stuck") replan(); return; }
      if (Math.hypot(x - s.x, y - s.y) < 1.0) return;
      for (const rr of STATIC) if (inRect(x, y, rr, BOX)) return;
      if (s.boxes.length >= 5) s.boxes.shift();
      s.boxes.push({ x, y });
    };
    canvas.addEventListener("click", onClick);

    const rayHit = (a: number, max = 5) => {
      const dx = Math.cos(a), dy = Math.sin(a);
      for (let d = 0.3; d < max; d += 0.05) {
        const x = s.x + dx * d, y = s.y + dy * d;
        if (solidAt(x, y, s.boxes, s.people)) return d;
      }
      return max;
    };

    // distance to the nearest thing in the corridor the chair is about to drive through
    const aheadClear = () => {
      let best = Infinity;
      let by = "" as "" | "box" | "person";
      // look along the way the chair is about to go (towards the next waypoint)
      const wpt = s.path[Math.min(s.wp, s.path.length - 1)];
      const a = wpt ? Math.atan2(wpt[1] - s.y, wpt[0] - s.x) : s.th;
      const hx = Math.cos(a), hy = Math.sin(a);
      const test = (ox: number, oy: number, rad: number, kind: "box" | "person") => {
        const rx = ox - s.x, ry = oy - s.y;
        const along = rx * hx + ry * hy, side = Math.abs(-rx * hy + ry * hx);
        if (along > 0 && side < R + rad + 0.1) { const d = along - rad; if (d < best) { best = d; by = kind; } }
      };
      s.boxes.forEach((b) => test(b.x, b.y, BOX, "box"));
      s.people.forEach((p) => test(p.x, p.y, 0.3, "person"));
      return { d: best, by: by as "" | "box" | "person" };
    };

    let scanPhase = 0;
    const step = (dt: number) => {
      // people walk across, then leave
      s.people.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.left -= Math.hypot(p.vx, p.vy) * dt; });
      s.people = s.people.filter((p) => p.left > 0);

      // lidar sweep builds the map
      scanPhase += dt * 6;
      for (let k = 0; k < 24; k++) {
        const a = scanPhase + (k / 24) * Math.PI * 2;
        const d = rayHit(a);
        if (d < 5) {
          const i = Math.floor((s.x + Math.cos(a) * (d + 0.03)) / CELL), j = Math.floor((s.y + Math.sin(a) * (d + 0.03)) / CELL);
          if (i >= 0 && j >= 0 && i < GW && j < GH) s.mapped[j * GW + i] = 1;
        }
      }

      if (s.mode === "arrived") {
        s.v = 0;
        s.autoNext -= dt;
        if (s.autoNext <= 0 && s.autoNext > -1) {
          const i = GOALS.findIndex((g) => g.key === s.goal.key);
          go(GOALS[(i + 1) % GOALS.length].key);
        }
        return;
      }
      if (s.mode === "stuck") { s.v = 0; s.waitT += dt; if (s.waitT > 1.5) { s.waitT = 0; replan(); } return; }

      const { d, by } = aheadClear();
      let want = VMAX;
      if (d < SLOW) want = VMAX * Math.max(0, (d - STOP) / (SLOW - STOP));

      if (s.mode === "wait") {
        s.v = Math.max(0, s.v - dt * 2.5);
        if (d > SLOW) { s.mode = "drive"; say(`Way is clear. Driving to the ${s.goal.label.toLowerCase()}.`); }
        else {
          s.waitT += dt;
          if (by === "box" && s.waitT > 1.2) {
            if (replan()) say("Found a way around. Carrying on.");
          }
        }
        return;
      }

      if (d < SLOW && d > STOP + 0.1) say(by === "person" ? "Someone ahead. Slowing down." : "Something in the way. Slowing down.");
      if (d <= STOP + 0.1) {
        s.mode = "wait"; s.waitT = 0; s.blockedBy = by;
        say(by === "person" ? "Stopped. Waiting for them to pass." : "Stopped short of the box.");
        return;
      }

      // follow the path
      const [tx, ty] = s.path[s.wp];
      const dist = Math.hypot(tx - s.x, ty - s.y);
      const ang = Math.atan2(ty - s.y, tx - s.x);
      let da = ang - s.th;
      while (da > Math.PI) da -= Math.PI * 2;
      while (da < -Math.PI) da += Math.PI * 2;
      s.th += Math.max(-2.4 * dt, Math.min(2.4 * dt, da));
      const turnFactor = Math.max(0.15, Math.cos(Math.min(Math.abs(da), Math.PI / 2)));
      const last = s.wp === s.path.length - 1;
      if (last) want = Math.min(want, Math.max(0.15, dist * 1.2));
      want *= turnFactor;
      s.v += Math.max(-dt * 2.5, Math.min(dt * 1.2, want - s.v));
      const mv = Math.min(s.v * dt, dist);
      s.x += Math.cos(s.th) * mv; s.y += Math.sin(s.th) * mv;
      if (dist < 0.08) {
        s.wp++;
        if (s.wp >= s.path.length) { s.mode = "arrived"; s.autoNext = 2.5; say(`Arrived in the ${s.goal.label.toLowerCase()}.`); return; }
      }
      // first trip: show someone stepping in front
      if (s.autoPerson && s.x > 2.6 && person()) s.autoPerson = false;
    };

    const draw = () => {
      const k = canvas.width / W;
      const P = (v: number) => v * k;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = "#fbfbfa";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      // floor plan, faint until mapped
      ctx.fillStyle = "#e9eaea";
      for (const r of STATIC) ctx.fillRect(P(r[0]), P(r[1]), P(r[2] - r[0]), P(r[3] - r[1]));
      ctx.fillStyle = "#3a3c3e";
      for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) if (s.mapped[j * GW + i]) ctx.fillRect(P(i * CELL), P(j * CELL), P(CELL) + 0.5, P(CELL) + 0.5);
      ctx.fillStyle = "#9a9da0";
      ctx.font = `${Math.max(11, P(0.34))}px ui-sans-serif, system-ui, sans-serif`;
      ctx.textAlign = "center";
      for (const [t, x, y] of LABELS) ctx.fillText(t, P(x), P(y));
      // goal
      ctx.strokeStyle = "#ff4f00"; ctx.lineWidth = Math.max(1.5, P(0.04));
      ctx.beginPath(); ctx.arc(P(s.goal.x), P(s.goal.y), P(0.28), 0, Math.PI * 2); ctx.stroke();
      // path
      if (s.path.length && s.mode !== "arrived") {
        ctx.setLineDash([P(0.12), P(0.12)]); ctx.strokeStyle = "#ff4f00aa"; ctx.lineWidth = Math.max(1, P(0.03));
        ctx.beginPath(); ctx.moveTo(P(s.x), P(s.y));
        for (let i = s.wp; i < s.path.length; i++) ctx.lineTo(P(s.path[i][0]), P(s.path[i][1]));
        ctx.stroke(); ctx.setLineDash([]);
      }
      // lidar
      ctx.strokeStyle = "rgba(255,79,0,0.13)"; ctx.lineWidth = 1;
      ctx.beginPath();
      for (let a = 0; a < 48; a++) {
        const ang = scanPhase * 0.2 + (a / 48) * Math.PI * 2, d = rayHit(ang);
        ctx.moveTo(P(s.x), P(s.y)); ctx.lineTo(P(s.x + Math.cos(ang) * d), P(s.y + Math.sin(ang) * d));
      }
      ctx.stroke();
      // boxes
      for (const b of s.boxes) {
        ctx.fillStyle = "#b98a5a"; ctx.fillRect(P(b.x - BOX), P(b.y - BOX), P(BOX * 2), P(BOX * 2));
        ctx.strokeStyle = "#8a6440"; ctx.lineWidth = 1; ctx.strokeRect(P(b.x - BOX), P(b.y - BOX), P(BOX * 2), P(BOX * 2));
      }
      // people
      for (const p of s.people) {
        ctx.fillStyle = "#18191a"; ctx.beginPath(); ctx.ellipse(P(p.x), P(p.y), P(0.26), P(0.18), Math.atan2(p.vy, p.vx) + Math.PI / 2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#5a5d60"; ctx.beginPath(); ctx.arc(P(p.x), P(p.y), P(0.11), 0, Math.PI * 2); ctx.fill();
      }
      // braking zone
      const stopping = s.mode === "wait" || s.msg.includes("Slowing");
      ctx.save(); ctx.translate(P(s.x), P(s.y)); ctx.rotate(s.th);
      ctx.fillStyle = stopping ? "rgba(255,79,0,0.22)" : "rgba(255,79,0,0.07)";
      ctx.fillRect(P(0.4), -P(R + 0.08), P(STOP + 0.2), P((R + 0.08) * 2));
      // chair
      ctx.fillStyle = "#18191a"; ctx.beginPath(); ctx.roundRect(-P(0.45), -P(0.33), P(0.9), P(0.66), P(0.12)); ctx.fill();
      ctx.fillStyle = "#ff4f00"; ctx.fillRect(P(0.12), P(0.2), P(0.22), P(0.12)); ctx.fillRect(-P(0.45), -P(0.15), P(0.12), P(0.3));
      ctx.fillStyle = "#fbfbfa"; ctx.beginPath(); ctx.moveTo(P(0.42), 0); ctx.lineTo(P(0.24), -P(0.1)); ctx.lineTo(P(0.24), P(0.1)); ctx.fill();
      ctx.restore();
    };

    const frame = (t: number) => {
      const dt = Math.min(0.05, (t - (lastT || t)) / 1000);
      lastT = t;
      if (visible) { step(dt); draw(); }
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; lastT = 0; }, { threshold: 0.2 });
    io.observe(canvas);
    draw();
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", resize); canvas.removeEventListener("click", onClick); };
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <canvas
        ref={canvasRef}
        className="aspect-[3/2] w-full cursor-crosshair rounded-xl border border-line"
        role="img"
        aria-label="Top-down view of a flat. D1 maps the rooms with its lidar, drives itself between them, and stops for people and objects in its way."
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm text-muted">Go to</span>
        {GOALS.map((g) => (
          <button
            key={g.key}
            type="button"
            onClick={() => api.current?.go(g.key)}
            aria-pressed={goalKey === g.key}
            className={`min-h-10 rounded-full border-[1.5px] px-4 text-sm font-bold ${goalKey === g.key ? "border-ink bg-ink text-white" : "border-ink text-ink"}`}
          >
            {g.label}
          </button>
        ))}
        <button type="button" onClick={() => api.current?.person()} className="min-h-10 rounded-full border-[1.5px] border-accent px-4 text-sm font-bold text-accent-ink">
          Someone walks past
        </button>
      </div>
      <p aria-live="polite" className="font-mono text-[13px] text-ink">{status}</p>
      <p className="text-[13px] text-muted">Tap the map to drop a box in the way, and tap it again to take it away. Simulation; distances and speeds are illustrative.</p>
    </div>
  );
}
