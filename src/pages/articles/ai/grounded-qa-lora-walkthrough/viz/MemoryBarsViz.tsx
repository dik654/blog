import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: run(6절) 계산 장부. 가정한 구조(40억, 36층, 배치 4, 길이 1,400)의 메모리 덩어리(GB).
 * 기반 가중치 2.07, 어댑터 장부 0.53, 층 입력 1.03, 로짓 1.68, 합 5.3. 로짓을 32비트로 올리면 3.36이 더 들어 약 8.7. 실제 사용량이 아니라 견적이다.
 */
const W = 460;
const H = 176;
const X0 = 24;
const X1 = 440;
const CAP = 24;
const x = (g: number) => X0 + (g / CAP) * (X1 - X0);

const PARTS = [
  { name: "가중치", g: 2.07, color: "#2563eb" },
  { name: "어댑터", g: 0.53, color: "#16a34a" },
  { name: "층 입력", g: 1.03, color: "#f59e0b" },
  { name: "로짓", g: 1.68, color: "#dc2626" },
] as const;
const EXTRA = 3.36;

interface Scene extends ShellScene {
  parts: number;
  extra?: boolean;
}

const SCENES: readonly Scene[] = [
  { label: "가중치", summary: "2.07GB", note: "40억 매개변수를 4비트로 올리면 가장 큰 덩어리가 2.07GB입니다. 24GB 카드의 10분의 1이 못 됩니다.", parts: 1 },
  { label: "어댑터", summary: "+0.53GB", note: "LoRA 33,030,144개에 값, 기울기, Adam 상태 둘을 붙여도 0.53GB입니다. 랭크를 줄여도 여기서는 거의 못 덜어 냅니다.", parts: 2 },
  { label: "층 입력", summary: "+1.03GB", note: "체크포인팅이 켜져 있으면 층마다 입력만 남겨 1.03GB입니다. 이 덩어리는 길이와 배치에 비례합니다.", parts: 3 },
  { label: "로짓", summary: "합 5.3GB", note: "어휘가 15만이라 마지막 출력이 1.68GB로 가중치 다음입니다. 길이와 배치에 비례하는 두 덩어리가 나머지를 정합니다.", parts: 4 },
  { label: "32비트 로짓", summary: "약 8.7GB", note: "로짓을 32비트로 올리면 3.36GB가 더 붙어 약 8.7GB가 됩니다. 계산 작업 공간은 따로 더해지니 한 스텝을 돌려 최대 사용량을 재야 합니다.", parts: 4, extra: true },
];

export default function MemoryBarsViz() {
  return (
    <SceneShell
      eyebrow="메모리 덩어리"
      title="24GB 안에서 네 덩어리가 차지하는 몫"
      description="가로는 GB(0~24), 한 줄이 카드 한 장입니다. 구조와 길이는 가정이고 실제 사용량이 아니라 견적입니다."
      note="가정한 구조의 자리수 견적이며 측정값이 아닙니다."
      ariaLabel="메모리 덩어리 장면 선택"
      scenes={SCENES}
      render={(active) => {
        const sc = SCENES[active];
        let acc = 0;
        const total = PARTS.slice(0, sc.parts).reduce((s, p) => s + p.g, 0) + (sc.extra ? EXTRA : 0);
        return (
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="메모리 덩어리를 쌓은 막대" className="h-auto w-full">
            <rect x={x(0)} y={50} width={x(CAP) - x(0)} height={40} fill="none" stroke="currentColor" strokeOpacity={0.4} strokeWidth={1} />
            {PARTS.slice(0, sc.parts).map((p) => {
              const x0 = x(acc);
              acc += p.g;
              return (
                <g key={p.name}>
                  <rect x={x0} y={51} width={x(acc) - x0} height={38} fill={p.color} fillOpacity={0.55} />
                  <text x={x0 + (x(acc) - x0) / 2} y={44} textAnchor="middle" fontSize={9} fill="currentColor">
                    {p.name} {p.g}
                  </text>
                </g>
              );
            })}
            {sc.extra && (
              <g>
                <rect x={x(acc)} y={51} width={x(acc + EXTRA) - x(acc)} height={38} fill="#dc2626" fillOpacity={0.25} stroke="#dc2626" strokeDasharray="3 2" strokeWidth={1} />
                <text x={x(acc) + (x(acc + EXTRA) - x(acc)) / 2} y={44} textAnchor="middle" fontSize={9} fill="currentColor">
                  32비트 {EXTRA}
                </text>
              </g>
            )}
            {[0, 6, 12, 18, 24].map((g) => (
              <text key={g} x={x(g)} y={108} textAnchor={g === 0 ? "start" : g === CAP ? "end" : "middle"} fontSize={9} fill="currentColor" fillOpacity={0.7}>
                {g}GB
              </text>
            ))}
            <text x={X0} y={140} fontSize={14} fontWeight={700} fill="currentColor">
              합 약 {total.toFixed(1)}GB
            </text>
            <text x={X0} y={160} fontSize={11} fill="currentColor" fillOpacity={0.8}>
              카드 24GB 중 {Math.round((total / CAP) * 100)}%
            </text>
          </svg>
        );
      }}
    />
  );
}
