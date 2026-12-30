import SceneShell from "./SceneShell";

/**
 * 본문 대응: #pos — phase0 판정 target×3 ≥ total×2, 합계 지분 100.
 * A·B·D = 10+20+40 = 70 → 210 ≥ 200 통과.
 * D 무응답 → A·B·C = 10+20+30 = 60 → 180 < 200 통과 못 함. 같은 3명이라도 결과가 다르다.
 */
const STAKES = [
  { name: "A", stake: 10 },
  { name: "B", stake: 20 },
  { name: "C", stake: 30 },
  { name: "D", stake: 40 },
] as const;
const STARTS = STAKES.map((_, index) => STAKES.slice(0, index).reduce<number>((sum, item) => sum + item.stake, 0));
const X0 = 12;
const W = 336;
const BAR_Y = 50;
const BAR_H = 56;
const SUM_Y = 152;
const xOf = (value: number) => X0 + (value / 100) * W;
const LINE_X = xOf(200 / 3);

const SCENES = [
  { label: "전체 지분과 2/3 선", voters: [] as readonly string[], off: [] as readonly string[], summary: "대상 지분×3 ≥ 100×2", note: "전체 지분은 100이다. 같은 대상에 투표한 지분에 3을 곱해 전체 지분의 2배 이상인지 본다. 점선은 100×2/3≈66.7인 지점을 표시한다." },
  { label: "A·B·D가 투표", voters: ["A", "B", "D"], off: [] as readonly string[], summary: "70×3 = 210 ≥ 200 · 통과", note: "A·B·D 세 사람의 지분 합은 10+20+40=70이다. 점선을 넘으므로 정당화(justification) 기준을 충족한다. 최종 확정까지는 조건이 더 남는다." },
  { label: "D가 응답하지 않음", voters: ["A", "B", "C"], off: ["D"], summary: "60×3 = 180 < 200 · 통과 못 함", note: "D의 지분 40이 빠지면 나머지가 모두 투표해도 10+20+30=60이다. 앞 장면과 똑같이 3명이 투표했지만 점선에 닿지 못한다. 서로 모순된 기록이 확정되는 일은 없지만 새 기록도 확정할 수 없다." },
] as const;

export default function StakeQuorumViz() {
  return (
    <SceneShell
      roomForSteps
      eyebrow="지분 2/3 판정"
      title="같은 대상에 표를 던진 지분이 전체의 2/3 이상일까?"
      description="막대 전체가 지분 100이다. 각 칸의 너비는 한 사람의 지분을 나타낸다. 같은 대상에 투표한 사람의 칸에만 색을 채운다."
      note="10·20·30·40은 설명을 위해 정한 지분이다(가정). 서명과 출발 지점, 시점 검사는 이미 통과했다고 본다."
      ariaLabel="합계 지분 100에서 투표 지분이 2/3 판정을 통과하는지 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const voters = new Set<string>(scene.voters);
        const off = new Set<string>(scene.off);
        const total = STAKES.filter((item) => voters.has(item.name)).reduce<number>((sum, item) => sum + item.stake, 0);
        const pass = total * 3 >= 200;
        return (
          <svg viewBox="0 0 360 202" className="mx-auto h-auto w-full max-w-[560px] text-[19px] @min-[280px]:text-[17px] @min-[340px]:text-[15px] @min-[410px]:text-[13px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            <text x={X0} y={BAR_Y - 10} fill="#475569">합계 지분 100</text>
            {STAKES.map((item, index) => {
              const x = xOf(STARTS[index]);
              const w = (item.stake / 100) * W;
              const voted = voters.has(item.name);
              const absent = off.has(item.name);
              return (
                <g key={item.name}>
                  <rect
                    x={x + 0.5}
                    y={BAR_Y}
                    width={w - 1}
                    height={BAR_H}
                    rx={3}
                    fill={voted ? "#1d4ed8" : "#f1f5f9"}
                    stroke={absent ? "#475569" : voted ? "#1d4ed8" : "#cbd5e1"}
                    strokeWidth={1}
                    strokeDasharray={absent ? "4 3" : undefined}
                  />
                  <text x={x + w / 2} y={BAR_Y + 21} textAnchor="middle" fontWeight={700} fill={voted ? "#ffffff" : "#475569"}>{item.name}</text>
                  <text x={x + w / 2} y={BAR_Y + 46} textAnchor="middle" fill={voted ? "#ffffff" : "#475569"}>{absent ? "무응답" : item.stake}</text>
                </g>
              );
            })}
            <line x1={LINE_X} x2={LINE_X} y1={BAR_Y - 22} y2={BAR_Y + BAR_H + 8} stroke="#ffffff" strokeWidth={1.25} aria-hidden="true" />
            <line x1={LINE_X} x2={LINE_X} y1={BAR_Y - 22} y2={BAR_Y + BAR_H + 8} stroke="#b91c1c" strokeWidth={1.25} strokeDasharray="4 3" />
            <text x={LINE_X} y={BAR_Y - 26} textAnchor="middle" fontWeight={700} fill="#b91c1c">2/3 ≈ 66.7</text>

            {active === 0 ? (
              <text x={X0} y={SUM_Y} fill="#475569">지분 합이 점선에 닿으면 통과</text>
            ) : (
              <>
                <rect x={X0 + 0.5} y={SUM_Y - 27} width={(total / 100) * W - 1} height={32} rx={2} fill={pass ? "#166534" : "#92400e"} />
                <text x={X0 + 6} y={SUM_Y - 4} fontWeight={700} fill="#ffffff">합 {total}</text>
                <line x1={LINE_X} x2={LINE_X} y1={SUM_Y - 32} y2={SUM_Y + 10} stroke="#ffffff" strokeWidth={1.25} aria-hidden="true" />
                <line x1={LINE_X} x2={LINE_X} y1={SUM_Y - 32} y2={SUM_Y + 10} stroke="#b91c1c" strokeWidth={1.25} strokeDasharray="4 3" />
                <text x={X0} y={SUM_Y + 32} fontWeight={700} fill={pass ? "#166534" : "#92400e"}>
                  {total}×3 = {total * 3} {pass ? "≥" : "<"} 200 · {pass ? "통과" : "통과 못 함"}
                </text>
              </>
            )}
          </svg>
        );
      }}
    />
  );
}
