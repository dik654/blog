import { useLayoutEffect, useMemo, useRef } from "react";
import { readingPath } from "./short-explainer-path.ts";
import type { ShortLayout } from "./short-explainer-layout.ts";
import type { ShortDiagram } from "./short-explainer-types.ts";

/** 원래 글자와 화살표는 지우지 않는다. 방금 읽은 칸에서 다음 칸으로 한 번만 이동한다. */
export function useReadingPath(
  diagram: ShortDiagram,
  layout: ShortLayout,
  active: boolean,
  motion: boolean,
  playing: boolean,
  duration?: number,
) {
  const ref = useRef<SVGSVGElement>(null);
  const path = useMemo(() => duration ? readingPath(diagram) : null, [diagram, duration]);
  const previous = useRef(active);
  useLayoutEffect(() => {
    const entered = active && !previous.current;
    previous.current = active;
    const svg = ref.current;
    // 수동으로 고른 장면도 한 번 짚는다. 그 자리에서 멈추면 원래 그림을 곧바로 돌려놓는다.
    if (!svg?.animate || !path || !duration || !active || !motion || (!playing && !entered) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const effects: Animation[] = [];
    const step = Math.min(playing ? 1700 : 950, (duration - 850) / path.length);
    const at = (id: string) => 620 + path.indexOf(id) * step;
    const nodes = svg.querySelectorAll<SVGRectElement>('rect[data-se="node"]');
    const cues = svg.querySelectorAll<SVGLineElement>("line[data-reading]");
    const lines = svg.querySelectorAll<SVGLineElement>("line[data-trace]");
    const dots = svg.querySelectorAll<SVGGraphicsElement>('[data-se="dot"]');

    nodes.forEach((node, i) => {
      const delay = at(node.dataset.id!);
      const fill = node.getAttribute("fill")!;
      const lit = layout.nodes[i].tone === "muted" ? "#132238" : "#1a3250";
      // 강조색과 글자 위치를 유지한다. 칸을 다 읽을 무렵 밑줄 끝에서 다음 화살표가 밝아진다.
      effects.push(node.animate([
        { fill }, { fill: lit, offset: .12 }, { fill: lit, offset: .78 }, { fill },
      ], { delay, duration: step }));
      effects.push(cues[i].animate([
        { strokeDashoffset: String(layout.nodes[i].w - 20), opacity: 0 },
        { opacity: 1, offset: .12 },
        { strokeDashoffset: "0", opacity: 1, offset: .52 },
        { strokeDashoffset: "0", opacity: 1, offset: .83 },
        { strokeDashoffset: "0", opacity: 0 },
      ], { delay, duration: step }));
    });

    lines.forEach((line, i) => {
      const edge = layout.lines[i];
      const length = Math.hypot(edge.x2 - edge.x1, edge.y2 - edge.y1);
      effects.push(line.animate([
        { strokeDashoffset: String(length), opacity: 1 },
        { strokeDashoffset: "0", opacity: 1, offset: .76 },
        { strokeDashoffset: "0", opacity: 0 },
      ], { delay: at(edge.from) + step * .52, duration: step * .64 }));
    });

    dots.forEach((dot, i) => {
      const { x1, y1, x2, y2, sx, sy } = layout.pulses[i];
      const from = diagram.pulses![i].from;
      const delay = at(from) + step * .52;
      const span = at(path[path.length - 1]) + step - delay;
      const arrival = step * .48 / span;
      // 신호는 도착점에서 사라진다. 마지막 칸을 다 읽을 때 정지 그림의 표식을 서서히 돌려놓는다.
      effects.push(dot.animate([
        { transform: `translate(${x1 - sx}px, ${y1 - sy}px)`, opacity: 0 },
        { offset: arrival * .14, opacity: 1 },
        { offset: arrival * .86, opacity: 1 },
        { transform: `translate(${x2 - sx}px, ${y2 - sy}px)`, offset: arrival, opacity: 0 },
        { transform: "none", offset: 1 - step * .2 / span, opacity: 0 },
        { transform: "none", opacity: 1 },
      ], { delay, duration: span, fill: "backwards" }));
    });
    return () => effects.forEach(effect => effect.cancel());
  }, [active, diagram, duration, layout, motion, path, playing]);
  return { ref, path };
}
