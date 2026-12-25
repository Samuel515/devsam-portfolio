// Floating marker that stands in for the page scrollbar, for mouse users only.
// The real scrollbar is hidden in global.css under the same media query.
const EDGE = 20; // px from the right edge that reveals the marker
const MIN_LENGTH = 48;
const SLOP = 3; // px of movement before a press becomes a drag
const LINGER = 900; // ms on screen after the last scroll

function mount() {
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const strip = document.createElement("div");
  const marker = document.createElement("div");
  strip.className = "scroll-marker";
  strip.setAttribute("aria-hidden", "true");
  strip.append(marker);
  document.body.append(strip);

  const measure = () => {
    const view = root.clientHeight;
    const max = root.scrollHeight - view;
    const length = Math.max(MIN_LENGTH, (view / root.scrollHeight) * view);
    const travel = Math.max(1, view - length);
    const top = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) * travel : 0;
    return { max, length, travel, top };
  };

  const place = () => {
    const { max, length, top } = measure();
    strip.hidden = max < 1;
    marker.style.height = `${length}px`;
    marker.style.transform = `translateY(${top}px)`;
  };
  let frame = 0;
  const queuePlace = () => {
    frame ||= requestAnimationFrame(() => {
      frame = 0;
      place();
    });
  };

  // ---------- Showing and hiding ----------
  let near = false;
  let press: { y: number; grab: number; dragging: boolean } | null = null;
  let lastScroll = -Infinity;
  let timer = 0;
  const update = () => {
    clearTimeout(timer);
    const left = lastScroll + LINGER - performance.now();
    const on = near || !!press || left > 0;
    strip.classList.toggle("is-on", on);
    if (on && !near && !press) timer = window.setTimeout(update, left);
  };
  const setNear = (next: boolean) => {
    if (next === near) return;
    near = next;
    if (near) place();
    update();
  };
  const atEdge = (e: PointerEvent) =>
    e.clientX >= root.clientWidth - EDGE && e.clientX <= root.clientWidth && e.clientY >= 0 && e.clientY <= root.clientHeight;

  // ---------- Dragging and clicking ----------
  const down = (e: PointerEvent) => {
    if (e.button !== 0 || e.pointerType === "touch") return;
    const { max, length, travel, top } = measure();
    let grabbed = top;
    if (!marker.contains(e.target as Node)) {
      grabbed = Math.min(travel, Math.max(0, e.clientY - length / 2));
      window.scrollTo({ top: (grabbed / travel) * max, behavior: reduced.matches ? "instant" : "smooth" });
      place();
    }
    press = { y: e.clientY, grab: e.clientY - grabbed, dragging: false };
    strip.setPointerCapture(e.pointerId);
    strip.classList.add("is-held"); // capture ends :hover, so keep it wide from here
    update();
  };
  const move = (e: PointerEvent) => {
    if (!press) return;
    if (!press.dragging) {
      if (Math.abs(e.clientY - press.y) < SLOP) return;
      press.dragging = true;
    }
    const { max, travel } = measure();
    // "instant" also cuts short a glide that is still running.
    window.scrollTo({ top: ((e.clientY - press.grab) / travel) * max, behavior: "instant" });
    place();
  };
  const release = (e: PointerEvent) => {
    if (!press) return;
    press = null;
    strip.classList.remove("is-held");
    near = atEdge(e);
    update();
  };

  const listeners = new AbortController();
  const { signal } = listeners;
  const passive = { passive: true, signal };
  window.addEventListener("scroll", () => {
    lastScroll = performance.now();
    queuePlace();
    update();
  }, passive);
  window.addEventListener("resize", queuePlace, passive);
  window.addEventListener("pointermove", (e) => {
    // Ignore a held button, so selecting text up to the edge isn't interrupted.
    if (e.pointerType !== "touch" && !press && !e.buttons) setNear(atEdge(e));
  }, passive);
  root.addEventListener("pointerleave", () => !press && setNear(false), passive);
  strip.addEventListener("pointerdown", down, { signal });
  strip.addEventListener("pointermove", move, { signal });
  strip.addEventListener("lostpointercapture", release, { signal });
  // Keep focus and any selected text, as a real scrollbar does.
  strip.addEventListener("mousedown", (e) => e.button === 0 && e.preventDefault(), { signal });

  const resizes = new ResizeObserver(queuePlace);
  resizes.observe(document.body);
  place();

  return () => {
    listeners.abort();
    resizes.disconnect();
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    strip.remove();
  };
}

const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
let unmount: (() => void) | null = null;
const sync = () => {
  if (mouse.matches) unmount ??= mount();
  else {
    unmount?.();
    unmount = null;
  }
};
mouse.addEventListener("change", sync);
sync();
