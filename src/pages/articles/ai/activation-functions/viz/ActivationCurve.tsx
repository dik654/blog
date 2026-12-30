import { useEffect, useRef, useState } from "react";
import { Coordinates, Mafs, Plot, Point, Text, Theme } from "mafs";

type Curve = "sigmoid" | "tanh" | "relu" | "leaky" | "selu" | "silu";
const definitions: Record<Curve, { label: string; f: (x: number) => number; slope: (x: number) => number }> = {
  sigmoid: { label: "Sigmoid", f: x => 1 / (1 + Math.exp(-x)), slope: x => { const p = 1 / (1 + Math.exp(-x)); return p * (1 - p); } },
  tanh: { label: "Tanh", f: Math.tanh, slope: x => 1 - Math.tanh(x) ** 2 },
  relu: { label: "ReLU", f: x => Math.max(0, x), slope: x => x > 0 ? 1 : 0 },
  leaky: { label: "Leaky ReLU · a=0.01", f: x => x > 0 ? x : .01 * x, slope: x => x > 0 ? 1 : .01 },
  selu: { label: "SELU · 원문 상수", f: x => 1.0507009873554805 * (x > 0 ? x : 1.6732632423543772 * Math.expm1(x)), slope: x => 1.0507009873554805 * (x > 0 ? 1 : 1.6732632423543772 * Math.exp(x)) },
  silu: { label: "SiLU", f: x => x / (1 + Math.exp(-x)), slope: x => { const p = 1 / (1 + Math.exp(-x)); return p + x * p * (1 - p); } },
};

const graphHeight = 280;
const padding = .35;
const xRange: [number, number] = [-4, 4];
const yRange: [number, number] = [-2, 3.5];

// Mafs는 화면보다 넓은 구간을 그린다. 양쪽 눈금이 모두 들어오는 정수만 표시한다.
function axisTicks(width: number, font: number) {
  if (!width) return { horizontal: [], vertical: [] };
  const unit = Math.min(
    width / (xRange[1] - xRange[0] + 2 * padding),
    graphHeight / (yRange[1] - yRange[0] + 2 * padding),
  );
  // 한 눈금의 간격이 글자보다 좁아지면 글자 크기를 유지하고 눈금 간격을 넓힌다.
  const step = Math.max(1, Math.ceil(1.4 * font / unit));
  const horizontal: number[] = [];
  // 음수 부호와 두 자리 숫자가 차지하는 너비의 절반을 양 끝에 남긴다.
  for (let n = step; n * unit < width / 2; n += step) {
    const margin = font * (n < 10 ? .5 : .8) + 1;
    if (n * unit + margin <= width / 2) horizontal.push(-n, n);
  }
  const centerY = (yRange[0] + yRange[1]) / 2;
  const vertical = (step === 1 ? [-2, -1, 1, 2, 3] : [-1, 1, 3]).filter(
    n => Math.abs(n - centerY) * unit + .65 * font <= graphHeight / 2,
  );
  return { horizontal, vertical };
}

const tickStyle = { fontSize: "1em", className: "mafs-axis" };

export default function ActivationCurve({ mode }: { mode: "foundations" | "rectifiers" | "gates" }) {
  const choices: Curve[] = mode === "foundations" ? ["sigmoid", "tanh"] : mode === "rectifiers" ? ["relu", "leaky", "selu"] : ["silu"];
  const [curve, setCurve] = useState<Curve>(choices[0]);
  const [x, setX] = useState(mode === "foundations" ? 2 : mode === "gates" ? -1 : -2);
  const graph = useRef<HTMLDivElement>(null);
  const [ticks, setTicks] = useState(() => axisTicks(0, 0));
  useEffect(() => {
    const node = graph.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      setTicks(axisTicks(entry.contentRect.width, parseFloat(getComputedStyle(node).fontSize)));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const definition = definitions[curve];
  const corner = x === 0 && ["relu", "leaky", "selu"].includes(curve);
  return <figure className="my-8 min-w-0 overflow-hidden rounded-lg border border-border" data-viz="activation-function-curve">
    <figcaption className="space-y-2 border-b border-border p-4">
      <p className="font-semibold">입력 위치에 따라 출력과 기울기가 함께 달라진다</p>
      <p className="text-sm leading-7 text-muted-foreground">가로축은 입력, 세로축은 출력이다. 아래 조절로 같은 곡선의 다른 위치를 확인한다.</p>
    </figcaption>
    <div
      ref={graph} className="themed-mafs overflow-hidden p-3" role="img"
      aria-label={`${definition.label} 곡선. 가로축은 입력이고 세로축은 출력이다.`}
    >
      <Mafs height={graphHeight} viewBox={{ x: xRange, y: yRange, padding }} pan={false} zoom={false}>
        <Coordinates.Cartesian xAxis={{ lines: false, labels: false }} yAxis={{ lines: false, labels: false }} />
        {ticks.horizontal.map(n => {
          // 음의 입력에서 곡선이 가로축 아래로 내려가면 숫자를 위에 둔다.
          const above = n < 0 && curve !== "sigmoid";
          return (
            <Text
              key={`x${n}`} x={n} y={0} attach={above ? "n" : "s"}
              svgTextProps={{ ...tickStyle, dy: above ? -15 : 9 }}
            >
              {n}
            </Text>
          );
        })}
        {ticks.vertical.map(n => (
          <Text
            key={`y${n}`} x={0} y={n} attach={n > 0 ? "w" : "e"} attachDistance={5}
            svgTextProps={{ ...tickStyle, dominantBaseline: n > 0 ? "middle" : "central" }}
          >
            {n}
          </Text>
        ))}
        <Plot.OfX y={definition.f} color={Theme.blue} weight={1.25} />
        <Point x={x} y={definition.f(x)} color={Theme.blue} />
      </Mafs>
    </div>
    <div className="space-y-4 border-t border-border p-4">
      <div className="flex flex-wrap gap-2">{choices.map(choice => <button key={choice} type="button" onClick={() => setCurve(choice)} aria-pressed={curve === choice} className="rounded-lg border border-border px-3 py-2 text-sm aria-pressed:bg-muted">{definitions[choice].label}</button>)}</div>
      <label className="flex flex-col gap-2 text-sm">입력 {x.toFixed(2)}<input aria-label="활성함수 입력" type="range" min={-3} max={3} step={.05} value={x} onChange={event => setX(Number(event.target.value))} /></label>
      <p className="text-sm leading-7" aria-live="polite">출력 {definition.f(x).toFixed(6)} · {corner ? "꺾이는 점에서는 표준 미분값이 없다." : `이 위치의 기울기 ${definition.slope(x).toFixed(6)}`}</p>
    </div>
  </figure>;
}
