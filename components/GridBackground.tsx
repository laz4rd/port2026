"use client";

import { useEffect, useRef, ReactNode } from "react";

interface GridBackgroundProps {
  children?: ReactNode;
  minHeight?: number | string;
}

export default function GridBackground({
  children,
  minHeight = 500,
}: GridBackgroundProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

useEffect(() => {
  const wrap = wrapperRef.current;
  const canvas = canvasRef.current;

  if (!wrap || !canvas) return;

  const ctx = canvas.getContext("2d")!;

  if (!ctx) return;

  const CELL = 90;
  const GAP = 2;

  let W = 0;
  let H = 0;
  let cols = 0;
  let rows = 0;

  let animationFrame = 0;

  let userImage: HTMLImageElement | null = null;
  let offscreen: HTMLCanvasElement | null = null;

  function bakeOffscreen() {
    if (!userImage) return;

    offscreen = document.createElement("canvas");
    offscreen.width = W;
    offscreen.height = H;

    const oc = offscreen.getContext("2d");

    if (!oc) return;

    const iw = userImage.naturalWidth;
    const ih = userImage.naturalHeight;

    const scale = Math.max(W / iw, H / ih);

    const dw = iw * scale;
    const dh = ih * scale;

    oc.drawImage(
      userImage,
      (W - dw) / 2,
      (H - dh) / 2,
      dw,
      dh
    );
  }

  function resize() {
    W = wrap.offsetWidth;
    H = wrap.offsetHeight;

    canvas.width = W;
    canvas.height = H;

    cols = Math.ceil(W / CELL) + 2;
    rows = Math.ceil(H / CELL) + 2;

    if (userImage) {
      bakeOffscreen();
    }
  }

  resize();

  const image = new Image();

  image.onload = () => {
    userImage = image;
    bakeOffscreen();
  };

  image.src = "/idk.png";
    function fade(t: number) {
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  function lerp(a: number, b: number, t: number) {
    return a + t * (b - a);
  }

  const perm = new Uint8Array(512);

  const grad2 = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [-1, 1],
    [1, -1],
    [-1, -1],
  ];

  for (let i = 0; i < 256; i++) {
    perm[i] = i;
  }

  for (let i = 255; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [perm[i], perm[j]] = [perm[j], perm[i]];
  }

  for (let i = 0; i < 256; i++) {
    perm[256 + i] = perm[i];
  }

  function noise2(x: number, y: number) {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;

    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);

    const u = fade(xf);
    const v = fade(yf);

    const g = (ix: number, iy: number) => {
      const g2 =
        grad2[
          perm[perm[X + ix] + Y + iy] % 8
        ];

      return (
        g2[0] * (xf - ix) +
        g2[1] * (yf - iy)
      );
    };

    return lerp(
      lerp(g(0, 0), g(1, 0), u),
      lerp(g(0, 1), g(1, 1), u),
      v
    );
  }

  function fbm(
    x: number,
    y: number,
    octaves: number
  ) {
    let value = 0;
    let amp = 0.5;
    let freq = 1;

    for (let i = 0; i < octaves; i++) {
      value += amp * noise2(x * freq, y * freq);
      amp *= 0.5;
      freq *= 2.1;
    }

    return value;
  }
  const WAVE_SPEED = 0.00038;
const NOISE_SCALE = 0.18;
const NOISE_TIME_SCALE = 0.00022;
// const FLICKER_CHANCE = 0.0018;

// const flickerSet = new Set<number>();
// let lastFlicker = 0;

function getOpacity(
  col: number,
  row: number,
  t: number
) {
  const nx = col * NOISE_SCALE;
  const ny = row * NOISE_SCALE;
  const nt = t * NOISE_TIME_SCALE;

  const noiseVal = fbm(
    nx + nt * 0.4,
    ny + nt * 0.3,
    4
  );

  const brightnessNoise = fbm(
    nx * 0.7 + nt * 0.15,
    ny * 0.7 + nt * 0.11,
    3
  );

  const waveFront =
    (t * WAVE_SPEED * cols) %
      (cols * 1.6) -
    cols * 0.3;

  const distFromFront =
    col - waveFront + noiseVal * 5.5;

  const rampWidth =
    3.5 + noiseVal * 2;

  let base = 0;

  if (
    distFromFront >= 0 &&
    distFromFront < rampWidth
  ) {
    base = Math.sin(
      (distFromFront / rampWidth) *
        Math.PI
    );
  }

  const trail = Math.max(
    0,
    -distFromFront / (cols * 0.7)
  );

  const trailGlow =
    trail *
    (0.12 + brightnessNoise * 0.09);

  const ghostFront =
    waveFront -
    5 +
    fbm(
      nx * 1.2 + nt * 0.2,
      ny * 1.2,
      3
    ) *
      3;

  const ghostDist = col - ghostFront;

  let ghost = 0;

  if (
    ghostDist >= 0 &&
    ghostDist < 2.5
  ) {
    ghost =
      Math.sin(
        (ghostDist / 2.5) * Math.PI
      ) * 0.35;
  }

  const op = base + trailGlow + ghost;

  // const key = row * cols + col;

  // if (flickerSet.has(key)) {
  //   op = Math.min(1, op + 0.7);
  // }

  return Math.max(
    0,
    Math.min(1, op)
  );
}

// function updateFlickers(t: number) {
//   if (t - lastFlicker < 60) return;

//   lastFlicker = t;

//   flickerSet.clear();

//   const total = rows * cols;

//   const count = Math.floor(
//     total *
//       FLICKER_CHANCE *
//       (2 + Math.random() * 4)
//   );

//   for (let i = 0; i < count; i++) {
//     flickerSet.add(
//       Math.floor(Math.random() * total)
//     );
//   }
// }

function animate(ts: number) {
  ctx.clearRect(0, 0, W, H);

  // updateFlickers(ts);

  for (
    let row = 0;
    row < rows;
    row++
  ) {
    for (
      let col = 0;
      col < cols;
      col++
    ) {
      const op = getOpacity(
        col,
        row,
        ts
      );

      if (op < 0.005) continue;

      const x = col * CELL;
      const y = row * CELL;
      const s = CELL - GAP;

      if (
        userImage &&
        offscreen
      ) {
        ctx.save();

        ctx.beginPath();
        ctx.rect(x, y, s, s);
        ctx.clip();

        // const imageOpacity =
        //   Math.max(0, (op - 0.3) / 0.7);

        ctx.globalAlpha = Math.pow(op, 3);

        ctx.drawImage(
          offscreen,
          0,
          0,
          W,
          H
        );

        ctx.restore();

        const borderAlpha =
          Math.min(
            1,
            op * 1.4
          );

        ctx.strokeStyle = `rgba(56,176,245,${
          borderAlpha * 0.6
        })`;

        ctx.lineWidth = 1;

        ctx.strokeRect(
          x + 0.5,
          y + 0.5,
          s - 1,
          s - 1
        );
      }
    }
  }

  animationFrame =
    requestAnimationFrame(
      animate
    );
}

animate(0);

let resizeTimer: NodeJS.Timeout;

const handleResize = () => {
  clearTimeout(resizeTimer);

  resizeTimer = setTimeout(
    resize,
    150
  );
};

window.addEventListener(
  "resize",
  handleResize
);

return () => {
  cancelAnimationFrame(
    animationFrame
  );

  window.removeEventListener(
    "resize",
    handleResize
  );
};
}, []);

return (
  <div
    ref={wrapperRef}
    className="relative overflow-hidden bg-[#F6F4EF]"
    style={{ minHeight }}
  >
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
    />

    <div className="relative z-10">
      {children}
    </div>
  </div>
);
}