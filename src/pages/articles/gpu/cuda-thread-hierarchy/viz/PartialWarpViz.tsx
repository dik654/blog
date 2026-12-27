import LaneStrip from "./LaneStrip";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #trace — Warp는 block 경계를 넘어 합치지 않는다.
 * Thread 4개짜리 block 3개 → 부분 warp 3개. 한 줄 32 lane 중 4개 사용, 32−4 = 28개 빈 자리.
 */
const COLORS = ["#2563eb", "#d97706", "#16a34a"];

const SCENES = [
  { label: "블록 세 개", summary: "스레드 4 × 3 = 12개", note: "블록마다 스레드가 4개다. 모두 12개라 한 워프의 레인 수 32보다 적다." },
  { label: "서로 다른 블록을 합치면?", summary: "워프 하나에 12개를 모을 수 없다", note: "빨간 점선은 실제로는 일어나지 않는 배치다. 워프는 같은 블록 안에서만 구성한다." },
  { label: "블록마다 부분 워프 하나", summary: "워프 3개 · 한 줄에 4/32", note: "블록마다 일부만 찬 워프가 하나씩 생긴다. 각 줄에서 32 − 4 = 28개 레인이 빈다. 번호를 설명하기 위한 설정이므로 속도는 따로 재야 한다." },
] as const;

export default function PartialWarpViz() {
  return (
    <SceneShell
      eyebrow="워프를 나누는 경계"
      title="블록 세 개의 스레드 12개는 워프 세 개로 실행된다"
      description="한 줄에 워프 하나의 레인 32개를 그렸다. 칠한 칸은 스레드가 있는 레인이고 색은 블록을 구분한다."
      ariaLabel="스레드 4개짜리 블록 세 개가 워프 세 개로 실행되는 과정"
      scenes={SCENES}
      render={(active) => {
        if (active === 1) {
          return (
            <div className="space-y-3">
              <div className="rounded-lg border border-dashed border-red-600 p-2">
                <p className="mb-1 text-xs font-semibold text-red-700 dark:text-red-400">불가능한 배치 · 워프 하나에 블록 세 개</p>
                <LaneStrip colorOf={(lane) => (lane < 12 ? (COLORS[Math.floor(lane / 4)] ?? null) : null)} />
              </div>
              <p className="text-xs leading-6 text-muted-foreground">앞의 네 칸은 블록 0, 다음 네 칸은 블록 1, 그다음 네 칸은 블록 2에 속한다.</p>
            </div>
          );
        }
        return (
          <div className="space-y-3">
            {COLORS.map((color, block) => (
              <div key={color} className="rounded-lg border border-border/70 p-2">
                <p className="mb-1 text-xs font-semibold">
                  {active === 0 ? `블록 ${block} · 스레드 4개` : `워프 ${block + 1} · 블록 ${block}의 스레드 4개와 빈 레인 28개`}
                </p>
                <LaneStrip colorOf={(lane) => (lane < 4 ? color : null)} outline={active !== 0} />
              </div>
            ))}
          </div>
        );
      }}
    />
  );
}
