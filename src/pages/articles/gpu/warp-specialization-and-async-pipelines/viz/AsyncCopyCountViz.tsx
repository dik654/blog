import SceneShell from "./SceneShell";

/**
 * 본문 대응: #async-copy — 같은 32 KB stage(A 16KiB + B 16KiB)를 채우는 명령 수.
 * cp.async: 128 × 16바이트 = 2KiB 한 줄, 32 KB ÷ 2 KB = 16줄, 128 × 16 = 2,048 명령.
 * TMA: 128×64 bf16 = 16KiB box 하나가 명령 1개, A·B 두 box = 명령 2개.
 */
const COLS = 128;
const ROWS = 16;
const GX = 52;
const GW = 292;
const CELL_W = GW / COLS;
const ROW_H = 7;
const GY = 30;
const SPLIT = 5;
const rowY = (row: number) => GY + row * ROW_H + (row >= 8 ? SPLIT : 0);

const SCENES = [
  { label: "cp.async 한 차례", summary: "128 × 16바이트 = 2KiB", count: "명령 128개", note: "작은 칸 하나가 한 스레드의 16바이트 명령이다. 스레드 128개가 한 번씩 내면 한 줄에 2KiB가 찬다. 주소는 각 스레드가 계산한다." },
  { label: "32KiB 채우기", summary: "128개씩 16번이면 2,048번이다", count: "명령 2,048개", note: "한 줄에 2KiB씩 16줄이 필요하다. 스레드마다 16번씩 모두 2,048번 명령을 내고 각자 주소를 구한다." },
  { label: "TMA 한 번", summary: "128 × 64 BF16 값은 16KiB다", count: "명령 1개", note: "스레드 하나가 cp.async.bulk.tensor 한 번으로 A의 16KiB를 옮긴다. TMA가 텐서 맵을 보고 주소를 구한다." },
  { label: "두 구역", summary: "2,048번에서 2번으로 줄어든다", count: "명령 2개", note: "B도 한 구역이라 두 번에 32KiB를 채운다. 스레드별 명령 수를 더하면 원래의 약 천 분의 일이다. 한 워프 안에서 대표 스레드 하나가 요청할 수 있다." },
] as const;

const C = { cp: "#0284c7", tma: "#d97706", empty: "#94a3b8" } as const;

export default function AsyncCopyCountViz() {
  return (
    <SceneShell
      eyebrow="명령 수 비교"
      title="32KiB를 채우는 데 cp.async는 2,048번, TMA는 두 번 요청한다"
      description="큰 사각형이 공유 메모리 한 칸이다. 위는 A의 16KiB, 아래는 B의 16KiB다. 텐서 맵에는 한 번에 옮길 직사각형 구역을 지정한다."
      ariaLabel="같은 32KiB를 cp.async 명령 2,048개와 TMA 명령 두 개로 채우는 모습"
      scenes={SCENES}
      render={(active) => {
        const tma = active >= 2;
        const rowsLit = active === 0 ? 1 : active === 1 ? ROWS : 0;
        const boxesLit = active === 2 ? 1 : active === 3 ? 2 : 0;
        return (
          <svg viewBox="0 0 360 196" className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={GX} y={18} fontSize={12} fontWeight={700} fill={tma ? C.tma : C.cp}>{tma ? "TMA는 한 구역씩" : "cp.async는 16바이트씩"}</text>
            <text x={GX + GW} y={18} textAnchor="end" fontSize={12} fill="currentColor" opacity={0.7}>{tma ? "A와 B 각 16KiB" : "128칸 = 2KiB"}</text>
            <text x={GX - 8} y={rowY(4)} textAnchor="end" fontSize={12} fontWeight={700} fill="currentColor">A</text>
            <text x={GX - 8} y={rowY(4) + 13} textAnchor="end" fontSize={12} fill="currentColor" opacity={0.7}>16KiB</text>
            <text x={GX - 8} y={rowY(12)} textAnchor="end" fontSize={12} fontWeight={700} fill="currentColor">B</text>
            <text x={GX - 8} y={rowY(12) + 13} textAnchor="end" fontSize={12} fill="currentColor" opacity={0.7}>16KiB</text>
            {[0, 8].map((start, half) => (
              <rect
                key={start}
                x={GX}
                y={rowY(start)}
                width={GW}
                height={ROW_H * 8}
                fill={half < boxesLit ? `${C.tma}40` : "none"}
                stroke={half < boxesLit ? C.tma : C.empty}
                strokeWidth={1}
              />
            ))}
            {Array.from({ length: rowsLit }, (_, row) =>
              Array.from({ length: COLS }, (_, col) => (
                <rect
                  key={`${row}-${col}`}
                  x={GX + col * CELL_W + 0.3}
                  y={rowY(row) + 0.6}
                  width={CELL_W - 0.6}
                  height={ROW_H - 1.2}
                  fill={`${C.cp}66`}
                />
              )),
            )}
            {active === 0 ? (
              <text x={GX + GW / 2} y={rowY(3) + 4} textAnchor="middle" fontSize={12} fill="currentColor" opacity={0.8}>↑ 첫 줄은 스레드 128개가 한 번씩 낸 cp.async</text>
            ) : null}
            {boxesLit >= 1 ? (
              <text x={GX + GW / 2} y={rowY(4) + 3} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tma}>128 × 64 · 명령 한 번</text>
            ) : null}
            {boxesLit === 2 ? (
              <text x={GX + GW / 2} y={rowY(12) + 3} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tma}>128 × 64 · 명령 한 번</text>
            ) : null}
            <text x={GX} y={rowY(15) + ROW_H + 22} fontSize={12} fill="currentColor" opacity={0.75}>{active === 1 ? "16줄 × 128칸" : tma ? `16KiB × ${boxesLit}` : "1줄 × 128칸"}</text>
            <text x={GX + GW} y={rowY(15) + ROW_H + 24} textAnchor="end" fontSize={13} fontWeight={700} fill={tma ? C.tma : C.cp}>{SCENES[active].count}</text>
          </svg>
        );
      }}
    />
  );
}
