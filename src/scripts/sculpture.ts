// Every study uses the same number of closed curves, so an interrupted
// transition can start from the exact surface currently on screen.
const names = ["Flux", "Orbit", "Knot", "Ripple"];
const lines = 72;
const segments = 224;
const { sin, cos, PI } = Math;
const tau = 2 * PI;

function surface(index: number) {
  const points = new Float32Array(lines * segments * 3);
  let k = 0;
  for (let i = 0; i < lines; i++) {
    const u = (tau * i) / lines;
    for (let j = 0; j < segments; j++) {
      const t = (tau * j) / segments;
      let x: number, y: number, z: number;
      if (index === 1) {
        const a = u / 2;
        x = 1.7 * cos(t) * cos(a) - 0.73 * sin(t) * sin(a);
        y = 1.7 * cos(t) * sin(a) + 0.73 * sin(t) * cos(a);
        z = 0.9 * cos(u);
      } else if (index === 2) {
        const r = 1 + 0.41 * cos(3 * t + u);
        x = r * cos(2 * t) + 0.52 * cos(t);
        y = r * sin(2 * t) - 0.52 * sin(t);
        z = 0.6 * sin(3 * t) + 0.41 * sin(3 * t + u);
      } else {
        const r = 1 + 0.49 * cos(3 * t + u);
        x = 1.23 * r * cos(t);
        y = r * sin(t);
        z = 0.65 * sin((index === 0 ? 2 : 3) * t + 0.5) + 0.49 * sin(3 * t + u);
      }
      points[k++] = x;
      points[k++] = y;
      points[k++] = z;
    }
  }
  return points;
}

function setup(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const caption = document.querySelector<HTMLElement>(".figure-name")!;
  const motion = document.querySelector<HTMLButtonElement>("#motion")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const projection = new Float32Array(lines * segments * 2);
  let index = 0;
  let target = surface(0);
  let source = target;
  const current = target.slice();
  let progress = 1;
  let paused = reduced.matches;
  let visible = false;
  let frame = 0;
  let previous = 0;
  let time = 0;
  let pointerX = 0,
    pointerY = 0,
    offsetX = 0,
    offsetY = 0;
  let width = 0,
    height = 0;
  let color = "";

  function paint() {
    const tilt = 1.2 + 0.14 * sin(time * 0.54) + offsetY;
    const spin = -0.27 + 0.1 * sin(time * 0.38) + offsetX;
    const twist = 0.24 * sin(time * 0.45);
    const ct = cos(tilt),
      st = sin(tilt),
      cs = cos(spin),
      ss = sin(spin);
    const cw = cos(twist),
      sw = sin(twist);
    const mix = progress * progress * (3 - 2 * progress);
    let minX = Infinity,
      maxX = -Infinity,
      minY = Infinity,
      maxY = -Infinity;
    if (source !== target) {
      for (let i = 0; i < current.length; i++) {
        current[i] = source[i] + (target[i] - source[i]) * mix;
      }
      if (progress === 1) source = target;
    }
    // Project and fit the curves as a group, including during morphs.
    for (let i = 0, j = 0; i < current.length; i += 3) {
      const x = current[i] * cw - current[i + 1] * sw;
      const y = (current[i] * sw + current[i + 1] * cw) * ct - current[i + 2] * st;
      const px = x * cs - y * ss;
      const py = x * ss + y * cs;
      projection[j++] = px;
      projection[j++] = py;
      minX = Math.min(minX, px);
      maxX = Math.max(maxX, px);
      minY = Math.min(minY, py);
      maxY = Math.max(maxY, py);
    }
    const scale = Math.min((width - 6) / (maxX - minX), (height - 6) / (maxY - minY));
    const dx = (width - (maxX + minX) * scale) / 2;
    const dy = (height - (maxY + minY) * scale) / 2;
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.min(1.1, Math.max(0.7, width / 510));
    for (let i = 0; i < lines; i++) {
      const start = i * segments * 2;
      ctx.beginPath();
      for (let j = start; j < start + segments * 2; j += 2) {
        ctx.lineTo(dx + projection[j] * scale, dy + projection[j + 1] * scale);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }

  function tick(now: number) {
    if (now - previous >= 1000 / 30 - 1) {
      const dt = Math.min((now - previous) / 1000, 0.06);
      previous = now;
      progress = Math.min(1, progress + dt / 0.85);
      if (!paused) {
        time += dt;
        offsetX += (pointerX - offsetX) * dt * 5;
        offsetY += (pointerY - offsetY) * dt * 5;
      }
      paint();
    }
    if (!paused || progress < 1) frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    if (!visible || document.hidden || !width) return;
    previous = performance.now();
    paint();
    if (!paused || progress < 1) frame = requestAnimationFrame(tick);
  }

  function setPaused(value: boolean) {
    paused = value;
    motion.dataset.paused = String(value);
    motion.title = value ? "Play animation" : "Pause animation";
    motion.setAttribute("aria-label", motion.title);
    if (paused) progress = 1;
    sync();
  }

  function label() {
    caption.textContent = `Fig. 0${index + 1} — ${names[index]}`;
  }

  function switchForm(step: number) {
    index = (index + names.length + step) % names.length;
    label();
    source = current.slice();
    target = surface(index);
    progress = paused || reduced.matches ? 1 : 0;
    sync();
  }

  new ResizeObserver(() => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(2, Math.max(devicePixelRatio, 1.5));
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    sync();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);
  function recolor() {
    color = getComputedStyle(canvas).color;
    sync();
  }
  new MutationObserver(recolor).observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", () => setPaused(reduced.matches));
  motion.addEventListener("click", () => setPaused(!paused));
  document.querySelector("#prev")!.addEventListener("click", () => switchForm(-1));
  document.querySelector("#next")!.addEventListener("click", () => switchForm(1));
  canvas.closest("figure")!.addEventListener("keydown", (event) => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === "ArrowLeft") switchForm(-1);
    if (event.key === "ArrowRight") switchForm(1);
  });

  // Vertical scrolling and pinch zoom remain native touch gestures.
  let swipeStart: number | undefined;
  canvas.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch" && event.isPrimary) swipeStart = event.clientX;
  });
  canvas.addEventListener("pointercancel", () => {
    swipeStart = undefined;
  });
  canvas.addEventListener("pointerup", (event) => {
    if (!event.isPrimary || swipeStart === undefined) return;
    const distance = event.clientX - swipeStart;
    swipeStart = undefined;
    if (Math.abs(distance) > 48) switchForm(distance < 0 ? 1 : -1);
  });
  canvas.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    pointerX = (event.offsetX / width - 0.5) * 0.94;
    pointerY = (event.offsetY / height - 0.5) * 0.86;
  });
  canvas.addEventListener("pointerleave", () => {
    pointerX = pointerY = 0;
  });
  recolor();
  label();
  setPaused(paused);
}

const canvas = document.querySelector("canvas")!;
const context = canvas.getContext("2d");
if (context) setup(canvas, context);
else canvas.parentElement!.hidden = true;
