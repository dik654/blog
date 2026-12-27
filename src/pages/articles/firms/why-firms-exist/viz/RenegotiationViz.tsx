import { INSIDE } from "../model";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #specific-assets — 밖의 비용 b = 탐색 1 + 협상 1 + 확인 2 + 재협상 2 × 1/2 = 5.
 * b가 4에서 5로 오르면 최저인 안의 작업 수가 3개·4개에서 4개·5개로 옮겨 간다. 안쪽 1~6은 그대로.
 */
const UNIT = 64;
const X0 = 20;

const PARTS = [
  { name: "탐색", size: 1, fill: "#94a3b8" },
  { name: "협상", size: 1, fill: "#cbd5e1" },
  { name: "확인", size: 2, fill: "#94a3b8" },
] as const;

const SCENES = [
  { label: "범용 부품의 b", summary: "1 + 1 + 2 = 4", note: "지금까지 밖에 맡길 때 계산한 비용이다. 거래 상대를 찾고 협상하고 이행을 확인하는 돈만 셌다. 부품 생산비는 뺐다." },
  { label: "묶인 뒤 규격이 바뀔 때", summary: "2 × 1/2 = 1", note: "전용 설비 때문에 서로 묶인 상태에서 규격이 바뀌면 늘어난 이득을 어떻게 나눌지 흥정한다. 두 번에 한 번꼴로 2가 드니 한 건에 평균 1이 더 든다. 그림에서는 설명을 위해 둘째 주문의 규격을 바꿨다." },
  { label: "전용 설비의 b", summary: "4 + 1 = 5", note: "밖에서 드는 비용에만 재협상 비용 1을 더한다. 회사 안에서는 지시로 규격을 맞출 수 있어 이 1이 들지 않는다고 봤다(가정)." },
  { label: "최저인 개수가 옮겨 간다", summary: "3개·4개 → 4개·5개", note: "직접 하는 비용 1~6은 그대로다. b가 5가 되자 일 4는 직접 하는 편이 더 싸고 일 5에서 비용이 같아진다. 가장 낮은 합계는 18에서 20으로 오른다." },
] as const;

function Choice({ y, b }: { y: number; b: number }) {
  return (
    <g>
      <text x={X0} y={y + 18} fontSize={12} fontWeight={700} fill="#64748b">b = {b}</text>
      {INSIDE.map((a, i) => {
        const x = 72 + i * 46;
        const word = a < b ? "안" : a > b ? "밖" : "동률";
        return (
          <g key={a}>
            <rect x={x} y={y} width={42} height={28} rx={4} fill={a < b ? "#94a3b8" : "none"} stroke="#64748b" strokeWidth={1} strokeDasharray={a === b ? "3 2" : undefined} />
            <text x={x + 21} y={y + 18} textAnchor="middle" fontSize={11} fontWeight={700} fill={a < b ? "#0f172a" : "#64748b"}>{a}·{word}</text>
          </g>
        );
      })}
    </g>
  );
}

export default function RenegotiationViz() {
  return (
    <SceneShell
      eyebrow="밖의 비용 쌓기"
      title="재협상에 들 것으로 예상한 1을 더하면 b는 4에서 5로 오른다"
      description="가로 막대의 길이는 밖에 맡길 때 건당 드는 비용이다. 탐색과 협상, 확인에 든 돈, 재협상 비용 2와 확률 1/2, 그 결과인 b = 5는 설명을 위해 정했다(가정)."
      ariaLabel="밖의 비용 구성에 재협상 기대 비용을 더해 최저 개수가 옮겨 가는 과정"
      scenes={SCENES}
      render={(active) => {
        const offsets = PARTS.map((_, i) => PARTS.slice(0, i).reduce<number>((sum, part) => sum + part.size, 0));
        return (
          <svg viewBox="0 0 360 170" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {PARTS.map((part, i) => (
              <g key={part.name}>
                <rect x={X0 + offsets[i] * UNIT} y={10} width={part.size * UNIT} height={36} fill={part.fill} stroke="#64748b" strokeWidth={1} />
                <text x={X0 + (offsets[i] + part.size / 2) * UNIT} y={33} textAnchor="middle" fontSize={12} fontWeight={700} fill="#0f172a">{part.name} {part.size}</text>
              </g>
            ))}
            <rect x={X0 + 4 * UNIT} y={10} width={UNIT} height={36} fill={active >= 2 ? "#d97706" : "none"} stroke="#64748b" strokeWidth={1} strokeDasharray={active >= 2 ? undefined : "3 2"} />
            <text x={X0 + 4.5 * UNIT} y={33} textAnchor="middle" fontSize={11} fontWeight={700} fill={active >= 2 ? "#0f172a" : "#64748b"}>{active >= 1 ? "재협상 1" : "없음"}</text>

            {active === 1 && (
              <g>
                <rect x={X0} y={72} width={150} height={36} rx={4} fill="none" stroke="#64748b" strokeWidth={1} />
                <text x={X0 + 75} y={94} textAnchor="middle" fontSize={12} fill="#64748b">주문 ① 규격 그대로 · 0</text>
                <rect x={X0 + 170} y={72} width={150} height={36} rx={4} fill="#d97706" stroke="#64748b" strokeWidth={1} />
                <text x={X0 + 245} y={94} textAnchor="middle" fontSize={12} fontWeight={700} fill="#0f172a">주문 ② 규격 변경 · 2</text>
                <text x={180} y={134} textAnchor="middle" fontSize={13} fontWeight={700} fill="#2563eb">작업 하나당 평균 2 × 1/2 = 1</text>
              </g>
            )}
            {active === 2 && (
              <text x={180} y={96} textAnchor="middle" fontSize={13} fontWeight={700} fill="#2563eb">탐색 1 + 협상 1 + 확인 2 + 재협상 1 = 5</text>
            )}
            {active === 0 && (
              <text x={180} y={96} textAnchor="middle" fontSize={13} fontWeight={700} fill="#2563eb">탐색 1 + 협상 1 + 확인 2 = 4</text>
            )}
            {active === 3 && (
              <g>
                <Choice y={70} b={4} />
                <Choice y={112} b={5} />
                <text x={180} y={162} textAnchor="middle" fontSize={11} fill="#64748b">칸 = 일의 안쪽 비용·선택</text>
              </g>
            )}
          </svg>
        );
      }}
    />
  );
}
