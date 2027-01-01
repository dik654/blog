import { useState } from "react";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #boundaries — J=[[1,1],[3,2]].
 * JVP: v=(0.01,−0.02) → (−0.01,−0.01).
 * VJP: w=(2,−1) → (2×1−3, 2×1−2) = (−1,0).
 * 모양: m=2, n=3이면 v 길이 3 → Jv 길이 2, w 길이 2 → wᵀJ 길이 3(가정).
 */
const SCENES = [
  { label: "JVP · 입력에서 결과로", summary: "Jv = (−0.01, −0.01)", kind: "jvp", note: "입력의 변화량을 야코비안의 각 행에 곱해 더한다. 합과 곱의 변화가 모두 −0.01로 예상된다. 실제로 곱은 −0.0102만큼 변한다." },
  { label: "VJP · 결과에서 입력으로", summary: "wᵀJ = (−1, 0)", kind: "vjp", note: "결과에 비중 (2, −1)을 준다고 가정한다. 왼쪽으로 돌아가며 각 열에서 두 값을 더하면 2F₁−F₂가 x와 y에 얼마나 민감한지 알 수 있다." },
  { label: "표가 정사각형이 아닐 때 (가정)", summary: "n=3, m=2", kind: "shape", note: "2행 3열이면 JVP는 길이 3을 받아 길이 2를 돌려주고, VJP는 길이 2를 받아 길이 3을 돌려준다. 시작하는 쪽이 다르므로 벡터 길이도 다르다. wᵀJ는 가로로 놓인 행벡터다. 숫자는 정하지 않았다." },
] as const;

const LX = 62;
const RX = 298;
const Y1 = 58;
const Y2 = 178;

function Node({ x, y, name, value, color, chosen }: {
  x: number; y: number; name: string; value: string; color: string; chosen: boolean;
}) {
  return (
    <g data-sum={chosen || undefined}>
      <rect x={x - 42} y={y - 24} width="84" height="48" rx="8"
        fill={chosen ? "#e0f1ec" : "white"} stroke={color} strokeWidth={chosen ? 1.25 : 1} />
      <text x={x} y={y - 5} textAnchor="middle" fontSize="16" fontWeight="700" fill="#25394b">{name}</text>
      <text x={x} y={y + 15} textAnchor="middle" fontSize="17" fontWeight="700" fill={chosen ? color : "#354b5d"}>{value}</text>
    </g>
  );
}

// 선에 적힌 두 기여를 더하면 고른 행 또는 열의 합이 된다.
const sums = {
  jvp: [
    ["합의 변화", "0.01 − 0.02 = −0.01", "1 × 0.01 = 0.01", "1 × (−0.02) = −0.02"],
    ["곱의 변화", "0.03 − 0.04 = −0.01", "3 × 0.01 = 0.03", "2 × (−0.02) = −0.04"],
  ],
  vjp: [
    ["x 쪽", "2 − 3 = −1", "2 × 1 = 2", "(−1) × 3 = −3"],
    ["y 쪽", "2 − 2 = 0", "2 × 1 = 2", "(−1) × 2 = −2"],
  ],
} as const;

function Flow({ kind, stop }: { kind: "jvp" | "vjp"; stop: () => void }) {
  const [choice, setChoice] = useState(0);
  const forward = kind === "jvp";
  const color = forward ? "#175899" : "#944411";
  const wires = [
    { a: Y1, b: Y1, part: forward ? "+0.01" : "2" },
    { a: Y1, b: Y2, part: forward ? "+0.03" : "−3" },
    { a: Y2, b: Y1, part: forward ? "−0.02" : "2" },
    { a: Y2, b: Y2, part: forward ? "−0.04" : "−2" },
  ];
  const left = forward ? ["0.01", "−0.02"] : ["합 −1", "합 0"];
  const right = forward ? ["합 −0.01", "합 −0.01"] : ["2", "−1"];
  const end = choice === 0 ? Y1 : Y2;
  const direction = forward ? "입력에서 결과로 흐르는 JVP" : "결과에서 입력으로 흐르는 VJP";
  return (
    <div className="jvp-flow" data-direction={kind}>
      <svg viewBox="12 22 336 192" className="mx-auto h-auto w-full max-w-[520px]" role="img"
        aria-label={`${direction}. 실선 두 개를 따라 ${sums[kind][choice].slice(0, 2).join(" ")}`}>
        {wires.map(({ a, b, part }) => {
          const chosen = (forward ? b : a) === end;
          const ink = chosen ? color : "#596979";
          const origin = forward ? LX + 44 : RX - 44;
          const target = forward ? RX - 44 : LX + 44;
          const startY = forward ? a : b;
          const endY = forward ? b : a;
          // 교차점에서 벗어나도록 대각선 값은 출발점에서 1/4만큼 간 자리에 쓴다.
          const fraction = a === b ? 0.5 : 0.25;
          const x = origin + (target - origin) * fraction;
          const y = startY + (endY - startY) * fraction;
          const space = part.length === 1 ? 21 : part.length === 2 ? 31 : 58;
          const angle = Math.atan2(endY - startY, target - origin) * 180 / Math.PI;
          return (
            <g key={`${a}-${b}`} data-wire={chosen ? "chosen" : "other"}>
              <path className="jvp-line" d={`M${origin} ${startY} L${target} ${endY}`}
                pathLength="1" fill="none" stroke={ink} strokeWidth={chosen ? 1.25 : 1} />
              {chosen && <path transform={`translate(${target} ${endY}) rotate(${angle})`} d="M-8 -4L0 0L-8 4" fill="none" stroke={ink} strokeWidth="1.25" />}
              <rect x={x - space / 2} y={y - 12} width={space} height="24" fill="white" />
              <text x={x} y={y + 5.5} textAnchor="middle" fontSize="16" fontWeight="700" fill={ink}>{part}</text>
            </g>
          );
        })}
        <Node x={LX} y={Y1} name="x" value={left[0]} color={color} chosen={!forward && end === Y1} />
        <Node x={LX} y={Y2} name="y" value={left[1]} color={color} chosen={!forward && end === Y2} />
        <Node x={RX} y={Y1} name="F₁ = x+y" value={right[0]} color={color} chosen={forward && end === Y1} />
        <Node x={RX} y={Y2} name="F₂ = xy" value={right[1]} color={color} chosen={forward && end === Y2} />
      </svg>
      <p>어느 두 값이 모일까? 아래 식을 골라 보자.</p>
      <div className="jvp-products" aria-live="polite" aria-atomic="true">
        {sums[kind].map(([label, , first, second], i) => (
          <div key={label} aria-hidden={i !== choice}>
            <span>{first}</span><span>{second}</span>
          </div>
        ))}
      </div>
      {sums[kind].map(([label, formula], i) => (
        <button key={label} type="button" aria-pressed={i === choice} onClick={() => { stop(); setChoice(i); }}>
          <span>{label}</span><b>{formula}</b>
        </button>
      ))}
    </div>
  );
}


function Chips({ count, color, label, row = false }: { count: number; color: string; label: string; row?: boolean }) {
  return (
    <div className="min-w-0 text-center">
      <div className={row ? "mx-auto flex w-fit gap-1" : "mx-auto flex w-10 flex-col gap-1"}>
        {Array.from({ length: count }, (_, i) => (
          <span key={i} className={`h-5 rounded-sm border ${row ? "w-5" : ""}`} style={{ borderColor: color, backgroundColor: `${color}22` }} />
        ))}
      </div>
      <span className="mt-1 block font-mono text-xs font-bold">{label}</span>
    </div>
  );
}

function ShapeRow({ title, from, to, color }: { title: string; from: { count: number; label: string }; to: { count: number; label: string; row?: boolean }; color: string }) {
  return (
    <div className="rounded-lg border border-border bg-background p-3">
      <p className="text-sm font-bold">{title}</p>
      <div className="mt-2 flex items-center justify-center gap-3">
        <Chips count={from.count} color={color} label={from.label} />
        <span aria-hidden="true" className="font-mono text-base">→</span>
        <div className="grid grid-cols-3 gap-0.5" aria-label="2행 3열 표">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="size-5 border border-[#94a3b8]" />
          ))}
        </div>
        <span aria-hidden="true" className="font-mono text-base">→</span>
        <Chips count={to.count} color={color} label={to.label} row={to.row} />
      </div>
    </div>
  );
}

export default function JvpVjpFlowViz() {
  return (
    <SceneShell
      eyebrow="곱의 방향"
      title="같은 표를 지나도 시작하는 쪽이 다르다"
      description="왼쪽은 입력, 오른쪽은 결과다. 점 (2, 3)에서 야코비안의 첫 행은 (1, 1), 둘째 행은 (3, 2)다. 한 선은 한 칸에 해당한다. 실선에는 출발한 값에 그 칸의 수를 곱한 결과가 적혀 있다."
      ariaLabel="JVP와 VJP가 같은 야코비안을 서로 반대 방향으로 지나는 과정"
      scenes={SCENES}
      render={(index, stop) => {
        const scene = SCENES[index];
        if (scene.kind === "shape") {
          return (
            <div className="jvp-shapes grid min-w-0 gap-3">
              <ShapeRow title="JVP · 입력 쪽에서 시작" from={{ count: 3, label: "v (n=3)" }} to={{ count: 2, label: "Jv (m=2)" }} color="#2563eb" />
              <ShapeRow title="VJP · 결과 쪽에서 시작" from={{ count: 2, label: "w (m=2)" }} to={{ count: 3, label: "wᵀJ (n=3)", row: true }} color="#d97706" />
            </div>
          );
        }
        return <Flow kind={scene.kind} stop={stop} />;
      }}
    />
  );
}
