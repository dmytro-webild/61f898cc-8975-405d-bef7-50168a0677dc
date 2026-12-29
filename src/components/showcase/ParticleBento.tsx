"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import * as THREE from "three";
import { ArrowUpRight } from "lucide-react";
import { createRenderer, releaseRenderer } from "@/components/kit/webgl";
import { frameBudget } from "@/components/kit/frameBudget";
import { BEAD_VERTEX, BeadCloud, StirField } from "@/components/kit/beadCloud";
import TextAnimation from "@/components/ui/TextAnimation";
import { cls } from "@/lib/utils";

export type ClientLogoShape =
  | "muehle-hunziken"
  | "garage-burri"
  | "tz-architekten"
  | "solina"
  | "fc-huenibach"
  | "lab37"
  | "spital-thun";

export type ParticleBentoItem = {
  title: string;
  href: string;
  shape: ClientLogoShape;
};

type ParticleBentoProps = {
  items: ParticleBentoItem[];
  tag?: string;
  title?: string;
  description?: string;
  textAnimation?: "slide-up" | "fade-blur" | "fade";
  ariaLabel?: string;
  className?: string;
  still?: boolean;
};

const ease = [0.22, 1, 0.36, 1] as const;

const SPANS_7 = [
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-3",
  "md:col-span-3",
];

const LIGHT_BEAD_FRAGMENT = `
  uniform vec3 uTint;
  uniform float uForm;
  uniform float uDepthTone;
  uniform float uAlpha;
  varying float vDepth;
  void main() {
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(c, c);
    if (r2 > 1.0) discard;
    vec3 n = vec3(c.x, -c.y, sqrt(1.0 - r2));
    vec3 L = normalize(vec3(-0.35, 0.55, 0.78));
    float diffuse = max(dot(n, L), 0.0);
    vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
    float spec = pow(max(dot(n, H), 0.0), 42.0) * 0.42;
    float shade = 0.62 + diffuse * 0.48;
    vec3 col = uTint * shade + vec3(1.0) * spec;
    col *= 0.88 + vDepth * uDepthTone * 0.45;
    float edge = smoothstep(1.0, 0.7, r2);
    gl_FragColor = vec4(col, mix(0.45, 0.96, uForm) * edge * uAlpha);
  }
`;

function drawArcText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number,
  bottom = false,
) {
  const chars = text.split("");
  if (!chars.length) return;
  const totalSpan = endAngle - startAngle;
  const step = chars.length > 1 ? totalSpan / (chars.length - 1) : 0;

  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  chars.forEach((ch, idx) => {
    const angle = startAngle + step * idx;
    ctx.save();
    ctx.translate(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
    ctx.rotate(bottom ? angle - Math.PI / 2 : angle + Math.PI / 2);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  });
  ctx.restore();
}

const DRAW_LOGOS: Record<ClientLogoShape, (ctx: CanvasRenderingContext2D, w: number, h: number) => void> = {
  "muehle-hunziken": (ctx, w, h) => {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '900 132px "DM Sans", "Arial Black", sans-serif';
    ctx.lineWidth = 10;
    ctx.lineJoin = "round";
    ctx.strokeText("MÜHLE", w / 2, h * 0.34);
    ctx.fillText("MÜHLE", w / 2, h * 0.34);

    ctx.font = '900 120px "DM Sans", "Arial Black", sans-serif';
    ctx.lineWidth = 9;
    ctx.strokeText("HUNZIKEN", w / 2, h * 0.69);
    ctx.fillText("HUNZIKEN", w / 2, h * 0.69);
  },

  "garage-burri": (ctx, w, h) => {
    const boxW = w * 0.84;
    const boxH = h * 0.56;
    const bx = (w - boxW) / 2;
    const by = (h - boxH) / 2;

    ctx.lineWidth = 13;
    ctx.strokeRect(bx, by, boxW, boxH);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '700 62px "Manrope", "DM Sans", sans-serif';
    ctx.fillText("garage burri ag", w / 2, by + boxH * 0.44);

    const lineY = by + boxH * 0.78;
    const gap = 86;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(bx + 36, lineY);
    ctx.lineTo(w / 2 - gap, lineY);
    ctx.moveTo(w / 2 + gap, lineY);
    ctx.lineTo(bx + boxW - 36, lineY);
    ctx.stroke();

    ctx.font = '700 44px "DM Sans", sans-serif';
    ctx.fillText("1927", w / 2, lineY + 1);
  },

  "tz-architekten": (ctx, w, h) => {
    const ox = w * 0.52;
    const oy = h * 0.32;
    // Iconic ascending square-dot motif from trachsel.zeltner.architekten
    ctx.fillRect(ox - 54, oy + 12, 22, 22);
    ctx.fillRect(ox + 26, oy + 16, 42, 42);
    ctx.fillRect(ox + 102, oy - 8, 22, 22);
    ctx.fillRect(ox + 150, oy - 62, 54, 54);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '700 66px "Manrope", "DM Sans", sans-serif';
    ctx.fillText("trachsel.zeltner", w / 2, h * 0.64);
    ctx.font = '500 58px "DM Sans", sans-serif';
    ctx.fillText("architekten", w / 2, h * 0.82);
  },

  solina: (ctx, w, h) => {
    // Organic dot-burst emblem (Bildmarke) above SOLINA wordmark
    const cx = w / 2;
    const cy = h * 0.38;
    const goldenAngle = 2.399963229728653;
    const dots = 78;
    for (let i = 0; i < dots; i++) {
      const t = (i + 0.5) / dots;
      const rad = Math.sqrt(t) * 116;
      const theta = i * goldenAngle;
      const x = cx + Math.cos(theta) * rad;
      const y = cy + Math.sin(theta) * rad;
      const dotR = 4.5 + ((i * 19) % 10) * 0.95;
      ctx.beginPath();
      ctx.arc(x, y, dotR, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '700 94px "Manrope", "DM Sans", sans-serif';
    ctx.fillText("SOLINA", w / 2, h * 0.82);
  },

  "fc-huenibach": (ctx, w, h) => {
    const cx = w / 2;
    const cy = h / 2;
    const outerR = 178;
    const innerR = 112;

    // Outer thick crest ring
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
    ctx.stroke();

    // Inner ring separating text band from center emblem
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
    ctx.stroke();

    // Curved club name & founding year
    ctx.font = '800 38px "DM Sans", sans-serif';
    drawArcText(ctx, "FC HÜNIBACH", cx, cy, (outerR + innerR) / 2, -Math.PI * 0.92, -Math.PI * 0.08, false);
    ctx.font = '800 42px "DM Sans", sans-serif';
    drawArcText(ctx, "1974", cx, cy, (outerR + innerR) / 2, Math.PI * 0.68, Math.PI * 0.32, true);

    // Classic stylized football seam / FH center badge
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(cx, cy, 74, 0, Math.PI * 2);
    ctx.stroke();

    ctx.font = '900 64px "Manrope", "DM Sans", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("FH", cx, cy + 2);
  },

  lab37: (ctx, w, h) => {
    const baselineY = h * 0.44;
    const topY = baselineY - 58;
    const botY = baselineY + 56;
    const midY = (topY + botY) / 2;
    const barH = 24;
    const threeW = 108;
    const sevenW = 104;
    const gap = 24;

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = '800 144px "Manrope", "DM Sans", sans-serif';
    const labWidth = ctx.measureText("LAB").width;
    const totalW = labWidth + gap + threeW + gap + sevenW;
    const startX = (w - totalW) / 2;

    ctx.fillText("LAB", startX, baselineY + 4);

    // Signature geometric 3 (three horizontal bars joined on the right)
    const threeX = startX + labWidth + gap;
    ctx.fillRect(threeX, topY, threeW, barH);
    ctx.fillRect(threeX, midY - barH / 2, threeW, barH);
    ctx.fillRect(threeX, botY - barH, threeW, barH);
    ctx.fillRect(threeX + threeW - barH, topY, barH, botY - topY);

    // Geometric 7
    const sevenX = threeX + threeW + gap;
    ctx.beginPath();
    ctx.moveTo(sevenX, topY);
    ctx.lineTo(sevenX + sevenW, topY);
    ctx.lineTo(sevenX + sevenW, topY + barH);
    ctx.lineTo(sevenX + 44, botY);
    ctx.lineTo(sevenX + 16, botY);
    ctx.lineTo(sevenX + sevenW - 28, topY + barH);
    ctx.lineTo(sevenX, topY + barH);
    ctx.closePath();
    ctx.fill();

    ctx.textAlign = "center";
    ctx.font = '600 44px "DM Sans", sans-serif';
    ctx.fillText("Fussball Center Thun", w / 2, h * 0.78);
  },

  "spital-thun": (ctx, w, h) => {
    const cy = h * 0.5;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";

    ctx.font = '400 96px "DM Sans", sans-serif';
    const spitalW = ctx.measureText("spital").width;
    ctx.font = '800 96px "DM Sans", sans-serif';
    const thunW = ctx.measureText("thun").width;
    const gap = 8;
    const totalWordW = spitalW + gap + thunW;
    const wordStart = (w - totalWordW) / 2;

    // Iconic twin curved framing arcs on the left of "spital thun"
    ctx.lineWidth = 16;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(wordStart + 14, cy, 94, Math.PI * 0.7, Math.PI * 1.32);
    ctx.stroke();

    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(wordStart + 31, cy + 2, 75, Math.PI * 0.8, Math.PI * 1.24);
    ctx.stroke();

    // Delicate closing arc on the right
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.arc(wordStart + totalWordW - 32, cy, 90, -Math.PI * 0.3, Math.PI * 0.3);
    ctx.stroke();

    ctx.font = '400 96px "DM Sans", sans-serif';
    ctx.fillText("spital", wordStart, cy + 4);
    ctx.font = '800 96px "DM Sans", sans-serif';
    ctx.fillText("thun", wordStart + spitalW + gap, cy + 4);
  },
};

function makeShapeGeometry(shape: ClientLogoShape, count: number, maxW: number, maxH: number) {
  const cw = 768;
  const ch = 420;
  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  const paint = () => {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = "#fff";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    DRAW_LOGOS[shape](ctx, cw, ch);
  };

  paint();
  const mask = ctx.getImageData(0, 0, cw, ch).data;
  ctx.filter = "blur(8px)";
  paint();
  ctx.filter = "none";
  const heightMap = ctx.getImageData(0, 0, cw, ch).data;

  const filled: number[] = [];
  let minX = cw;
  let maxX = 0;
  let minY = ch;
  let maxY = 0;

  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const idx = y * cw + x;
      if (mask[idx * 4] > 110) {
        filled.push(idx);
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (!filled.length) return null;

  const spanX = Math.max(1, maxX - minX);
  const spanY = Math.max(1, maxY - minY);
  const centerX = (minX + maxX) / 2;
  const centerY = (minY + maxY) / 2;
  const scale = Math.min(maxW / spanX, maxH / spanY);
  const worldW = spanX * scale;
  const worldH = spanY * scale;

  const positions = new Float32Array(count * 3);
  const scatter = new Float32Array(count * 3);
  const randoms = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const px = filled[Math.floor(Math.random() * filled.length)];
    const x = (px % cw) + Math.random() - 0.5;
    const y = Math.floor(px / cw) + Math.random() - 0.5;
    const hVal = heightMap[px * 4] / 255;

    positions[i * 3] = (x - centerX) * scale;
    positions[i * 3 + 1] = (centerY - y) * scale;
    positions[i * 3 + 2] = (Math.random() * 2 - 1) * Math.sqrt(hVal) * worldH * 0.08;

    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * Math.max(worldW, worldH) * 0.72;
    scatter[i * 3] = Math.cos(a) * r;
    scatter[i * 3 + 1] = Math.sin(a) * r * 0.65;
    scatter[i * 3 + 2] = (Math.random() - 0.5) * 1.6;
    randoms[i] = Math.random();
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aScatter", new THREE.BufferAttribute(scatter, 3));
  geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));
  geometry.computeBoundingSphere();
  return { geometry, worldW, worldH };
}

type ShapeRuntime = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  geometry: THREE.BufferGeometry;
  material: THREE.ShaderMaterial;
  points: THREE.Points;
  group: THREE.Group;
  cloud: BeadCloud;
  positions: THREE.BufferAttribute;
  field: StirField;
  ndc: THREE.Vector2;
  inside: boolean;
  hover: number;
  seenAt: number;
  worldW: number;
  worldH: number;
};

const ParticleBento = ({
  items,
  tag,
  title,
  description,
  textAnimation = "slide-up",
  ariaLabel,
  className,
  still = false,
}: ParticleBentoProps) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduceMotion = useReducedMotion();
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const host = hostRef.current;
    const grid = gridRef.current;
    if (!host || !grid) return;

    const renderer = createRenderer({ antialias: true, alpha: true });
    if (!renderer) {
      setWebglReady(false);
      return;
    }

    const budget = frameBudget();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dpr = Math.min(window.devicePixelRatio, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
    renderer.setScissorTest(true);

    const styles = getComputedStyle(host);
    const fgRaw = styles.getPropertyValue("--foreground").trim() || "#0c0a09";
    const accentRaw = styles.getPropertyValue("--accent").trim() || "#9e0001";

    const restTint = new THREE.Color().setStyle(fgRaw, THREE.LinearSRGBColorSpace);
    const accentTint = new THREE.Color().setStyle(accentRaw, THREE.LinearSRGBColorSpace);
    const isMobile = window.innerWidth < 768;

    const shapes: (ShapeRuntime | undefined)[] = [];
    let cancelled = false;
    let buildTimer = 0;

    const makeShape = (item: ParticleBentoItem): ShapeRuntime | undefined => {
      const particleCount = isMobile ? 3600 : 5400;
      const result = makeShapeGeometry(item.shape, particleCount, 4.4, 2.5);
      if (!result) return undefined;

      const { geometry, worldW, worldH } = result;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1.6, 0.1, 50);
      camera.position.z = 6.5;

      const home = (geometry.attributes.position.array as Float32Array).slice();
      const cloud = new BeadCloud(
        home,
        geometry.attributes.aScatter.array as Float32Array,
        geometry.attributes.aRandom.array as Float32Array,
        3.2,
      );
      const depth = new Float32Array(cloud.count);
      for (let k = 0; k < cloud.count; k++) depth[k] = home[k * 3 + 2];
      geometry.setAttribute("aDepth", new THREE.BufferAttribute(depth, 1));

      const positions = new THREE.BufferAttribute(cloud.pos, 3);
      positions.setUsage(THREE.DynamicDrawUsage);
      geometry.setAttribute("position", positions);

      const tint = restTint.clone();
      const material = new THREE.ShaderMaterial({
        vertexShader: BEAD_VERTEX,
        fragmentShader: LIGHT_BEAD_FRAGMENT,
        uniforms: {
          uSize: { value: isMobile ? 0.044 : 0.036 },
          uScale: { value: 1 },
          uForm: { value: 0 },
          uDepthTone: { value: 1.1 },
          uTime: { value: 0 },
          uDrift: { value: reduce ? 0 : 0.008 },
          uAlpha: { value: 1 },
          uTint: { value: tint },
        },
        transparent: true,
        depthWrite: false,
      });

      const points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      const group = new THREE.Group();
      group.add(points);
      scene.add(group);

      return {
        scene,
        camera,
        geometry,
        material,
        points,
        group,
        cloud,
        positions,
        field: new StirField(),
        ndc: new THREE.Vector2(9, 9),
        inside: false,
        hover: 0,
        seenAt: -1,
        worldW,
        worldH,
      };
    };

    const startBuild = () => {
      const build = (i: number) => {
        if (cancelled) return;
        shapes[i] = makeShape(items[i]);
        if (i + 1 < items.length) {
          buildTimer = window.setTimeout(() => build(i + 1), 0);
        }
      };
      if (items.length) buildTimer = window.setTimeout(() => build(0), 0);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) startBuild();
      });
    } else {
      startBuild();
    }

    const rects: { x: number; y: number; w: number; h: number }[] = [];
    const near: boolean[] = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio, 1.75) * budget.scale();
      renderer.setPixelRatio(dpr);
      renderer.setSize(grid.clientWidth, grid.clientHeight, false);
      const g = grid.getBoundingClientRect();
      slotRefs.current.forEach((slot, i) => {
        if (!slot) return;
        const r = slot.getBoundingClientRect();
        rects[i] = { x: r.left - g.left, y: g.bottom - r.bottom, w: r.width, h: r.height };
      });
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(grid);

    const listeners: Array<() => void> = [];
    slotRefs.current.forEach((slot, i) => {
      const card = slot?.closest("li");
      if (!slot || !card) return;
      const move = (e: PointerEvent) => {
        const shape = shapes[i];
        if (!shape) return;
        const r = slot.getBoundingClientRect();
        shape.ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        shape.inside = true;
      };
      const leave = () => {
        const shape = shapes[i];
        if (!shape) return;
        shape.inside = false;
        shape.ndc.set(9, 9);
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      listeners.push(() => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      });
    });

    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "0px" });
    io.observe(grid);
    const slotIo = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const idx = slotRefs.current.indexOf(e.target as HTMLDivElement);
          if (idx >= 0) near[idx] = e.isIntersecting;
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    slotRefs.current.forEach((slot) => slot && slotIo.observe(slot));

    let lost = false;
    let lastDrawn = -1;
    const canvasEl = renderer.domElement;
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      lost = false;
      lastDrawn = -1;
    };
    canvasEl.addEventListener("webglcontextlost", onLost);
    canvasEl.addEventListener("webglcontextrestored", onRestored);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || lost || document.hidden) {
        lastDrawn = -1;
        return;
      }
      if (lastDrawn > 0 && budget.measure(now - lastDrawn)) resize();
      lastDrawn = now;

      shapes.forEach((shape, i) => {
        const r = rects[i];
        if (!shape || !r || !near[i] || r.w === 0 || r.h === 0) return;

        if (shape.seenAt < 0) shape.seenAt = now;
        const u = shape.material.uniforms;
        const form = reduce ? 1 : Math.min(1, (now - shape.seenAt) / 700);
        u.uForm.value = form;

        // Smooth hover color blend from foreground to deep crimson accent
        const targetHover = shape.inside ? 1 : 0;
        shape.hover += (targetHover - shape.hover) * Math.min(1, dt * 6);
        (u.uTint.value as THREE.Color).copy(restTint).lerp(accentTint, shape.hover * 0.92);

        const aspect = r.w / r.h;
        shape.camera.aspect = aspect;
        const halfFov = THREE.MathUtils.degToRad(shape.camera.fov / 2);
        const neededZForH = (shape.worldH * 1.48) / (2 * Math.tan(halfFov));
        const neededZForW = (shape.worldW * 1.24) / (2 * Math.tan(halfFov) * aspect);
        shape.camera.position.z = Math.max(neededZForH, neededZForW);
        shape.camera.updateProjectionMatrix();
        shape.camera.updateMatrixWorld();

        u.uScale.value = (r.h * dpr) / (2 * Math.tan(halfFov));

        if (!reduce && !still) {
          shape.group.rotation.set(
            Math.sin(now / 2600 + i * 1.1) * 0.055,
            Math.sin(now / 3100 + i * 1.7) * 0.14,
            0,
          );
        }
        shape.group.updateMatrixWorld(true);

        shape.field.update(
          dt,
          shape.inside && form > 0.6 ? { u: (shape.ndc.x + 1) / 2, v: (shape.ndc.y + 1) / 2 } : null,
          aspect,
        );
        const viewH = 2 * shape.camera.position.z * Math.tan(halfFov);
        u.uTime.value = still ? 0 : now / 1000;
        if (
          shape.cloud.step(
            dt,
            now,
            shape.field,
            shape.points,
            shape.camera,
            { x: viewH * aspect, y: viewH },
            form,
          )
        ) {
          shape.positions.needsUpdate = true;
        }

        renderer.setViewport(r.x, r.y, r.w, r.h);
        renderer.setScissor(r.x, r.y, r.w, r.h);
        renderer.render(shape.scene, shape.camera);
      });
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(buildTimer);
      listeners.forEach((off) => off());
      canvasEl.removeEventListener("webglcontextlost", onLost);
      canvasEl.removeEventListener("webglcontextrestored", onRestored);
      ro.disconnect();
      io.disconnect();
      slotIo.disconnect();
      shapes.forEach((shape) => {
        if (!shape) return;
        shape.geometry.dispose();
        shape.material.dispose();
      });
      releaseRenderer(renderer);
      renderer.domElement.remove();
    };
  }, [items, still]);

  const hasHeader = Boolean(tag || title || description);

  return (
    <section
      aria-label={ariaLabel || title || tag || "Referenzen"}
      className={cls("py-20 bg-background text-foreground", className)}
    >
      <div className="w-content-width mx-auto flex flex-col gap-8 md:gap-10">
        {hasHeader && (
          <div className="flex flex-col items-center gap-2">
            {tag && (
              <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                <p>{tag}</p>
              </div>
            )}

            {title && (
              <TextAnimation
                text={title}
                variant={textAnimation}
                gradientText={false}
                tag="h2"
                className="bg-gradient-to-r from-black to-[#9e0001] bg-clip-text text-transparent pb-[0.1em] -mb-[0.1em] md:max-w-8/10 text-4xl md:text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance"
              />
            )}

            {description && (
              <TextAnimation
                text={description}
                variant={textAnimation}
                gradientText={false}
                tag="p"
                className="md:max-w-7/10 text-lg md:text-xl leading-snug text-center text-balance"
              />
            )}
          </div>
        )}

        <div ref={gridRef} className="relative">
          <div ref={hostRef} className="pointer-events-none absolute inset-0 z-10" />

          <ul className="grid grid-cols-1 gap-4 md:grid-cols-6">
            {items.map((item, i) => {
              const spanClass =
                items.length === 7
                  ? SPANS_7[i]
                  : items.length % 3 === 0
                    ? "md:col-span-2"
                    : "md:col-span-3";
              const isWide = spanClass === "md:col-span-3";

              return (
                <motion.li
                  key={item.href}
                  initial={reduceMotion ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-5%" }}
                  transition={{ duration: 0.7, ease, delay: (i % 3) * 0.06 }}
                  className={cls(
                    "group card relative flex flex-col overflow-hidden rounded-[var(--radius)] transition-colors duration-500 hover:border-accent/45",
                    spanClass,
                  )}
                >
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.title} Website öffnen`}
                    className="flex h-full flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset rounded-[var(--radius)]"
                  >
                    <div
                      ref={(el) => {
                        slotRefs.current[i] = el;
                      }}
                      className={cls(
                        "relative w-full",
                        isWide ? "aspect-[16/9] md:aspect-[16/8]" : "aspect-[16/10] md:aspect-[16/11]",
                      )}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[radial-gradient(circle,color-mix(in_srgb,var(--foreground)_9%,transparent)_1px,transparent_1.5px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,black_32%,transparent_78%)]"
                      />
                      {!webglReady && (
                        <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                          <span className="text-2xl font-semibold tracking-tight text-foreground">
                            {item.title}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 px-5 pb-4 pt-1 md:px-6 md:pb-5">
                      <h3 className="truncate text-base font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent md:text-lg">
                        {item.title}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-foreground/45 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                    </div>
                  </a>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ParticleBento;
