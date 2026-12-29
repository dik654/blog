import HeliosSceneShell from "./HeliosSceneShell";

/**
 * 본문 대응: #persistence "Checkpoint 선택 순서" — explicit → FileDB(정확히 32 bytes) → 네트워크 기본값,
 * 그리고 truncate 후 바로 쓰는 save가 12 bytes에서 끊겼을 때 다음 시작이 고르는 값.
 * 32칸 = checkpoint 파일의 byte 하나씩.
 */
const SCENES = [
  {
    label: "시작할 때 고르는 순서",
    summary: "직접 지정 → 파일 → 기본값",
    bytes: 32,
    path: 1,
    note: "여기서는 config.checkpoint를 지정하지 않았다고 가정한다. FileDB가 정확히 32바이트를 읽으면 그 값을 쓰고 아니면 네트워크 기본값을 고른다. 직접 지정했다면 파일까지 읽을 필요가 없다.",
  },
  {
    label: "저장 ① 파일을 비운다",
    summary: "32 → 0바이트",
    bytes: 0,
    path: -1,
    note: "새 체크포인트를 저장하려고 같은 파일을 열면서 길이를 0으로 줄인다. 이 순간 이전 32바이트는 이미 사라졌지만 새 값은 아직 없다.",
  },
  {
    label: "저장 ② 쓰다가 중단된다",
    summary: "32바이트 중 12바이트만 남는다",
    bytes: 12,
    path: -1,
    note: "32바이트를 쓰는 도중에 중단되면 12바이트만 남을 수 있다. 임시 파일이나 파일 동기화, 원자적 이름 변경, 디렉터리 동기화를 쓰지 않으므로 이 절차가 이전 값의 사본을 보장하지 않는다.",
  },
  {
    label: "다음 시작",
    summary: "12 ≠ 32 → 네트워크 기본값",
    bytes: 12,
    path: 2,
    note: "다음에도 config.checkpoint를 지정하지 않았다고 보자. FileDB에서 읽은 길이가 32가 아니므로 별도 오류 없이 네트워크 기본값을 돌려준다. 이전 값을 복구했다는 뜻은 아니다.",
  },
] as const;

const SCENE_LIST: readonly (typeof SCENES)[number][] = SCENES;

const LADDER = [
  { q: "config.checkpoint 있음?", yes: "그 값 사용" },
  { q: "FileDB에서 정확히 32바이트를 읽었나?", yes: "파일 값 사용" },
  { q: "그 밖의 경우", yes: "네트워크 기본값" },
] as const;

function ByteBar({ filled }: { filled: number }) {
  const cells = Array.from({ length: 32 }, (_, i) => i < filled);
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between font-mono text-[11px] text-muted-foreground sm:text-xs">
        <span>data_dir/checkpoint</span>
        <span className={filled === 32 ? "text-primary" : "font-bold text-red-700 dark:text-red-400"}>{filled} / 32 bytes</span>
      </div>
      <div className="grid grid-cols-[repeat(16,minmax(0,1fr))] gap-0.5 sm:grid-cols-[repeat(32,minmax(0,1fr))]" aria-hidden>
        {cells.map((on, i) => (
          <span key={i} className={`h-4 rounded-[2px] border ${on ? "border-primary bg-primary/70" : "border-dashed border-border"}`} />
        ))}
      </div>
    </div>
  );
}

export default function CheckpointFileCrashViz() {
  return (
    <HeliosSceneShell
      eyebrow="FileDB · 32-byte checkpoint"
      title="12바이트만 쓰고 중단되면 다음 시작에서 기본값을 고를 수 있다"
      description="위 한 칸은 체크포인트 파일의 1바이트다. 아래에는 체크포인트를 선택하는 순서를 적었다. 강조한 줄이 선택한 값이다."
      note="12바이트는 중단 사례에 가정한 값이다. 각 장면에서 config.checkpoint를 지정하지 않았다."
      ariaLabel="체크포인트를 선택하는 순서와 쓰다가 중단된 뒤의 선택을 보여 주는 네 장면"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENE_LIST[active] ?? SCENE_LIST[0];
        return (
          <div className="min-w-0 space-y-4">
            <ByteBar filled={scene.bytes} />
            <ol className="space-y-1.5">
              {LADDER.map((step, i) => {
                const chosen = scene.path === i;
                const passed = scene.path > i;
                return (
                  <li
                    key={step.q}
                    className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-md border px-3 py-1.5 text-xs leading-5 sm:text-sm ${
                      chosen
                        ? i === 2 && active === 3
                          ? "border-red-600 bg-red-600/[0.06]"
                          : "border-primary bg-primary/[0.07]"
                        : passed
                          ? "border-border text-muted-foreground"
                          : "border-border/60 text-muted-foreground"
                    }`}
                  >
                    <span className="break-keep [overflow-wrap:anywhere]">
                      {String(i + 1)}. {step.q}
                      {passed ? (i === 0 ? " → 없음(가정)" : active === 3 ? " → 12 bytes, 아님" : " → 아님") : ""}
                    </span>
                    <span className={`break-keep [overflow-wrap:anywhere] font-mono text-[11px] sm:text-xs ${chosen ? "font-bold" : ""}`}>{chosen ? `선택: ${step.yes}` : step.yes}</span>
                  </li>
                );
              })}
            </ol>
            <p className="min-h-[1.25rem] font-mono text-[11px] text-muted-foreground sm:text-xs">
              {scene.path < 0 ? "저장 중 · 선택 전" : "시작할 때 체크포인트 선택"}
            </p>
          </div>
        );
      }}
    />
  );
}
