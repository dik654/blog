import SceneShell from "./SceneShell";

/**
 * 본문 대응: #indexing-2d — 16×16과 32×8은 모두 256 threads지만 같은 warp가 지나는 행이 달라질 수 있다.
 * Thread 번호를 x축부터 센다고 놓으면(가정) 워프 하나(32개)는 16×16에서 2행, 32×8에서 1행.
 * 256÷32 = 8 warps. 가장자리 칸: 2(16+16)−4 = 60, 2(32+8)−4 = 76.
 */
const C = 6;
const A_X = 12;
const B_X = 152;
const TOP = 28;
const BLUE = "#2563eb";
const AMBER = "#d97706";
const LINE = "#94a3b8";
const INK = "#64748b";
const SHAPES = [
  { x: A_X, w: 16, h: 16, name: "16 × 16" },
  { x: B_X, w: 32, h: 8, name: "32 × 8" },
];

const SCENES = [
  { label: "두 블록의 칸 수", summary: "16 × 16 = 32 × 8 = 256", note: "한 칸이 스레드 하나다. 두 블록 모두 스레드가 256개다. 모양이 달라도 각 축에서 블록 수를 올림하면 같은 입력을 모두 처리할 수 있다." },
  { label: "첫 워프가 지나는 행", summary: "두 행과 한 행", note: "x축부터 스레드 번호를 세면 첫 워프의 32개는 16 × 16에서 두 행을 지난다. 32 × 8에서는 한 행에 들어간다." },
  { label: "블록 전체를 워프로 나누면?", summary: "256 ÷ 32 = 워프 8개", note: "한 색 띠가 워프 하나다. 양쪽 모두 워프 8개다. 워프 하나가 지나는 행은 16 × 16에서 두 행이고 32 × 8에서 한 행이다." },
  { label: "가장자리만 세면?", summary: "가장자리 60칸과 76칸", note: "가장자리는 16 × 16에서 60칸이고 32 × 8에서 76칸이다. 한 행의 이웃 값을 읽을 때와 경계까지 복사할 때 유리한 모양이 다를 수 있다. 답이 맞는지 확인한 뒤 실제 요청량과 시간으로 비교한다." },
] as const;

function warpOf(col: number, row: number, width: number) {
  return Math.floor((row * width + col) / 32);
}

export default function BlockShapeViz() {
  return (
    <SceneShell
      eyebrow="블록 모양과 워프"
      title="스레드 수가 같아도 블록 모양에 따라 한 워프가 지나는 행이 달라진다"
      description="두 블록의 축척은 같다. 한 칸은 스레드 하나다. 가로가 x축인 열이고 세로가 y축인 행이다."
      note="그림은 x축부터 번호를 매긴다. 두 모양의 속도는 측정하지 않았다."
      ariaLabel="16 곱하기 16과 32 곱하기 8 블록의 워프별 위치 비교"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox="0 0 360 140" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          {SHAPES.map((shape) => (
            <g key={shape.name}>
              <text x={shape.x} y={TOP - 8} fontSize={12} fontWeight={700} fill={INK}>{shape.name}</text>
              {Array.from({ length: shape.w * shape.h }, (_, index) => {
                const col = index % shape.w;
                const row = Math.floor(index / shape.w);
                const warp = warpOf(col, row, shape.w);
                const edge = col === 0 || row === 0 || col === shape.w - 1 || row === shape.h - 1;
                const fill =
                  active === 1 ? (warp === 0 ? BLUE : "none")
                  : active === 2 ? (warp % 2 === 0 ? BLUE : "#93c5fd")
                  : active === 3 ? (edge ? AMBER : "none")
                  : "none";
                return <rect key={index} x={shape.x + col * C} y={TOP + row * C} width={C} height={C} fill={fill} stroke={LINE} strokeWidth={0.5} />;
              })}
            </g>
          ))}
          {active === 1 && (
            <>
              <text x={B_X} y={TOP + 8 * C + 18} fontSize={12} fontWeight={700} fill={BLUE}>첫 워프 = 32칸 · 행 0 하나</text>
              <text x={B_X} y={TOP + 8 * C + 36} fontSize={12} fontWeight={700} fill={BLUE}>16×16에서는 행 0·1 두 줄</text>
            </>
          )}
          {active === 2 && (
            <text x={B_X} y={TOP + 8 * C + 18} fontSize={12} fontWeight={700} fill={BLUE}>같은 색 띠 하나 = 워프 하나</text>
          )}
          {active === 3 && (
            <text x={B_X} y={TOP + 8 * C + 18} fontSize={12} fontWeight={700} fill={AMBER}>칠한 칸 = 가장자리</text>
          )}
          {active === 0 && (
            <text x={B_X} y={TOP + 8 * C + 18} fontSize={12} fontWeight={700} fill={INK}>둘 다 256칸</text>
          )}
        </svg>
      )}
    />
  );
}
