import SceneShell from "./SceneShell";

/**
 * 본문 대응: #divergence — 가로 lane 32칸, 세로 issue slot. 같은 축척에서 세 경우를 비교한다.
 * 10 slot 320/320, 20 slot 320/640 = 50%, 40 slot 340/1280 = 26.5625%.
 */
const LEFT = 42;
const TOP = 22;
const LANE = 9;
const SLOT = 6;
const INK = "#64748b";
const PATH_A = "#2563eb";
const PATH_B = "#d97706";

const BLOCKS = [
  { slots: 10, paths: [{ lane: 0, lanes: 32, from: 0, to: 10, color: PATH_A, text: "모두 같은 경로 · 명령 10개" }] },
  {
    slots: 20,
    paths: [
      { lane: 0, lanes: 16, from: 0, to: 10, color: PATH_A, text: "경로 A · 명령 10개" },
      { lane: 16, lanes: 16, from: 10, to: 20, color: PATH_B, text: "경로 B · 명령 10개" },
    ],
  },
  {
    slots: 40,
    paths: [
      { lane: 0, lanes: 1, from: 0, to: 30, color: PATH_B, text: "예외 경로 · 레인 1개 · 명령 30개" },
      { lane: 1, lanes: 31, from: 30, to: 40, color: PATH_A, text: "레인 31개 · 명령 10개" },
    ],
  },
] as const;

const SCENES = [
  { label: "한 경로", summary: "슬롯 10개 · 320/320 = 100%", note: "레인 32개가 모두 같은 명령 10개를 실행한다. 슬롯 열 개의 모든 자리를 쓰는 경우를 비교 기준으로 삼는다." },
  { label: "16개씩 갈릴 때", summary: "슬롯 20개 · 320/640 = 50%", note: "두 경로를 따로 발행하므로 슬롯을 20개 쓴다. 유효한 레인 명령은 160 + 160 = 320개로 가능한 32 × 20 = 640자리의 절반이다." },
  { label: "한 레인만 긴 경로", summary: "슬롯 40개 · 340/1,280 = 26.5625%", note: "유효한 레인 명령은 30 + 310 = 340개다. 기준보다 슬롯을 네 배 써도 시간까지 네 배라고 단정할 수 없다. 컴파일러가 짧은 분기를 조건부 실행(predication)으로 바꾸거나 경로를 최적화할 수도 있다." },
] as const;

export default function LaneOccupancyViz() {
  return (
    <SceneShell
      eyebrow="워프 안의 참여 자리"
      title="두 경로를 따로 발행하면 몇 자리가 빌까?"
      description="가로 32칸은 레인이고 한 줄은 발행 슬롯 하나다. 파랑과 주황은 명령을 수행한 자리이고 회색은 쉰 자리다. 분기와 재합류 명령은 생략했다. 실행 순서와 예외 레인의 위치는 가정이다."
      ariaLabel="경로가 갈릴 때 레인과 슬롯의 사용률 비교"
      scenes={SCENES}
      render={(index) => {
        const block = BLOCKS[index];
        return (
          <svg viewBox="0 0 360 272" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[index].label}: ${SCENES[index].summary}`}>
            <text x={LEFT} y={14} fontSize={12} fill={INK}>lane 1 → 32</text>
            <rect x={LEFT} y={TOP} width={32 * LANE} height={block.slots * SLOT} fill="#94a3b8" opacity={0.2} stroke="#94a3b8" strokeWidth={1} />
            {block.paths.map((path) => (
              <g key={path.text}>
                <rect x={LEFT + path.lane * LANE} y={TOP + path.from * SLOT} width={path.lanes * LANE} height={(path.to - path.from) * SLOT} fill={path.color} />
                <text x={path.lanes === 1 ? LEFT + LANE + 8 : LEFT + path.lane * LANE + (path.lanes * LANE) / 2} y={TOP + path.from * SLOT + ((path.to - path.from) * SLOT) / 2 + 4} textAnchor={path.lanes === 1 ? "start" : "middle"} fontSize={12} fontWeight={700} fill={path.lanes === 1 ? PATH_B : "#ffffff"}>
                  {path.text}
                </text>
              </g>
            ))}
            {[10, 20, 30, 40].map((tick) => (
              <g key={tick}>
                <line x1={LEFT - 4} x2={LEFT} y1={TOP + tick * SLOT} y2={TOP + tick * SLOT} stroke={INK} strokeWidth={1} />
                <text x={LEFT - 7} y={TOP + tick * SLOT + 4} textAnchor="end" fontSize={11} fill={INK}>{tick}</text>
              </g>
            ))}
            <text x={LEFT - 7} y={TOP + 9} textAnchor="end" fontSize={11} fill={INK}>slot</text>
          </svg>
        );
      }}
    />
  );
}
