const width = 620;
const height = 526;
const segments = 54;
const colorStops = 12;
const cycle = 2 * Math.PI;

type Color = readonly [red: number, green: number, blue: number];
type Point = { x: number; y: number };

const emblemBlue: Color = [0, 83, 157];
const palettes: readonly Color[][] = [
  [[12, 52, 113], [0, 71, 147], emblemBlue, [0, 114, 199], [38, 149, 230], [102, 185, 248], [173, 218, 255]],
  [[10, 58, 126], emblemBlue, [0, 109, 195], [32, 139, 219], [86, 178, 246], [153, 211, 255]],
];

function ribbonPoint(longitudinal: number, transverse: number, phase: number, fold: number, compact: boolean): Point {
  const drift = Math.sin(phase + longitudinal * 3.6);
  const angle = longitudinal * 4.7 - .64 + drift * .6 + fold * .86;
  const radius = (163 + 50 * Math.sin(longitudinal * Math.PI)) * (fold ? .61 : 1);
  const cross = transverse * radius * Math.cos(angle);
  const depth = transverse * radius * Math.sin(angle);
  const center = compact
    ? 170 + 1500 * longitudinal ** 1.65
    : 158 + 338 * longitudinal + 111 * Math.sin(longitudinal * 2.55);

  return {
    x: center + 22 * drift + 56 * fold - .87 * cross + .22 * depth,
    y: -136 + longitudinal * 780 + 13 * Math.sin(phase + longitudinal * 5) - 21 * fold + .49 * cross + .13 * depth,
  };
}

function stripColor(palette: readonly Color[], across: number, position: number, phase: number, fold: number) {
  const travel = Math.min(1, Math.max(0, across + .095 * Math.sin(position * 4 + phase)));
  const index = travel * (palette.length - 1);
  const left = palette[Math.floor(index)];
  const right = palette[Math.min(Math.ceil(index), palette.length - 1)];
  const blend = index % 1;
  const light = 12 * Math.sin(position * 9 - across * 3 + phase + fold) + 7 * Math.sin(across * 33 + position * 2);

  return `rgb(${left.map((channel, offset) => Math.round(channel + (right[offset] - channel) * blend + light)).join(',')})`;
}

function paintRibbon(context: CanvasRenderingContext2D, phase: number, fold: number, compact: boolean) {
  const palette = palettes[fold];
  const edges = Array.from({ length: segments + 1 }, (_, index) => {
    const position = index / segments;
    return {
      left: ribbonPoint(position, -1, phase, fold, compact),
      right: ribbonPoint(position, 1, phase, fold, compact),
    };
  });

  for (let row = 0; row < segments; row++) {
    const current = edges[row];
    const next = edges[row + 1];
    const left = { x: (current.left.x + next.left.x) / 2, y: (current.left.y + next.left.y) / 2 };
    const right = { x: (current.right.x + next.right.x) / 2, y: (current.right.y + next.right.y) / 2 };
    const sheen = context.createLinearGradient(left.x, left.y, right.x, right.y);

    for (let stop = 0; stop <= colorStops; stop++) {
      const across = stop / colorStops;
      sheen.addColorStop(across, stripColor(palette, across, row / segments, phase, fold));
    }

    context.beginPath();
    context.moveTo(current.left.x, current.left.y);
    context.lineTo(current.right.x, current.right.y);
    context.lineTo(next.right.x, next.right.y);
    context.lineTo(next.left.x, next.left.y);
    context.closePath();
    context.fillStyle = sheen;
    context.strokeStyle = sheen;
    context.lineWidth = .85;
    context.fill();
    context.stroke();
  }

  for (let strand = 0; strand <= 46; strand++) {
    context.beginPath();
    for (let row = 0; row <= segments; row++) {
      const { x, y } = ribbonPoint(row / segments, strand / 23 - 1, phase, fold, compact);
      if (row === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.strokeStyle = strand % 7 === 0 ? '#ffffff58' : '#ffffff24';
    context.lineWidth = strand % 7 === 0 ? .95 : .49;
    context.stroke();
  }
}

export function mountHeroRibbon(canvas: HTMLCanvasElement, reducedMotion: MediaQueryList, compactLayout: MediaQueryList) {
  const context = canvas.getContext('2d');
  if (!context) return;

  let phase = .48;
  let request = 0;
  let previous = 0;
  let visible = true;

  function draw() {
    if (!context || !canvas.width || !canvas.height) return;
    context.clearRect(0, 0, width, height);
    const compact = compactLayout.matches;
    paintRibbon(context, phase, 0, compact);
    paintRibbon(context, phase, 1, compact);
    if (!canvas.dataset.ready) canvas.dataset.ready = 'true';
  }

  function tick(time: number) {
    request = requestAnimationFrame(tick);
    if (previous && time - previous < 31) return;
    if (previous) phase = (phase + Math.min(time - previous, 65) / 2500) % cycle;
    previous = time;
    draw();
  }

  function syncAnimation() {
    const shouldRun = visible && !reducedMotion.matches && !document.hidden;
    if (shouldRun && !request) request = requestAnimationFrame(tick);
    if (!shouldRun && request) {
      cancelAnimationFrame(request);
      previous = 0;
      request = 0;
    }
  }

  function resizeRibbon() {
    if (!context) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    draw();
  }

  resizeRibbon();
  new ResizeObserver(resizeRibbon).observe(canvas);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncAnimation();
  }).observe(canvas);

  reducedMotion.addEventListener('change', syncAnimation);
  compactLayout.addEventListener('change', resizeRibbon);
  document.addEventListener('visibilitychange', syncAnimation);
  syncAnimation();
}
