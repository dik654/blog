import SceneShell from "./SceneShell";

/**
 * 본문 대응: #ptxas-optimizations — 문서 SASS에서 값을 쓴 명령부터 마지막으로 읽은 명령까지를 막대로 그린다.
 * 가로축은 명령 주소 순서(0010~00f0)이며 시간이 아니다. 막대 경계는 출력 예시의 피연산자에서 센 것이다.
 */
const SEGMENTS = [
  { row: 0, from: 4, to: 7, text: "4", group: 3 },
  { row: 1, from: 5, to: 10, text: "A 주소", group: 0 },
  { row: 1, from: 10, to: 14, text: "값 7", group: 1 },
  { row: 2, from: 5, to: 10, text: "A 주소", group: 0 },
  { row: 3, from: 6, to: 12, text: "B 주소", group: 2 },
  { row: 4, from: 6, to: 12, text: "B 주소", group: 2 },
  { row: 4, from: 12, to: 14, text: "값 5", group: 5 },
  { row: 5, from: 8, to: 15, text: "C 주소", group: 3 },
  { row: 6, from: 1, to: 7, text: "번호 3", group: 4 },
  { row: 6, from: 7, to: 13, text: "위치 3", group: 4 },
  { row: 6, from: 14, to: 15, text: "12", group: 4 },
] as const;
const ROW_NAMES = ["R0", "R2", "R3", "R4", "R5", "R6·R7", "R9"];
const TICKS = [
  { at: 1, text: "0010" },
  { at: 5, text: "0050" },
  { at: 10, text: "00a0" },
  { at: 12, text: "00c0" },
  { at: 15, text: "00f0" },
];
const LEFT = 48;
const STEP = 19;
const ROW_H = 24;
const TOP = 8;
const x = (at: number) => LEFT + (at - 1) * STEP + STEP / 2;

const SCENES = [
  { label: "A의 주소", summary: "R2·R3 = R2.64", note: "R2.64는 나란한 32비트 두 자리로 주소 하나를 나타낸다. 막대는 값을 쓴 명령부터 마지막으로 읽은 명령까지의 생존 구간이다.", groups: [0], mark: null },
  { label: "주소를 다 쓴 자리", summary: "00a0: R2 ← 7", note: "00a0의 LDG.E가 주소를 마지막으로 읽고 같은 R2에 값 7을 쓴다. 두 값이 필요할 때가 겹치지 않아 한 자리를 나눠 쓸 수 있다.", groups: [0, 1], mark: 10 },
  { label: "B의 주소와 값", summary: "00c0: R5 ← 5", note: "B의 주소를 담은 R4와 R5 중 이번에는 번호가 큰 R5에 5가 들어간다. 7과 5는 00e0의 FADD에서 읽을 때까지 함께 있어야 한다.", groups: [1, 2, 5], mark: 12 },
  { label: "배정량 확인", summary: "R9만으로는 부족", note: "R9에 스레드 번호 3과 위치 3, 합 12가 차례로 놓인다. R9가 보인다고 10개를 배정했다고 단정할 수 없다. 배정 단위와 자원 보고도 확인한다.", groups: [4], mark: null },
] as const;

export default function LiveRangeViz() {
  return (
    <SceneShell
      eyebrow="저장 자리의 재사용"
      title="앞 값을 마지막으로 읽은 자리에 다음 값을 담는다"
      description="가로는 SASS 명령 순서고 세로는 저장 자리다. 막대의 길이는 실행 시간이나 클록 수를 나타내지 않는다. R1과 UR 계열은 생략했다."
      ariaLabel="SASS 예시에서 R0부터 R9까지 각 저장 자리에 어떤 값이 어느 명령 구간 동안 살아 있는지 그린 막대"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const on = new Set<number>(scene.groups);
        const height = TOP + ROW_NAMES.length * ROW_H + 26;
        return (
          <svg viewBox={`0 0 ${LEFT + 15 * STEP + 4} ${height}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            {ROW_NAMES.map((name, row) => (
              <g key={name}>
                <text x={LEFT - 6} y={TOP + row * ROW_H + 15} textAnchor="end" fontSize={11} fontFamily="monospace" fill="#64748b">{name}</text>
                <line x1={LEFT} x2={LEFT + 15 * STEP} y1={TOP + row * ROW_H + 21.5} y2={TOP + row * ROW_H + 21.5} stroke="#94a3b8" strokeWidth={1} opacity={0.3} />
              </g>
            ))}
            {SEGMENTS.map((segment) => {
              const bright = on.has(segment.group);
              const left = x(segment.from);
              const width = x(segment.to) - left;
              const y = TOP + segment.row * ROW_H;
              return (
                <g key={`${segment.row}-${segment.from}`}>
                  <rect x={left + 1} y={y + 1} width={Math.max(width - 2, 14)} height={18} rx={2} fill={segment.group === 1 || segment.group === 5 ? "#d97706" : "#2563eb"} fillOpacity={bright ? 0.9 : 0.14} />
                  <text x={left + Math.max(width, 16) / 2} y={y + 14} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={bright ? "#ffffff" : "#64748b"}>{segment.text}</text>
                </g>
              );
            })}
            {scene.mark !== null && (
              <line x1={x(scene.mark)} x2={x(scene.mark)} y1={TOP} y2={TOP + ROW_NAMES.length * ROW_H} stroke="#dc2626" strokeWidth={1.25} strokeDasharray="3 2" />
            )}
            {TICKS.map((tick) => (
              <text key={tick.at} x={x(tick.at)} y={height - 8} textAnchor="middle" fontSize={10} fontFamily="monospace" fill={scene.mark === tick.at ? "#dc2626" : "#64748b"} fontWeight={scene.mark === tick.at ? 700 : 400}>{tick.text}</text>
            ))}
          </svg>
        );
      }}
    />
  );
}
