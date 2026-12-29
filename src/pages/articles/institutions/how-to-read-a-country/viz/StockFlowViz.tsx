import SceneShell from "./SceneShell";

/**
 * 본문 대응: #case 둘째 문단 — (가정) 100·60·5는 1년 동안의 흐름, 30은 연말 한 시점의 잔액.
 * 100 − 60 = 40, 100 + 30 + 5 = 135는 소득이라고 부를 수 없는 합.
 */
const X0 = 16;
const X1 = 344;
const ROWS = [
  { key: "export", y: 44, label: "외국에 판 물건 100", kind: "band", color: "#2563eb" },
  { key: "parts", y: 84, label: "그 물건의 외국산 부품값 60", kind: "band", color: "#2563eb" },
  { key: "debt", y: 124, label: "기업들의 연말 외화 부채 잔액 30", kind: "point", color: "#dc2626" },
  { key: "gov", y: 164, label: "정부가 수입보다 더 쓴 지출 5", kind: "band", color: "#2563eb" },
] as const;

const VISIBLE: readonly (readonly string[])[] = [
  ["export", "parts"],
  ["export", "parts", "debt"],
  ["export", "parts", "debt", "gov"],
  ["export", "parts", "debt", "gov"],
];

const SCENES = [
  { label: "한 해 동안의 흐름", summary: "100 − 60 = 40", note: "100과 60은 1년 동안 오간 돈을 모은 값이다. 둘의 차이 40이 이 생산 사슬에서 나눌 잔액이다." },
  { label: "한 시점의 빚", summary: "연말에 찍은 점 하나, 30", note: "잔액은 어느 날을 기준으로 남은 금액이다. 30은 1년 동안 오간 금액과 달리 연말에 남은 빚이다. 그래서 한 점으로 그렸다." },
  { label: "정부의 한 해 부족액", summary: "한 해 동안 모자란 5", note: "5도 1년에 걸친 값이지만 대상이 다르다. 생산 사슬에서 계산한 돈과 달리 정부의 수입과 지출이 얼마나 차이 나는지 나타낸다." },
  { label: "더해 보면", summary: "135를 소득으로 볼 수 없다", note: "세 숫자를 더할 수는 있다. 하지만 판매액과 한 시점에 남은 빚, 한 해의 부족액은 서로 다른 대상을 세므로 합계를 소득으로 볼 수 없다." },
] as const;

export default function StockFlowViz() {
  return (
    <SceneShell
      eyebrow="네 숫자가 세는 것"
      title="한 해의 흐름과 연말의 잔액을 더하면 무엇을 놓칠까?"
      description="A국의 수치는 가정이고 금액은 모두 같은 외화 단위다. 가로축은 1년이다. 띠의 길이는 기간을 나타내며 금액과는 무관하다. 파란 띠는 1년에 걸친 값이고 빨간 점은 연말 한 시점의 값이다."
      ariaLabel="연간 흐름 100, 60, 5와 연말 잔액 30을 1년 시간축에 놓은 그림"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox="0 0 360 226" className="mx-auto h-auto w-full max-w-[560px] text-foreground" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          <text x={X0} y={14} fontSize={11} fill="#64748b">연초</text>
          <text x={X1} y={14} textAnchor="end" fontSize={11} fill="#64748b">연말</text>
          <line x1={X1} x2={X1} y1={20} y2={182} stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 3" />
          {ROWS.map((row) => {
            const on = VISIBLE[active].includes(row.key);
            return (
              <g key={row.key} opacity={on ? 1 : 0.15}>
                <text x={X0} y={row.y - 4} fontSize={12} fontWeight={600} fill="currentColor">{row.label}</text>
                {row.kind === "band" ? (
                  <rect x={X0} y={row.y} width={X1 - X0} height={10} rx={2} fill={row.color} opacity={0.75} />
                ) : (
                  <circle cx={X1} cy={row.y + 5} r={5.5} fill={row.color} />
                )}
              </g>
            );
          })}
          <g opacity={active === 3 ? 1 : 0}>
            <text x={180} y={210} textAnchor="middle" fontSize={15} fontWeight={700} fill="#dc2626">100 + 30 + 5 = 135</text>
            <line x1={104} x2={256} y1={205} y2={205} stroke="#dc2626" strokeWidth={1.25} />
          </g>
        </svg>
      )}
    />
  );
}
