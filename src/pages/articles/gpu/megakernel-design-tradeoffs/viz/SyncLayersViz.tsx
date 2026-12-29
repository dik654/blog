import SceneShell from "./SceneShell";

/**
 * 본문 대응: #task-loop — 이름이 비슷한 동기화 네 가지를 범위가 넓은 순서로 놓는다.
 * 같은 시간 띠에서 누가 누구를 기다리는지만 바꿔 그린다. 막대 길이는 모두 그림용 가정이다.
 */
type Kind = "a" | "b" | "wait" | "idle" | "tma";
type Bar = { lane: number; t0: number; t1: number; kind: Kind; label: string };
type Mark = { t: number; from: number; to: number };

const SCENES = [
  { label: "커널 사이", summary: "앞 커널이 모두 끝나야 시작한다", note: "같은 스트림에서 순서대로 실행하면 앞 커널의 모든 블록이 끝나고 그 결과가 보일 때 다음 커널이 시작한다. 커널 경계에서 앞선 연산을 기다리는 방식이다." },
  { label: "격자 전체", summary: "grid.sync()로 모두를 기다린다", note: "협력 실행을 요청하고 모든 블록이 SM에 함께 상주할 수 있게 해야 한다. 연산마다 부르면 앞 커널 전체를 기다리던 때와 같아진다." },
  { label: "작업 사이", summary: "필요한 카운터만 확인한다", note: "SM1의 B0만 A0의 카운터를 기다린다. 다른 SM은 각자 필요한 일이 끝나면 다음 작업을 한다. 메가커널 안에서 동기화하는 방식이다." },
  { label: "블록 안", summary: "이름을 붙인 배리어로 순서를 정한다", note: "한 블록에서 워프를 여러 그룹으로 나눈다. 플래시어텐션 3에서는 생산자가 TMA로 데이터를 옮긴다. 두 소비자 그룹은 배리어에 맞춰 행렬 곱셈과 소프트맥스를 번갈아 실행한다." },
] as const;

const LANES: readonly (readonly string[])[] = [
  ["SM0", "SM1", "SM2", "SM3"],
  ["블록0", "블록1", "블록2", "블록3"],
  ["SM0", "SM1", "SM2", "SM3"],
  ["생산자", "소비1", "소비2", ""],
];

const BARS: readonly (readonly Bar[])[] = [
  [
    { lane: 0, t0: 0, t1: 5, kind: "a", label: "A" },
    { lane: 1, t0: 0, t1: 5, kind: "a", label: "A" },
    { lane: 2, t0: 0, t1: 3, kind: "a", label: "A" },
    { lane: 3, t0: 0, t1: 3, kind: "a", label: "A" },
    { lane: 2, t0: 3, t1: 5, kind: "idle", label: "빔" },
    { lane: 3, t0: 3, t1: 5, kind: "idle", label: "빔" },
    { lane: 0, t0: 5, t1: 9, kind: "b", label: "B" },
    { lane: 1, t0: 5, t1: 9, kind: "b", label: "B" },
    { lane: 2, t0: 5, t1: 9, kind: "b", label: "B" },
    { lane: 3, t0: 5, t1: 9, kind: "b", label: "B" },
  ],
  [
    { lane: 0, t0: 0, t1: 5, kind: "a", label: "일" },
    { lane: 1, t0: 0, t1: 3, kind: "a", label: "일" },
    { lane: 2, t0: 0, t1: 4, kind: "a", label: "일" },
    { lane: 3, t0: 0, t1: 2, kind: "a", label: "일" },
    { lane: 1, t0: 3, t1: 5, kind: "wait", label: "대기" },
    { lane: 2, t0: 4, t1: 5, kind: "wait", label: "" },
    { lane: 3, t0: 2, t1: 5, kind: "wait", label: "대기" },
    { lane: 0, t0: 5, t1: 9, kind: "b", label: "다음 일" },
    { lane: 1, t0: 5, t1: 9, kind: "b", label: "다음 일" },
    { lane: 2, t0: 5, t1: 9, kind: "b", label: "다음 일" },
    { lane: 3, t0: 5, t1: 9, kind: "b", label: "다음 일" },
  ],
  [
    { lane: 0, t0: 0, t1: 5, kind: "a", label: "A0" },
    { lane: 0, t0: 5, t1: 9, kind: "b", label: "B3" },
    { lane: 1, t0: 0, t1: 3, kind: "a", label: "A1" },
    { lane: 1, t0: 3, t1: 5, kind: "wait", label: "대기" },
    { lane: 1, t0: 5, t1: 9, kind: "b", label: "B0" },
    { lane: 2, t0: 0, t1: 3, kind: "a", label: "A2" },
    { lane: 2, t0: 3, t1: 7, kind: "b", label: "B2" },
    { lane: 3, t0: 0, t1: 2, kind: "a", label: "A3" },
    { lane: 3, t0: 2, t1: 6, kind: "b", label: "B1" },
  ],
  [
    { lane: 0, t0: 0, t1: 3, kind: "tma", label: "TMA" },
    { lane: 0, t0: 3, t1: 6, kind: "tma", label: "TMA" },
    { lane: 0, t0: 6, t1: 9, kind: "tma", label: "TMA" },
    { lane: 1, t0: 0, t1: 3, kind: "a", label: "GEMM" },
    { lane: 1, t0: 3, t1: 6, kind: "b", label: "softmax" },
    { lane: 1, t0: 6, t1: 9, kind: "a", label: "GEMM" },
    { lane: 2, t0: 0, t1: 3, kind: "b", label: "softmax" },
    { lane: 2, t0: 3, t1: 6, kind: "a", label: "GEMM" },
    { lane: 2, t0: 6, t1: 9, kind: "b", label: "softmax" },
  ],
];

const MARKS: readonly (readonly Mark[])[] = [
  [{ t: 5, from: 0, to: 3 }],
  [{ t: 5, from: 0, to: 3 }],
  [{ t: 5, from: 0, to: 1 }],
  [{ t: 3, from: 0, to: 2 }, { t: 6, from: 0, to: 2 }],
];

const FILL: Record<Kind, { fill: string; stroke: string; dash?: string }> = {
  a: { fill: "#2563eb26", stroke: "#2563eb" },
  b: { fill: "#05966926", stroke: "#059669" },
  wait: { fill: "#d9770626", stroke: "#d97706", dash: "3 2" },
  idle: { fill: "none", stroke: "#94a3b8", dash: "3 2" },
  tma: { fill: "#64748b26", stroke: "#64748b" },
};

const X0 = 62;
const X1 = 350;
const LANE_H = 30;
const px = (t: number) => X0 + ((X1 - X0) * t) / 9;

export default function SyncLayersViz() {
  return (
    <SceneShell
      eyebrow="동기화의 범위"
      title="누가 누구를 기다려야 할까"
      description="격자는 커널의 모든 블록을 가리킨다. SM은 블록이 실행되는 장치다. 붉은 점선에서 동기화한다. 막대 길이는 예시다."
      ariaLabel="커널 사이, 격자 전체, 작업 사이, 블록 안에서 누가 누구를 기다리는지 나타낸 시간표"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0">
          <div className="grid grid-cols-4 gap-1 text-center text-[11px] leading-4">
            {SCENES.map((scene, index) => (
              <span
                key={scene.label}
                className={`rounded border px-1 py-1 ${index === active ? "border-primary bg-primary/10 font-bold" : "border-border text-muted-foreground"}`}
              >
                {scene.label}
              </span>
            ))}
          </div>
          <svg viewBox="0 0 360 128" className="mx-auto mt-3 block w-full max-w-[28rem]" role="img" aria-label={`${SCENES[active].label} 동기화의 시간 띠`}>
            {LANES[active].map((name, lane) => (
              <text key={lane} x={X0 - 5} y={lane * LANE_H + 21} textAnchor="end" fontSize="14" fill="currentColor">{name}</text>
            ))}
            {BARS[active].map((bar, index) => {
              const style = FILL[bar.kind];
              return (
                <g key={index}>
                  <rect x={px(bar.t0)} y={bar.lane * LANE_H + 4} width={px(bar.t1) - px(bar.t0) - 1} height={LANE_H - 7} fill={style.fill} stroke={style.stroke} strokeWidth="1" strokeDasharray={style.dash} />
                  {bar.label && (
                    <text x={(px(bar.t0) + px(bar.t1)) / 2} y={bar.lane * LANE_H + 20} textAnchor="middle" fontSize="14" fill="currentColor">{bar.label}</text>
                  )}
                </g>
              );
            })}
            {MARKS[active].map((mark, index) => (
              <line key={index} x1={px(mark.t)} y1={mark.from * LANE_H + 1} x2={px(mark.t)} y2={mark.to * LANE_H + LANE_H} stroke="#dc2626" strokeWidth="1.25" strokeDasharray="4 2" />
            ))}
          </svg>
        </div>
      )}
    />
  );
}
