import SceneShell from "./SceneShell";

/**
 * 본문 대응: #tv-partition — 128×32개 A tile 을 value (1,8)·thread (32,4) 로 옮기는 자리.
 * 한 번의 copy = 32 thread × 4 thread × 8 halves = 32×32. M 128 ÷ 32 = 4번.
 * partition_S 결과 (value 8, M 4, K 1) = 32개 = 16B copy 4번.
 * 그림 속 thread 하나의 위치(행 0·첫 16B 칸)는 설명용 가정이다. 본문은 thread layout 의 stride 를 적지 않는다.
 */
const ROWS = 128;
const CHUNKS = 4;
const RH = 2;
const CW = 46;
const X0 = 44;
const Y0 = 24;
const ROUND_COLORS = ["#2563eb", "#0f766e", "#7c3aed", "#d97706"] as const;

const SCENES = [
  { label: "값 배치 (1,8)", summary: "FP16 값 8개 = 16B", stage: 0, note: "K 방향으로 이어진 FP16 값 8개를 한 번에 복사하면 16바이트다. 가로 한 칸에 이 여덟 개가 들어간다. K 방향의 32개는 네 칸이다." },
  { label: "스레드 배치 (32,4)", summary: "32×32 = 1,024개", stage: 1, note: "스레드 128개를 M 방향 32개와 K 방향 4개로 놓으면 한 차례에 0~31번 행에서 네 칸씩 옮긴다. 모두 32×32개다." },
  { label: "M 방향 4번", summary: "128 ÷ 32 = 4", stage: 2, note: "같은 배치를 M 방향으로 32행씩 내려가며 네 번 쓰면 128×32 타일을 다 옮긴다." },
  { label: "한 스레드의 몫", summary: "(8, 4, 1) = 32개", stage: 3, note: "한 스레드는 네 차례에 걸쳐 16바이트씩 네 칸을 옮긴다. 한 번에 여덟 값, M 방향 네 번, K 방향 한 번으로 FP16 값 32개, 곧 64바이트다. 여기서는 첫 칸을 골라 표시했다." },
] as const;

export default function ThreadShareViz() {
  return (
    <SceneShell
      eyebrow="스레드별 분할"
      title="128×32 타일에서 한 스레드가 맡는 네 칸"
      description="세로는 A의 128행이다. 가로는 K 방향의 FP16 값 32개를 16바이트씩 나눈 네 칸이다. 전역 메모리에서 공유 메모리로 옮기는 과정을 나타냈다."
      ariaLabel="스레드 128개가 네 차례에 걸쳐 128×32 타일을 옮길 때 한 스레드가 네 칸을 맡는 과정"
      scenes={SCENES}
      render={(active) => {
        const stage = SCENES[active].stage;
        return (
          <svg viewBox={`0 0 340 ${Y0 + ROWS * RH + 30}`} className="mx-auto block w-full max-w-[26rem]" role="img" aria-label="A를 옮기는 스레드">
            {Array.from({ length: CHUNKS }, (_, c) => (
              <text key={`k${c}`} x={X0 + c * CW + CW / 2} y={Y0 - 8} textAnchor="middle" fontSize={9} className="fill-muted-foreground">
                K {c * 8}–{c * 8 + 7}
              </text>
            ))}
            {[0, 32, 64, 96, 127].map((r) => (
              <text key={`r${r}`} x={X0 - 5} y={Y0 + r * RH + 6} textAnchor="end" fontSize={9} className="fill-muted-foreground">
                {r}
              </text>
            ))}
            {Array.from({ length: 4 }, (_, round) =>
              Array.from({ length: CHUNKS }, (_, c) => {
                const covered = stage >= 2 || (stage === 1 && round === 0);
                return (
                  <rect
                    key={`${round}-${c}`}
                    x={X0 + c * CW}
                    y={Y0 + round * 32 * RH}
                    width={CW}
                    height={32 * RH}
                    fill={covered ? ROUND_COLORS[round] : "#94a3b8"}
                    fillOpacity={covered ? (stage === 3 ? 0.08 : 0.18) : 0.06}
                    stroke="#94a3b8"
                    strokeOpacity={0.5}
                    strokeWidth={1}
                  />
                );
              }),
            )}
            {Array.from({ length: 4 }, (_, round) => {
              const row = round * 32;
              const show = stage === 3 ? true : stage === 0 && round === 0;
              return show ? (
                <rect key={`m${round}`} x={X0} y={Y0 + row * RH} width={CW} height={5} fill="#dc2626" stroke="#dc2626" strokeWidth={1.25} />
              ) : null;
            })}
            {Array.from({ length: 4 }, (_, round) => {
              const y = Y0 + round * 32 * RH + 34;
              const text =
                stage === 0
                  ? round === 0
                    ? "← 빨간 띠는 16바이트"
                    : ""
                  : stage === 1
                    ? round === 0
                      ? "첫 복사 0~31행"
                      : ""
                    : stage === 2
                      ? `${round + 1}회차 ${round * 32}~${round * 32 + 31}행`
                      : `${round + 1}회 16B (${round * 32}행)`;
              return (
                <text key={`l${round}`} x={X0 + CHUNKS * CW + 10} y={y} fontSize={10} className="fill-foreground">
                  {text}
                </text>
              );
            })}
            <rect x={X0} y={Y0} width={CHUNKS * CW} height={ROWS * RH} fill="none" stroke="#64748b" strokeWidth={1} />
            <text x={X0} y={Y0 + ROWS * RH + 20} fontSize={9} className="fill-muted-foreground">
              tile 128×32개 = 8KiB
            </text>
          </svg>
        );
      }}
    />
  );
}
