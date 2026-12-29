"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import "./bloom-story.css";

// Petal order: each poster's place in the final flower.
const posters = ["hamilton", "billie", "weeknd", "travis", "coffee", "burger", "sunset", "cench"];

type Pose = [x: number, y: number, rotate: number, scale: number, opacity: number];

// When each line of text comes in and leaves, measured in screens scrolled.
const timing = [[-1, -0.5, 0.5, 0.85], [1.0, 1.3, 1.8, 2.1], [2.2, 2.5, 3.0, 3.3], [3.4, 3.7, 4.0, 4.3], [4.7, 5.1, 9, 10]];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (k: number) => k * k * (3 - 2 * k);

// Where every poster is at each stop of the story. x and y are fractions of the stage.
function poses(i: number, tall: boolean): [number, Pose][] {
  const hidden: Pose = [0, tall ? 0.18 : 0.04, 0, 0.1, 0];
  const group = Math.floor(i / 3); // 0: identity, 1: posters, 2: digital
  const slot = i % 3;
  const count = group === 2 ? 2 : 3;
  const offset = slot - (count - 1) / 2;
  const shown: Pose = tall
    ? [offset * 0.25, 0.2 + Math.abs(offset) * 0.03, offset * 10, 0.95, 1]
    : [0.2 + offset * 0.15, Math.abs(offset) * 0.05, offset * 10, 1, 1];
  const gone: Pose = [shown[0] * 1.3, -0.85, shown[2] * 2, 0.8, 0];
  const angle = (i / posters.length) * Math.PI * 2;
  const petal: Pose = [
    (tall ? 0 : 0.2) + Math.sin(angle) * (tall ? 0.3 : 0.17),
    -Math.cos(angle) * (tall ? 0.19 : 0.29) + (tall ? 0.1 : 0),
    (i / posters.length) * 360,
    tall ? 0.62 : 0.66,
    1,
  ];
  const start = 1.0 + group * 1.2;
  return [[0, hidden], [start - 0.35, hidden], [start + 0.3, shown], [start + 0.8, shown], [start + 1.3, gone], [4.45, hidden], [5.3, petal], [6, petal]];
}

function at(stops: [number, Pose][], s: number): Pose {
  let n = 0;
  while (n < stops.length - 2 && s > stops[n + 1][0]) n++;
  const [a, from] = stops[n];
  const [b, to] = stops[n + 1];
  const k = smooth(clamp((s - a) / (b - a)));
  return from.map((v, j) => v + (to[j] - v) * k) as Pose;
}

export default function BloomStory() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const stage = el.querySelector<HTMLElement>(".story-stage")!;
    const cards = [...el.querySelectorAll<HTMLElement>(".story-poster")];
    const says = [...el.querySelectorAll<HTMLElement>(".story-say")];
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, current = -1, last = 0;

    const render = (s: number) => {
      const w = stage.clientWidth, h = stage.clientHeight, tall = w <= 800 || w < h;
      cards.forEach((card, i) => {
        const [x, y, r, k, o] = at(poses(i, tall), s);
        card.style.transform = `translate(-50%,-50%) translate(${x * w}px,${y * h}px) rotate(${r}deg) scale(${k})`;
        card.style.opacity = String(o);
      });
      says.forEach((say, i) => {
        const [inFrom, inTo, outFrom, outTo] = timing[i];
        const on = s > inFrom && s < outTo;
        say.style.visibility = on ? "visible" : "hidden";
        say.querySelectorAll<HTMLElement>(".line > span").forEach((line, n) => {
          const gap = (inTo - inFrom) * 0.18 * n;
          const enter = 1 - Math.pow(1 - clamp((s - inFrom - gap) / (inTo - inFrom)), 3);
          const leave = clamp((s - outFrom) / (outTo - outFrom));
          line.style.transform = `translateY(${(1 - enter - leave * leave) * 115}%)`;
        });
      });
      el.style.setProperty("--seed-y", tall && s > 2.5 ? "10svh" : tall ? "24svh" : "0px");
      el.style.setProperty("--progress", String(clamp(s / 5.6)));
      el.style.setProperty("--seed", String(1 - clamp((s - 0.35) / 0.6) + clamp((s - 4.6) / 0.7)));
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const goal = clamp(-el.getBoundingClientRect().top / stage.clientHeight, 0, 6);
      let next = current < 0 || calm.matches ? goal : current + (goal - current) * (1 - Math.exp(-dt / 0.1));
      if (Math.abs(goal - next) < 0.0005) next = goal;
      if (next !== current) render((current = next));
      frame = requestAnimationFrame(tick);
    };
    const redraw = () => { current = -1; };

    addEventListener("resize", redraw);
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", redraw); };
  }, []);

  return (
    <section className="story" ref={root} aria-label="From one idea to a full bloom">
      <div className="story-stage">
        {posters.map((name) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="story-poster" key={name} src={`/assets/story/${name}.webp`} alt="" width={560} height={700} />
        ))}
        <div className="story-seed" aria-hidden="true" />

        <div className="story-say say-open">
          <h1><span className="line"><span>It starts with</span></span><span className="line"><span>one idea.</span></span></h1>
          <p className="line"><span>Independent creative studio. Scroll to watch it grow.</span></p>
        </div>
        <div className="story-say say-side">
          <h2 className="line"><span>Identity.</span></h2>
          <p className="line"><span>Brand marks and logos that stay with you.</span></p>
          <p className="line"><span><Link href="/services">SEE SERVICES</Link></span></p>
        </div>
        <div className="story-say say-side">
          <h2 className="line"><span>Posters.</span></h2>
          <p className="line"><span>Campaign visuals made to stop the scroll.</span></p>
          <p className="line"><span><Link href="/gallery">SEE THE WORK</Link></span></p>
        </div>
        <div className="story-say say-side">
          <h2 className="line"><span>Digital.</span></h2>
          <p className="line"><span>Social media and web design with purpose.</span></p>
          <p className="line"><span><Link href="/pricing">SEE PRICING</Link></span></p>
        </div>
        <div className="story-say say-end">
          <h2><span className="line"><span>Then it</span></span><span className="line"><span>blooms.</span></span></h2>
          <p className="line"><span><Link className="story-button" href="/contact">START YOUR PROJECT</Link></span></p>
        </div>

        <div className="story-rail" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}
