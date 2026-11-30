/* AD Counter site demos — motion. CSS + vanilla JS. */

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function ready(fn) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
  else fn();
}

async function inlineLogos() {
  try {
    const src = new URL("logo-badge.svg", import.meta.url).href;
    const svg = await fetch(src).then((r) => r.text());
    document.querySelectorAll('img[src*="logo-badge"]').forEach((img) => {
      const wrap = document.createElement("span");
      wrap.className = "logo-mark";
      const w = parseInt(img.getAttribute("width") || "28", 10);
      if (w >= 48) wrap.classList.add("logo-xl");
      else if (w >= 36) wrap.classList.add("logo-lg");
      wrap.innerHTML = svg;
      const el = wrap.querySelector("svg");
      if (el) {
        el.removeAttribute("width");
        el.removeAttribute("height");
        el.setAttribute("aria-hidden", "true");
      }
      img.replaceWith(wrap);
    });
  } catch (_) {
    /* keep img fallback */
  }
}

function tagReveals() {
  const hero = document.querySelector(".hero-copy, .hero .wrap, .hero");
  if (hero) {
    hero.querySelectorAll("h1, .lede, .hero-actions, .badge, .rule").forEach((el, i) => {
      el.classList.add("reveal");
      el.style.setProperty("--d", `${80 + i * 90}ms`);
    });
  }
  document.querySelectorAll(".flow .node, .flow .arrow, .n8, .wire").forEach((el, i) => {
    el.classList.add("reveal");
    el.style.setProperty("--d", `${220 + i * 80}ms`);
  });
  document.querySelectorAll(".product, .mega, .accounts").forEach((el) => {
    el.classList.add("reveal");
    el.style.setProperty("--d", "160ms");
  });
  document.querySelectorAll(".section").forEach((sec) => {
    const bits = sec.querySelectorAll(".kicker, h2, .lede, .point, .step, .role, .trust-list, .trust-icon, .close-inner > *, .how-station, .trust-pane, .role-scene");
    bits.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.setProperty("--d", `${i * 70}ms`);
    });
  });
}

function observeReveals() {
  const nodes = document.querySelectorAll(".reveal");
  if (reduced) {
    nodes.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
  );
  nodes.forEach((el) => io.observe(el));
  // Hero is already in view on load
  requestAnimationFrame(() => {
    document.querySelectorAll(".hero .reveal").forEach((el) => el.classList.add("is-in"));
  });
}

function parseNumber(text) {
  const t = (text || "").trim().replace(/,/g, "");
  if (t === "—" || t === "-" || t === "") return null;
  const m = t.match(/-?\d+(?:\.\d+)?/);
  if (!m) return null;
  const decimals = (m[0].split(".")[1] || "").length;
  return { value: Number(m[0]), decimals, prefix: t.slice(0, t.indexOf(m[0])), suffix: t.slice(t.indexOf(m[0]) + m[0].length) };
}

function formatNumber(n, decimals) {
  const fixed = n.toFixed(decimals);
  const [a, b] = fixed.split(".");
  const withCommas = a.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return b != null ? `${withCommas}.${b}` : withCommas;
}

function countUp(el, parsed, duration) {
  const start = performance.now();
  el.classList.add("is-counting");
  const tick = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = parsed.prefix + formatNumber(parsed.value * eased, parsed.decimals) + parsed.suffix;
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = parsed.prefix + formatNumber(parsed.value, parsed.decimals) + parsed.suffix;
  };
  requestAnimationFrame(tick);
}

function observeCounts() {
  const targets = [
    ...document.querySelectorAll(".metrics dd.num, .mega, .accounts .num, .flow .node .s.num, .n8 .s.num"),
  ];
  const run = (el) => {
    if (el.dataset.counted) return;
    const parsed = parseNumber(el.textContent);
    if (!parsed || parsed.value === 0) return;
    el.dataset.counted = "1";
    if (reduced) return;
    const dur = el.classList.contains("mega") ? 1400 : 900;
    el.textContent = parsed.prefix + formatNumber(0, parsed.decimals) + parsed.suffix;
    countUp(el, parsed, dur);
  };
  if (reduced) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          run(e.target);
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.4 },
  );
  targets.forEach((el) => io.observe(el));
}

function navScroll() {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function spotlight() {
  if (reduced) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const theme = document.documentElement.dataset.theme;
  if (theme !== "product" && theme !== "metrics") return;
  const spot = document.createElement("div");
  spot.className = "spot";
  document.body.appendChild(spot);
  let x = window.innerWidth / 2;
  let y = window.innerHeight * 0.4;
  let tx = x;
  let ty = y;
  window.addEventListener(
    "pointermove",
    (e) => {
      tx = e.clientX;
      ty = e.clientY;
    },
    { passive: true },
  );
  const loop = () => {
    x += (tx - x) * 0.12;
    y += (ty - y) * 0.12;
    spot.style.setProperty("--sx", `${x}px`);
    spot.style.setProperty("--sy", `${y}px`);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

function pointOf(el, root) {
  const a = el.getBoundingClientRect();
  const b = root.getBoundingClientRect();
  return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2 };
}

function edgePoint(from, to, el, root) {
  const a = el.getBoundingClientRect();
  const b = root.getBoundingClientRect();
  const cx = a.left - b.left + a.width / 2;
  const cy = a.top - b.top + a.height / 2;
  const dx = to.x - from.x || 1;
  const towardRight = dx > 0;
  return {
    x: towardRight ? a.right - b.left : a.left - b.left,
    y: cy,
  };
}

function mountFlow(root, sources, hub, dest) {
  if (reduced || !root || !hub) return;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.classList.add("flow-lines");
  svg.setAttribute("aria-hidden", "true");
  root.appendChild(svg);

  const draw = () => {
    const r = root.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${r.width} ${r.height}`);
    svg.replaceChildren();
    const h = pointOf(hub, root);
    const d = dest ? pointOf(dest, root) : null;
    const paths = [];
    const stacked = sources.length > 0 && sources.every((src) => {
      const sr = src.getBoundingClientRect();
      const hr = hub.getBoundingClientRect();
      return sr.bottom <= hr.top + 12;
    });
    const curveH = (start, end) => {
      const midX = (start.x + end.x) / 2;
      return `M ${start.x} ${start.y} C ${midX} ${start.y}, ${midX} ${end.y}, ${end.x} ${end.y}`;
    };
    const curveV = (start, end) => {
      const midY = (start.y + end.y) / 2;
      return `M ${start.x} ${start.y} C ${start.x} ${midY}, ${end.x} ${midY}, ${end.x} ${end.y}`;
    };
    if (stacked) {
      const railX = Math.min(
        r.width - 8,
        Math.max(...sources.map((src) => src.getBoundingClientRect().right - r.left)) + 18,
      );
      const hubTop = { x: h.x, y: hub.getBoundingClientRect().top - r.top };
      sources.forEach((src) => {
        const sr = src.getBoundingClientRect();
        const start = { x: sr.right - r.left, y: sr.top - r.top + sr.height / 2 };
        const via = { x: railX, y: start.y };
        const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
        p.setAttribute(
          "d",
          `M ${start.x} ${start.y} L ${via.x} ${via.y} L ${via.x} ${hubTop.y - 20} Q ${via.x} ${hubTop.y}, ${hubTop.x} ${hubTop.y}`,
        );
        p.setAttribute("class", "track");
        svg.appendChild(p);
        paths.push(p);
      });
    } else {
      sources.forEach((src) => {
        const sr = src.getBoundingClientRect();
        const start = { x: sr.right - r.left, y: sr.top - r.top + sr.height / 2 };
        const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
        p.setAttribute("d", curveH(start, { x: h.x, y: h.y }));
        p.setAttribute("class", "track");
        svg.appendChild(p);
        paths.push(p);
      });
    }
    if (d && dest) {
      const hr = hub.getBoundingClientRect();
      const dr = dest.getBoundingClientRect();
      const start = stacked
        ? { x: h.x, y: hr.bottom - r.top }
        : { x: hr.right - r.left, y: h.y };
      const end = stacked
        ? { x: dr.left - r.left + dr.width / 2, y: dr.top - r.top }
        : { x: dr.left - r.left, y: d.y };
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", stacked ? curveV(start, end) : curveH(start, end));
      p.setAttribute("class", "track");
      svg.appendChild(p);
      paths.push(p);
    }
    paths.forEach((p, i) => {
      const len = p.getTotalLength();
      const n = i === paths.length - 1 && d ? 3 : 2;
      for (let k = 0; k < n; k++) {
        const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        c.setAttribute("r", "3.2");
        c.setAttribute("class", "dot");
        svg.appendChild(c);
        const dur = 2200 + i * 180;
        const delay = k * (dur / n) + i * 160;
        const startAt = performance.now() + delay;
        const step = (now) => {
          if (!c.isConnected) return;
          const t = ((now - startAt) % dur) / dur;
          if (t >= 0) {
            const pt = p.getPointAtLength(Math.max(0, t) * len);
            c.setAttribute("cx", String(pt.x));
            c.setAttribute("cy", String(pt.y));
            c.setAttribute("opacity", String(t < 0.08 || t > 0.92 ? 0.2 : 1));
          }
          requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    });
  };

  const ro = new ResizeObserver(() => draw());
  ro.observe(root);
  requestAnimationFrame(draw);
}

function syncFlows() {
  const flow = document.querySelector(".flow");
  if (flow && flow.getAttribute("data-engine") !== "editorial") {
    const nodes = [...flow.querySelectorAll(".flow-col .node")];
    const hub = flow.querySelector(".node.hub");
    const dest = flow.querySelector(".node.dest, :scope > .product")
      || [...flow.querySelectorAll(":scope > .node")].find((n) => !n.classList.contains("hub"));
    mountFlow(flow, nodes, hub, dest);
  }
  const board = document.querySelector(".canvas-board");
  if (board) {
    const sources = [...board.querySelectorAll(".n8-col .n8")];
    const hub = board.querySelector(".n8-hub");
    const dest = [...board.querySelectorAll(":scope > .n8")].find((n) => !n.classList.contains("n8-hub"));
    mountFlow(board, sources, hub, dest);
  }
}

export async function initMotion() {
  navScroll();
  await inlineLogos();
  tagReveals();
  observeReveals();
  observeCounts();
  spotlight();
  syncFlows();
}
