import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: #launch-and-autotune — 출력 tile 128×128 = 16,384.
 * num_warps 8: 8×32 = 256 thread, warp당 2,048, thread당 64. num_warps 4: 128 thread, thread당 128.
 * 16×16칸의 한 칸이 accumulator 64개이므로 칸 수를 그대로 셀 수 있습니다.
 */
const SCENES: readonly (ShellScene & { warps: number; threads: number; perWarp: number; perThread: number })[] = [
  { label: "출력 타일 한 장", summary: "128 × 128 = 16,384", note: "출력 타일의 모든 자리에 FP32 누산값이 하나씩 필요하다. 16,384개를 레지스터에 나눠 둔다.", warps: 0, threads: 0, perWarp: 0, perThread: 0 },
  { label: "워프 8개로 나누기", summary: "16,384 ÷ 8 = 2,048", note: "num_warps가 8이면 한 줄의 띠를 워프 하나가 맡는다. 32칸에 64개씩 모두 2,048개다.", warps: 8, threads: 0, perWarp: 2048, perThread: 0 },
  { label: "스레드로 나누기", summary: "16,384 ÷ 256 = 64", note: "워프 8개에 32개씩 스레드 256개가 나눠 맡는다. 한 칸에 있는 FP32 누산값 64개가 한 스레드의 몫이다.", warps: 8, threads: 256, perWarp: 2048, perThread: 64 },
  { label: "워프를 4개로 줄이기", summary: "16,384 ÷ 128 = 128", note: "스레드 128개로 나누면 한 스레드에 누산값 128개가 돌아간다. 한 스레드가 두 칸을 맡아 레지스터가 더 필요하다.", warps: 4, threads: 128, perWarp: 4096, perThread: 128 },
];

const CELL = 15;
const SIDE = 16;
const STRIPE = ["#2563eb", "#d97706"];

export default function TileShareViz() {
  return (
    <SceneShell
      eyebrow="출력 타일 나누기"
      title="워프를 줄이면 한 스레드가 맡을 누산값이 늘어난다"
      description="128행과 128열의 출력을 16 × 16칸으로 나눴다. 한 칸에 누산값이 64개다. 스레드 32개가 한 워프다."
      note="띠와 칸의 위치는 개수를 세기 위해 임의로 정했다."
      ariaLabel="출력 16,384개를 워프와 스레드에 나눌 때 각자 맡는 개수 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const rowsPerWarp = scene.warps === 0 ? SIDE : SIDE / scene.warps;
        const merge = scene.warps === 4;
        return (
          <div className="flex min-w-0 items-center gap-4 sm:gap-8">
            <svg viewBox={`0 0 ${SIDE * CELL + 2} ${SIDE * CELL + 2}`} className="block w-36 shrink-0 sm:w-60" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
              {Array.from({ length: SIDE * SIDE }, (_, index) => {
                const row = Math.floor(index / SIDE);
                const col = index % SIDE;
                const band = Math.floor(row / rowsPerWarp);
                const fill = scene.warps === 0 ? "#64748b" : STRIPE[band % 2];
                return <rect key={index} x={1 + col * CELL} y={1 + row * CELL} width={CELL} height={CELL} fill={fill} fillOpacity={scene.warps === 0 ? 0.18 : band % 2 ? 0.3 : 0.22} stroke="none" />;
              })}
              {Array.from({ length: SIDE + 1 }, (_, line) => (
                <line key={`h${line}`} x1={1} y1={1 + line * CELL} x2={1 + SIDE * CELL} y2={1 + line * CELL} stroke="#64748b" strokeWidth={0.75} strokeOpacity={scene.threads > 0 ? 1 : 0.4} />
              ))}
              {Array.from({ length: (merge ? SIDE / 2 : SIDE) + 1 }, (_, line) => {
                const x = 1 + line * CELL * (merge ? 2 : 1);
                return <line key={`v${line}`} x1={x} y1={1} x2={x} y2={1 + SIDE * CELL} stroke="#64748b" strokeWidth={0.75} strokeOpacity={scene.threads > 0 ? 1 : 0.4} />;
              })}
              {scene.threads > 0 && <rect x={1} y={1} width={merge ? CELL * 2 : CELL} height={CELL} fill="#dc2626" fillOpacity={0.55} stroke="#dc2626" strokeWidth={1} />}
              <rect x={1} y={1} width={SIDE * CELL} height={SIDE * CELL} fill="none" stroke="#64748b" strokeWidth={1} />
            </svg>
            <dl className="min-w-0 flex-1 space-y-1 text-xs sm:max-w-xs sm:text-sm">
              <dt className="text-muted-foreground">워프 수</dt>
              <dd className="font-mono font-bold">{scene.warps || "−"}</dd>
              <dt className="text-muted-foreground">스레드 수</dt>
              <dd className="font-mono font-bold">{scene.threads || "−"}</dd>
              <dt className="text-muted-foreground">워프 하나의 몫</dt>
              <dd className="font-mono font-bold">{scene.perWarp ? scene.perWarp.toLocaleString("en-US") : "−"}</dd>
              <dt className="flex items-center gap-1.5 text-muted-foreground">
                <span aria-hidden className="inline-block h-2.5 w-2.5 shrink-0 bg-[#dc2626]/55" />
                스레드 하나의 몫
              </dt>
              <dd className="font-mono font-bold">{scene.perThread || "−"}</dd>
            </dl>
          </div>
        );
      }}
    />
  );
}
