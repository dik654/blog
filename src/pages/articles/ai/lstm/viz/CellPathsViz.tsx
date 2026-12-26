import LstmSceneShell from "./LstmSceneShell";

/**
 * 본문 대응: #cell-state — Cₜ = fₜ⊙Cₜ₋₁ + iₜ⊙gₜ에서 Cₜ₋₁ → Cₜ direct edge의 미분은 fₜ.
 * 그러나 gate는 hₜ₋₁의 함수이고 hₜ₋₁ = oₜ₋₁⊙tanh(Cₜ₋₁)이므로
 * Cₜ₋₁ → hₜ₋₁ → (fₜ, iₜ, gₜ) → Cₜ 경로도 graph에 있다. 아래 식은 direct edge만 센다.
 */
const W = 288;
const H = 206;

const NODES = {
  cPrev: { x: 43, y: 46, label: "Cₜ₋₁" },
  cNow: { x: 247, y: 46, label: "Cₜ" },
  hPrev: { x: 43, y: 156, label: "hₜ₋₁" },
  gates: { x: 177, y: 156, label: "fₜ, iₜ, gₜ" },
} as const;

const SCENES = [
  {
    label: "직접 경로",
    summary: "직접 경로의 미분값 = fₜ",
    note: "이전 셀 Cₜ₋₁에 fₜ를 곱해 Cₜ로 넘긴다. 이 연결만 따라 미분하면 fₜ가 남는다. 여러 시점을 지나면 각 시점의 f를 곱한다.",
  },
  {
    label: "은닉 상태를 거치면",
    summary: "Cₜ₋₁ → hₜ₋₁ → 게이트와 후보 → Cₜ",
    note: "이전 셀을 tanh로 읽고 출력 게이트 oₜ₋₁을 곱하면 hₜ₋₁이다. 세 게이트와 후보가 이 값을 읽는다. 그중 fₜ, iₜ, gₜ가 바뀌면 새 셀 값에도 영향을 준다.",
  },
  {
    label: "두 경로를 합치면",
    summary: "직접 경로는 전체 미분의 일부",
    note: "망각 게이트의 곱 ∏fⱼ는 파란 선만 이어서 계산한 결과다. 전체 미분을 구하려면 아래쪽 주황색 경로로 전달되는 영향도 더해야 한다.",
  },
] as const;

function Node({ x, y, label, on }: { x: number; y: number; label: string; on: boolean }) {
  const width = label.length > 5 ? 92 : 64;
  return (
    <g>
      <rect x={x - width / 2} y={y - 17} width={width} height={34} rx={8} fill={on ? "#eff6ff" : "#ffffff"} stroke={on ? "#2563eb" : "#94a3b8"} strokeWidth={1} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill={on ? "#1e3a8a" : "#475569"}>{label}</text>
    </g>
  );
}

function Edge({ d, on, color, label, lx, ly, scene }: { d: string; on: boolean; color: string; label: string; lx: number; ly: number; scene: number }) {
  return (
    <g opacity={on ? 1 : 0.25}>
      <path d={d} fill="none" stroke={color} strokeWidth={on ? 1.25 : 1} markerEnd={`url(#cell-paths-arrow-${scene}-${color.slice(1)})`} />
      <text x={lx} y={ly} textAnchor="middle" fontSize={14} fontWeight={700} fill={color}>{label}</text>
    </g>
  );
}

export default function CellPathsViz() {
  return (
    <LstmSceneShell
      eyebrow="셀 값이 전해지는 두 경로"
      title="이전 셀 값은 은닉 상태를 거쳐서도 새 셀에 영향을 준다"
      description="파란 선은 두 셀을 바로 잇는다. 주황 선은 은닉 상태와 게이트를 거친다. 한 시점에서 다음 시점까지 그렸다."
      ariaLabel="셀 상태가 바로 이어지는 경로와 게이트를 거치는 경로 비교"
      scenes={SCENES}
      render={(active) => {
        const direct = active !== 1;
        const indirect = active !== 0;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[540px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <defs>
              {["2563eb", "d97706"].map((hex) => (
                <marker key={hex} id={`cell-paths-arrow-${active}-${hex}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M0 0 L10 5 L0 10 z" fill={`#${hex}`} />
                </marker>
              ))}
            </defs>
            <Edge d={`M${NODES.cPrev.x + 32} ${NODES.cPrev.y} L${NODES.cNow.x - 34} ${NODES.cNow.y}`} on={direct} color="#2563eb" label="× fₜ (직접)" scene={active} lx={145} ly={36} />
            <Edge d={`M${NODES.cPrev.x} ${NODES.cPrev.y + 17} L${NODES.hPrev.x} ${NODES.hPrev.y - 19}`} on={indirect} color="#d97706" label="oₜ₋₁·tanh" scene={active} lx={NODES.cPrev.x + 42} ly={104} />
            <Edge d={`M${NODES.hPrev.x + 32} ${NODES.hPrev.y} L${NODES.gates.x - 48} ${NODES.gates.y}`} on={indirect} color="#d97706" label="입력" scene={active} lx={102} ly={146} />
            <Edge d={`M${NODES.gates.x + 46} ${NODES.gates.y - 10} L${NODES.cNow.x - 6} ${NODES.cNow.y + 19}`} on={indirect} color="#d97706" label="셀 계산" scene={active} lx={191} ly={108} />
            <Node {...NODES.cPrev} on />
            <Node {...NODES.cNow} on />
            <Node {...NODES.hPrev} on={indirect} />
            <Node {...NODES.gates} on={indirect} />
          </svg>
        );
      }}
    />
  );
}
