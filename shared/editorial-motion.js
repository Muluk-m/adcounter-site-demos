/* Editorial (direction 4) motion only. Other demos do not import this. */
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function point(el, root) {
  const a = el.getBoundingClientRect();
  const b = root.getBoundingClientRect();
  return {
    left: a.left - b.left,
    top: a.top - b.top,
    right: a.right - b.left,
    bottom: a.bottom - b.top,
    cx: a.left - b.left + a.width / 2,
    cy: a.top - b.top + a.height / 2,
    w: a.width,
    h: a.height,
  };
}

function curveH(start, end) {
  const midX = (start.x + end.x) / 2;
  return `M ${start.x} ${start.y} C ${midX} ${start.y}, ${midX} ${end.y}, ${end.x} ${end.y}`;
}

function ensureSvg(root, cls) {
  let svg = root.querySelector(`svg.${cls}`);
  if (!svg) {
    svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.classList.add(cls);
    svg.setAttribute("aria-hidden", "true");
    root.prepend(svg);
  }
  return svg;
}

function addMarker(svg, id, color) {
  let defs = svg.querySelector("defs");
  if (!defs) {
    defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    svg.appendChild(defs);
  }
  if (svg.querySelector(`#${id}`)) return;
  const m = document.createElementNS("http://www.w3.org/2000/svg", "marker");
  m.setAttribute("id", id);
  m.setAttribute("viewBox", "0 0 8 8");
  m.setAttribute("refX", "7");
  m.setAttribute("refY", "4");
  m.setAttribute("markerWidth", "6");
  m.setAttribute("markerHeight", "6");
  m.setAttribute("orient", "auto");
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M 0 0.6 L 7 4 L 0 7.4 Z");
  p.setAttribute("fill", color);
  m.appendChild(p);
  defs.appendChild(m);
}

function animateDot(path, { duration, delay, className, radius, onArrive, dim }) {
  const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  c.setAttribute("r", String(radius ?? 3));
  c.setAttribute("class", className || "dot");
  c.setAttribute("opacity", "0");
  path.parentNode.appendChild(c);
  const len = path.getTotalLength();
  const startAt = performance.now() + delay;
  const step = (now) => {
    if (!c.isConnected) return;
    const t = ((now - startAt) % duration) / duration;
    if (t >= 0) {
      const pt = path.getPointAtLength(Math.max(0, Math.min(1, t)) * len);
      c.setAttribute("cx", String(pt.x));
      c.setAttribute("cy", String(pt.y));
      const fade = t < 0.06 || t > 0.94 ? 0.15 : dim ? 0.4 : 1;
      c.setAttribute("opacity", String(fade));
      if (onArrive && t > 0.9 && t < 0.96) onArrive();
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  return c;
}

function lightRow(account) {
  if (!account) return;
  const row = document.querySelector(`.flow .rows li[data-account="${account}"]`);
  if (!row) return;
  row.classList.add("is-lit");
  clearTimeout(row._litTimer);
  row._litTimer = setTimeout(() => row.classList.remove("is-lit"), 700);
}

function mountEditorialFlow() {
  const root = document.querySelector(".flow[data-engine='editorial']");
  if (!root) return;
  const sources = [...root.querySelectorAll(".flow-col .node")];
  const hub = root.querySelector(".node.hub");
  const dest = root.querySelector(".node.dest, :scope > .product");
  if (!hub || !sources.length) return;

  const svg = ensureSvg(root, "flow-lines");

  const draw = () => {
    const r = root.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${r.width} ${r.height}`);
    svg.replaceChildren();
    addMarker(svg, "ed-arrow", "rgba(11,104,186,.7)");
    addMarker(svg, "ed-arrow-dim", "rgba(11,104,186,.28)");

    const h = point(hub, root);
    const stacked = sources.every((src) => point(src, root).bottom <= h.top + 16);

    const tracks = [];
    if (stacked) {
      const maxRight = Math.max(...sources.map((s) => point(s, root).right));
      const railX = Math.min(r.width - 8, maxRight + 16);
      const dockX = Math.min(h.right - 28, railX - 8);
      const dockY = h.top;
      sources.forEach((src) => {
        const s = point(src, root);
        const start = { x: s.right, y: s.cy };
        const d = `M ${start.x} ${start.y} L ${railX} ${start.y} L ${railX} ${dockY - 18} C ${railX} ${dockY - 2}, ${dockX} ${dockY - 16}, ${dockX} ${dockY + 1}`;
        const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
        p.setAttribute("d", d);
        p.setAttribute("class", trackClass(src));
        p.setAttribute("marker-end", markerFor(src));
        svg.appendChild(p);
        tracks.push({ path: p, src });
      });
    } else {
      sources.forEach((src, i) => {
        const s = point(src, root);
        const t = sources.length === 1 ? 0.5 : i / (sources.length - 1);
        const start = { x: s.right, y: s.cy };
        const end = { x: h.left, y: h.top + h.h * (0.2 + t * 0.6) };
        const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
        p.setAttribute("d", curveH(start, end));
        p.setAttribute("class", trackClass(src));
        p.setAttribute("marker-end", markerFor(src));
        svg.appendChild(p);
        tracks.push({ path: p, src });
      });
    }

    if (dest) {
      const d = point(dest, root);
      const metrics = dest.querySelector(".metrics");
      const endY = metrics ? point(metrics, root).cy : d.cy;
      const start = stacked ? { x: h.cx, y: h.bottom } : { x: h.right, y: h.cy };
      const end = stacked ? { x: d.cx, y: d.top } : { x: d.left, y: endY };
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      if (stacked) {
        const midY = (start.y + end.y) / 2;
        p.setAttribute("d", `M ${start.x} ${start.y} C ${start.x} ${midY}, ${end.x} ${midY}, ${end.x} ${end.y}`);
      } else {
        p.setAttribute("d", curveH(start, end));
      }
      p.setAttribute("class", "track");
      p.setAttribute("marker-end", "url(#ed-arrow)");
      svg.appendChild(p);
      tracks.push({ path: p, src: null, dest: true });
    }

    if (reduced) return;

    tracks.forEach((item, i) => {
      const off = item.src && item.src.classList.contains("is-off");
      const empty = item.src && item.src.classList.contains("is-empty");
      if (empty) return;
      const n = item.dest ? 3 : off ? 1 : 2;
      const account = item.src?.dataset.account;
      for (let k = 0; k < n; k++) {
        const dur = 2400 + i * 160;
        animateDot(item.path, {
          duration: dur,
          delay: k * (dur / n) + i * 140,
          radius: off ? 2.4 : 3,
          dim: off,
          onArrive: item.dest
            ? undefined
            : () => { if (!off) lightRow(account); },
        });
      }
    });

    // When dest particles near the end, softly cycle the live rows
    const destTrack = tracks.find((t) => t.dest);
    if (destTrack) {
      const live = ["SEA-Shop-03", "SEA-Beauty-01"];
      let i = 0;
      animateDot(destTrack.path, {
        duration: 2600,
        delay: 400,
        radius: 3,
        onArrive: () => {
          lightRow(live[i % live.length]);
          i += 1;
        },
      });
    }
  };

  const ro = new ResizeObserver(() => draw());
  ro.observe(root);
  requestAnimationFrame(draw);
}

function trackClass(src) {
  if (src.classList.contains("is-empty")) return "track is-empty";
  if (src.classList.contains("is-off")) return "track is-dim";
  return "track";
}

function markerFor(src) {
  if (src.classList.contains("is-empty") || src.classList.contains("is-off")) return "url(#ed-arrow-dim)";
  return "url(#ed-arrow)";
}

function mountHowTrack() {
  const root = document.querySelector(".how-track");
  if (!root) return;
  const stations = [...root.querySelectorAll(".how-station")];
  if (!stations.length) return;
  const svg = ensureSvg(root, "how-lines");

  const draw = () => {
    const r = root.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${r.width} ${r.height}`);
    svg.replaceChildren();
    addMarker(svg, "how-arrow", "rgba(11,104,186,.65)");
    const anchors = stations.map((st) => {
      const mini = st.querySelector(".mini") || st;
      return point(mini, root);
    });
    const stacked = anchors.length > 1 && anchors[1].cx - anchors[0].cx < 40;
    const y = anchors.reduce((s, a) => s + a.cy, 0) / anchors.length;

    const dock = (x, y) => {
      const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c.setAttribute("cx", String(x));
      c.setAttribute("cy", String(y));
      c.setAttribute("r", "2.4");
      c.setAttribute("class", "dock");
      svg.appendChild(c);
    };

    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    if (stacked) {
      const x = Math.min(...anchors.map((a) => a.left)) - 18;
      const ticks = [];
      anchors.forEach((a, i) => {
        ticks.push(`M ${x} ${a.cy} L ${a.left} ${a.cy}`);
        dock(a.left, a.cy);
      });
      p.setAttribute("d", `M ${x} ${anchors[0].cy} L ${x} ${anchors[anchors.length - 1].cy} ${ticks.join(" ")}`);
    } else {
      // One straight rail at mini mid-height, edge to edge, ending at the last card.
      p.setAttribute("d", `M ${anchors[0].right} ${y} L ${anchors[anchors.length - 1].left} ${y}`);
      anchors.forEach((a, i) => {
        if (i > 0) dock(a.left, y);
        if (i < anchors.length - 1) dock(a.right, y);
      });
    }
    p.setAttribute("class", "track");
    p.setAttribute("marker-end", "url(#how-arrow)");
    svg.appendChild(p);

    if (reduced) {
      stations.forEach((s) => s.classList.add("is-current"));
      return;
    }
    animateDot(p, { duration: 5200, delay: 0, radius: 3.4 });
  };

  const ro = new ResizeObserver(() => draw());
  ro.observe(root);
  requestAnimationFrame(draw);

  if (reduced) return;
  let i = 0;
  const tick = () => {
    stations.forEach((s, n) => s.classList.toggle("is-current", n === i));
    i = (i + 1) % stations.length;
  };
  tick();
  setInterval(tick, 1800);
}

function mountTrustScan() {
  const rows = [...document.querySelectorAll(".ads-fragment .scan-row")];
  if (!rows.length || reduced) return;
  let i = 0;
  const tick = () => {
    rows.forEach((r, n) => r.classList.toggle("is-scanning", n === i));
    i = (i + 1) % rows.length;
  };
  tick();
  setInterval(tick, 1300);
}

function mountRolesFlow() {
  const root = document.querySelector(".role-stage");
  if (!root) return;
  const from = root.querySelector(".role-scene.is-delivery .role-mini");
  const to = root.querySelector(".role-scene.is-advertiser .role-mini");
  if (!from || !to) return;
  const svg = ensureSvg(root, "role-lines");

  const draw = () => {
    const r = root.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${r.width} ${r.height}`);
    svg.replaceChildren();
    addMarker(svg, "role-arrow", "rgba(11,104,186,.65)");
    const a = point(from, root);
    const b = point(to, root);
    const stacked = Math.abs(a.cx - b.cx) < 48;
    let d, endPt, startPt;
    if (stacked) {
      const fromScene = from.closest(".role-scene") || from;
      const toScene = to.closest(".role-scene") || to;
      const fs = point(fromScene, root);
      const ts = point(toScene, root);
      startPt = { x: fs.cx, y: fs.top };
      endPt = { x: ts.cx, y: ts.bottom };
      d = `M ${startPt.x} ${startPt.y} L ${endPt.x} ${endPt.y}`;
    } else {
      // 投放方 (right) → 项目方 (left), at the shared miniature midline.
      const y = (a.cy + b.cy) / 2;
      startPt = { x: a.left, y };
      endPt = { x: b.right, y };
      d = `M ${startPt.x} ${startPt.y} L ${endPt.x} ${endPt.y}`;
    }
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", d);
    p.setAttribute("class", "track");
    p.setAttribute("marker-end", "url(#role-arrow)");
    svg.appendChild(p);
    const dock = (pt) => {
      const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c.setAttribute("cx", String(pt.x));
      c.setAttribute("cy", String(pt.y));
      c.setAttribute("r", "2.6");
      c.setAttribute("class", "dock");
      svg.appendChild(c);
    };
    dock(startPt);
    dock(endPt);
    if (reduced) return;
    animateDot(p, { duration: 2600, delay: 0, radius: 3.6 });
    animateDot(p, { duration: 2600, delay: 1300, radius: 3.6 });
  };

  const ro = new ResizeObserver(() => draw());
  ro.observe(root);
  requestAnimationFrame(draw);
}

export function initEditorialMotion() {
  if (document.documentElement.dataset.theme !== "editorial") return;
  mountEditorialFlow();
  mountHowTrack();
  mountTrustScan();
  mountRolesFlow();
}
