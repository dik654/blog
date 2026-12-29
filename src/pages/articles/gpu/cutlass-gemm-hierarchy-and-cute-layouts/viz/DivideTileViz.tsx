import SceneShell from "./SceneShell";

/**
 * 본문 대응: #cute-layout — 열 우선 (128,128):(1,128) 을 (16,8) tile 로 logical divide.
 * 결과 ((16,8),(8,16)):((1,128),(16,1024)). M 방향 tile 8개 × N 방향 tile 16개.
 * tile 번호 (2,3) → 행 32, 열 24 에서 시작 → 32 + 24·128 = 2·16 + 3·1024 = 3,104.
 */
const TILES_M = 8;
const TILES_N = 16;
const TW = 18;
const TH = 30;
const X0 = 34;
const Y0 = 30;
const W = X0 + TILES_N * TW + 12;
const H = Y0 + TILES_M * TH + 24;

const SCENES = [
  { label: "원래 배치", summary: "(128,128):(1,128)", focus: "none", note: "열 우선이므로 한 행을 내려가면 1, 한 열을 오른쪽으로 가면 128이 늘어난다. 타일을 나누기 전의 배치다." },
  { label: "타일 안의 위치", summary: "(16,8):(1,128)", focus: "inner", note: "16×8 타일 안에서는 한 행을 내려가면 1, 한 열을 움직이면 128이 늘어난다. 원래 간격과 같다." },
  { label: "타일 번호", summary: "(8,16):(16,1024)", focus: "outer", note: "아래 타일까지는 16행이라 16, 오른쪽 타일까지는 8열이라 8 × 128 = 1,024가 늘어난다. 세로로 8개, 가로로 16개 타일이 놓인다." },
  { label: "타일 (2,3) 선택", summary: "2·16 + 3·1024 = 3,104", focus: "pick", note: "번호를 (2,3)으로 고정하면 행 32, 열 24에서 시작하는 16×8 조각이 남는다. 시작점은 32 + 24 × 128 = 3,104다. 값을 옮길 필요가 없다." },
] as const;

export default function DivideTileViz() {
  return (
    <SceneShell
      eyebrow="타일 나누기"
      title="128×128칸을 16×8씩 나눠 안팎의 간격을 따로 구한다"
      description="큰 사각형은 열 우선 128×128칸이다. 작은 한 칸이 16행과 8열로 이뤄진 타일이다. 위 번호는 N 방향, 왼쪽 번호는 M 방향의 타일 번호다."
      ariaLabel="128×128칸을 가로 16개와 세로 8개 타일로 나눠 (2,3)의 시작점 3,104를 찾는 과정"
      scenes={SCENES}
      render={(active) => {
        const focus = SCENES[active].focus;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto block w-full max-w-[34rem]" role="img" aria-label="타일을 나눈 격자">
            {Array.from({ length: TILES_N }, (_, j) => (
              <text key={`n${j}`} x={X0 + j * TW + TW / 2} y={Y0 - 8} textAnchor="middle" fontSize={8} className="fill-muted-foreground" opacity={focus === "none" ? 0.3 : 1}>
                {j}
              </text>
            ))}
            {Array.from({ length: TILES_M }, (_, i) => (
              <text key={`m${i}`} x={X0 - 6} y={Y0 + i * TH + TH / 2 + 3} textAnchor="end" fontSize={8} className="fill-muted-foreground" opacity={focus === "none" ? 0.3 : 1}>
                {i}
              </text>
            ))}
            {Array.from({ length: TILES_M }, (_, i) =>
              Array.from({ length: TILES_N }, (_, j) => {
                const picked = focus === "pick" && i === 2 && j === 3;
                const first = focus === "inner" && i === 0 && j === 0;
                const stepTile = focus === "outer" && ((i === 0 && j === 0) || (i === 1 && j === 0) || (i === 0 && j === 1));
                const on = picked || first || stepTile;
                return (
                  <rect
                    key={`${i}-${j}`}
                    x={X0 + j * TW}
                    y={Y0 + i * TH}
                    width={TW}
                    height={TH}
                    fill={on ? (picked ? "#dc2626" : "#2563eb") : "#94a3b8"}
                    fillOpacity={on ? 0.28 : 0.08}
                    stroke="#94a3b8"
                    strokeOpacity={focus === "none" ? 0 : 0.6}
                    strokeWidth={1}
                  />
                );
              }),
            )}
            <rect x={X0} y={Y0} width={TILES_N * TW} height={TILES_M * TH} fill="none" stroke="#64748b" strokeWidth={1} />
            {focus === "none" && (
              <g>
                <line x1={X0 + 4} x2={X0 + 4} y1={Y0 + 6} y2={Y0 + 40} stroke="#2563eb" strokeWidth={1.25} />
                <text x={X0 + 9} y={Y0 + 30} fontSize={9} className="fill-foreground">한 행 아래로 +1</text>
                <line x1={X0 + 6} x2={X0 + 60} y1={Y0 + 52} y2={Y0 + 52} stroke="#d97706" strokeWidth={1.25} />
                <text x={X0 + 6} y={Y0 + 66} fontSize={9} className="fill-foreground">한 열 옆으로 +128</text>
              </g>
            )}
            {focus === "inner" && (
              <text x={X0 + TW + 6} y={Y0 + 18} fontSize={9} className="fill-foreground">← 이 칸 하나 = 16행 × 8열</text>
            )}
            {focus === "outer" && (
              <g>
                <text x={X0 + 2 * TW + 6} y={Y0 + 18} fontSize={9} className="fill-foreground">← 오른쪽 8열 +1,024</text>
                <text x={X0 + TW + 6} y={Y0 + TH + 20} fontSize={9} className="fill-foreground">← 아래로 16행 +16</text>
              </g>
            )}
            {focus === "pick" && (
              <text x={X0 + 4 * TW + 6} y={Y0 + 2 * TH + 20} fontSize={9} className="fill-foreground">← (2,3)은 32행 24열부터</text>
            )}
            <text x={X0} y={H - 6} fontSize={9} className="fill-muted-foreground">M 방향 8개 × N 방향 16개 = 타일 128개</text>
          </svg>
        );
      }}
    />
  );
}
