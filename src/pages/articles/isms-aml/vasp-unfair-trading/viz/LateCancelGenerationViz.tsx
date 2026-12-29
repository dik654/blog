import SceneShell from "./SurveillanceSceneShell";

/**
 * 본문 대응: #information-order-boundary 둘째 문단 — event time과 ingestion time, 늦게 도착한 event는
 * 원래 시점에 몰래 끼워 넣지 않고 correction generation으로 남긴다.
 * 시각은 모두 가정: 신규 주문 event 0초·도착 0초, 취소 event 3초·도착 40초, gen 1 재구성 10초.
 */
const ORDER_E = 0;
const CANCEL_E = 3;
const CANCEL_I = 40;
const GEN1_AT = 10;
const LIFE = CANCEL_E - ORDER_E;

const SCENES = [
  {
    label: "취소와 수신",
    summary: "3초에 취소하고 40초에 받았다",
    note: "주문이 들어온 순간을 0초로 둔다. 거래소가 3초에 주문을 취소했지만 감시 시스템은 40초에야 이 기록을 받았다.",
  },
  {
    label: "첫 기록",
    summary: "10초에는 취소를 몰랐다",
    note: "접수하고 10초 뒤에 만든 첫 기록에는 주문이 아직 남아 있다. 취소가 언제 일어났는지는 이 자료에서 확인할 수 없다.",
  },
  {
    label: "덮어쓴 경우",
    summary: "담당자가 본 원본을 잃는다",
    note: "40초에 받은 취소 기록을 원본에 덮어쓰면 당시 담당자가 어떤 자료를 보고 판단했는지 설명할 수 없다.",
  },
  {
    label: "정정본",
    summary: "주문이 남아 있던 시간은 3초",
    note: "처음 남긴 기록은 그대로 두고 정정본을 만든다. 취소 시각을 반영해 다시 계산하면 3초 만에 취소됐음을 알 수 있다. 두 기록에서 경보가 어떻게 달라졌는지 비교한다.",
  },
] as const;

const W = 360;
const H = 220;
const X0 = 66;
const X1 = 344;
const MAX_S = 45;
const tx = (s: number) => X0 + (s / MAX_S) * (X1 - X0);
const EY = 34;
const IY = 82;

function GenBox({ x, label, lines, state }: { x: number; label: string; lines: readonly string[]; state: "on" | "off" | "struck" }) {
  const stroke = state === "on" ? "#2563eb" : "#cbd5e1";
  return (
    <g opacity={state === "off" ? 0.3 : 1}>
      <rect x={x} y={112} width={160} height={92} rx={8} fill="#ffffff" stroke={stroke} strokeWidth={1} />
      <text x={x + 10} y={130} fontSize={11} fontWeight={700} fill="#1e293b">{label}</text>
      {lines.map((line, i) => (
        <text key={line} x={x + 10} y={150 + i * 16} fontSize={10} fill="#475569">{line}</text>
      ))}
      {state === "struck" && (
        <>
          <line x1={x + 6} x2={x + 154} y1={118} y2={198} stroke="#dc2626" strokeWidth={1.25} />
          <text x={x + 80} y={198} textAnchor="middle" fontSize={10} fontWeight={700} fill="#dc2626">재현 불가</text>
        </>
      )}
    </g>
  );
}

export default function LateCancelGenerationViz() {
  return (
    <SceneShell
      eyebrow="Late event"
      title="3초에 취소한 주문이 10초에도 남아 보인 이유"
      description="위에는 거래소에서 취소한 시각과 감시 시스템이 기록을 받은 시각을 표시했다. 아래 두 상자는 담당자가 처음 본 자료와 정정한 자료다."
      ariaLabel="주문이 취소된 지 37초 뒤에 취소 기록이 도착했다. 최초 기록과 정정본을 나란히 비교한다"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[540px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          <text x={4} y={EY + 4} fontSize={11} fontWeight={700} fill="#334155">발생 시각</text>
          <text x={4} y={IY + 4} fontSize={11} fontWeight={700} fill="#334155">도착 시각</text>
          <line x1={X0} x2={X1} y1={EY} y2={EY} stroke="#94a3b8" strokeWidth={1} />
          <line x1={X0} x2={X1} y1={IY} y2={IY} stroke="#94a3b8" strokeWidth={1} />
          {[0, 10, 20, 30, 40].map((s) => (
            <text key={s} x={tx(s)} y={IY + 14} textAnchor="middle" fontSize={10} fill="#94a3b8">{s}초</text>
          ))}
          <line x1={tx(ORDER_E)} x2={tx(ORDER_E)} y1={EY} y2={IY} stroke="#2563eb" strokeWidth={1} />
          <circle cx={tx(ORDER_E)} cy={EY} r={4} fill="#2563eb" />
          <circle cx={tx(ORDER_E)} cy={IY} r={4} fill="#2563eb" />
          <text x={tx(ORDER_E) + 6} y={EY - 8} fontSize={10} fill="#1d4ed8">주문</text>
          <line x1={tx(CANCEL_E)} x2={tx(CANCEL_I)} y1={EY} y2={IY} stroke="#d97706" strokeWidth={1} strokeDasharray="4 3" />
          <circle cx={tx(CANCEL_E)} cy={EY} r={4} fill="#d97706" />
          <circle cx={tx(CANCEL_I)} cy={IY} r={4} fill="#d97706" />
          <text x={tx(CANCEL_E) + 8} y={EY - 8} fontSize={10} fill="#b45309">취소 (3초)</text>
          <text x={tx(CANCEL_I)} y={IY - 8} textAnchor="middle" fontSize={10} fill="#b45309">취소 도착 40초</text>
          {active >= 1 && (
            <>
              <line x1={tx(GEN1_AT)} x2={tx(GEN1_AT)} y1={IY - 24} y2={IY + 4} stroke="#475569" strokeWidth={1.25} />
              <text x={tx(GEN1_AT) + 4} y={IY - 16} fontSize={10} fontWeight={700} fill="#475569">첫 기록</text>
            </>
          )}
          <GenBox
            x={8}
            label="첫 기록 (10초)"
            lines={["0초에 주문 접수", "취소 기록을 못 받음", "취소 시각 미확인"]}
            state={active === 0 ? "off" : active === 2 ? "struck" : "on"}
          />
          <GenBox
            x={192}
            label="정정본 (40초 이후)"
            lines={["접수 0초 · 취소 3초", `유지 시간 ${LIFE}초`, "첫 기록과 함께 보관"]}
            state={active === 3 ? "on" : "off"}
          />
        </svg>
      )}
    />
  );
}
