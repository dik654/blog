import { useState } from "react";
import { Coordinates, Mafs, Plot, Point, Text } from "mafs";

interface Series {
  label: string;
  value: (x: number) => number;
}

interface ComparisonProps {
  question: string;
  caption: string;
  choices: readonly [number, number, number];
  unit: string;
  firstX: number;
  yTick: number;
  decimals: number;
  series: readonly [Series, Series];
  format: (value: number) => string;
  summary: string;
}

/** 두 선의 값은 그래프 바깥에 둔다. 좁은 화면에서도 축 눈금과 교차하지 않는다. */
export default function ComparisonChart({
  question, caption, choices, unit, firstX, yTick, decimals, series, format, summary,
}: ComparisonProps) {
  const [selected, select] = useState(choices[1]);
  const lastX = choices[2];
  const maxY = 4 * yTick;
  const answers = series.map(({ label, value }) => label + " " + format(value(selected)));
  return (
    <figure className="not-prose rounded-lg border border-border/70 bg-background p-3 sm:p-5">
      <figcaption className="text-sm font-semibold">{question}</figcaption>
      <div data-viz-canvas className="mt-3 min-w-0 rounded-md p-2">
        <div
          className="themed-mafs"
          role="img"
          aria-label={caption + " " + selected + unit + "일 때 " + answers.join(", ")}
        >
          <Mafs height={224} pan={false} preserveAspectRatio={false}
            viewBox={{ x: [-lastX / 4, lastX * 1.08], y: [-maxY * 0.16, maxY * 1.1], padding: 0 }}>
            <Coordinates.Cartesian
              xAxis={{ lines: 5, labels: (x) => x > 0 && x <= lastX ? String(x) : null }}
              yAxis={{ lines: yTick, labels: false }}
            />
            {[0, 1, 2, 3, 4].map((i) => (
              <Text key={i} x={0} y={i * yTick} size={14} attach={i === 0 ? "sw" : "w"} attachDistance={i === 0 ? 8 : 6}>
                {(i * yTick).toFixed(decimals)}
              </Text>
            ))}
            {series.map(({ label, value }, i) => (
              <Plot.OfX key={label} y={value} domain={[firstX, lastX]}
                color={i ? "var(--color-amber-700)" : "var(--color-blue-600)"}
                svgPathProps={i ? { strokeDasharray: "6 4" } : undefined}
              />
            ))}
            {series.map(({ label, value }, i) => (
              <Point key={label} x={selected} y={value(selected)}
                color={i ? "var(--color-amber-700)" : "var(--color-blue-600)"}
              />
            ))}
          </Mafs>
        </div>
        <p className="mt-1 text-sm leading-5 text-foreground/80">{caption}</p>
        <div data-viz-controls role="group" aria-label={question} className="mt-3 flex gap-2">
          {choices.map((x) => (
            <button type="button" key={x}
              className="min-h-11 flex-1 rounded-md border text-sm font-medium aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              onClick={() => select(x)} aria-pressed={x === selected}>
              {x}{unit}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true" className="mt-3 space-y-1 text-sm tabular-nums">
          <span className="sr-only">{selected}{unit}</span>
          {answers.map((answer, i) => (
            <div key={series[i].label} className="flex items-center gap-2">
              <span aria-hidden="true" className={i
                ? "w-7 shrink-0 border-t-2 border-dashed border-amber-700"
                : "w-7 shrink-0 border-t-2 border-blue-600"} />
              {answer}
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 text-sm leading-6">{summary}</p>
    </figure>
  );
}
