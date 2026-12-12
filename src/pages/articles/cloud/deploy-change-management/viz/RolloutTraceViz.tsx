import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. 사용자 해시를 100으로 나눈 나머지(0~99)를 10×10 칸으로 그리고,
 * 나머지가 현재 비율보다 작은 칸이 새 버전으로 간다. 숫자는 본문·계산 장부·연습문제와 같다:
 * 표 확장 때 40초 조회 뒤 대기(약 6,667건) vs lock_timeout 2초(약 333건), 1%(나머지 0),
 * 10%(0~9, 분당 1,000건 중 200건 실패, 전체 2%), 자동 되돌리기(0%), 축소까지 했다면 100% 오류.
 */
type Cell = "old" | "new" | "bad" | "broken";
type Scene = {
  label: string;
  newPct: number;
  cellOf: (bucket: number) => Cell;
  table: string;
  readout: string;
  alarm: boolean;
};

const SCENES: readonly Scene[] = [
  {
    label: "표 확장",
    newPct: 0,
    cellOf: () => "old",
    table: "주문 표 + 새 칸 (더하기만) · lock_timeout 2초",
    readout: "40초 조회 뒤 대기 시 약 6,667건 정체 → 2초 상한이면 약 333건 지연 후 재시도",
    alarm: false,
  },
  {
    label: "1% 단계",
    newPct: 1,
    cellOf: (b) => (b < 1 ? "new" : "old"),
    table: "주문 표 + 새 칸",
    readout: "나머지 0 사용자만 새 버전 · 웜업 끝난 뒤 트래픽 받음",
    alarm: false,
  },
  {
    label: "10% 단계",
    newPct: 10,
    cellOf: (b) => (b < 10 ? "bad" : "old"),
    table: "주문 표 + 새 칸",
    readout: "새 버전 분당 1,000건 중 200건 실패 · 새 버전 20% · 전체 2%",
    alarm: true,
  },
  {
    label: "자동 되돌리기",
    newPct: 0,
    cellOf: () => "old",
    table: "주문 표 + 새 칸 (이전 버전은 무시)",
    readout: "신규 비율 0% · 되돌리기 전 실패 약 200건 · 이전 버전 정상",
    alarm: false,
  },
  {
    label: "옛 칸도 지웠다면",
    newPct: 0,
    cellOf: () => "broken",
    table: "주문 표 − 옛 칸 (같은 릴리스에서 축소)",
    readout: "이전 버전이 사라진 칸을 읽다 모든 사용자 오류",
    alarm: true,
  },
];

const NOTES = [
  "새 칸을 더하는 변경이 먼저 나갑니다. 이전 버전은 모르는 칸을 무시하므로 남겨 둬도 안전합니다. 위험은 걸리는 시간이 아니라 락을 기다리는 시간입니다.",
  "게이트웨이가 사용자 키를 해시해 100으로 나눈 나머지가 1보다 작은 사용자, 곧 0번 칸만 새 버전으로 보냅니다.",
  "0~9번 칸이 새 버전입니다. 1% 때 들어온 0번 칸은 그대로 남습니다. 전체 화면은 2%라 경보선 3% 아래지만 새 버전 몫은 20%입니다.",
  "감시가 비율을 0%로 돌려 모든 칸이 이전 버전으로 돌아갑니다. 표에는 더하기만 했으므로 이전 버전이 문제없이 돕니다.",
  "같은 릴리스에서 옛 칸까지 지웠다면 되돌린 이전 버전이 그 칸을 찾다 실패합니다. 되돌리기가 10%의 장애를 100%로 키웁니다.",
] as const;

const CELL_CLASS: Record<Cell, string> = {
  old: "border-border bg-background",
  new: "border-primary bg-primary/70",
  bad: "border-[#b45309] bg-[#b45309]/70",
  broken: "border-[#b45309] bg-[#b45309]/25",
};

const BUCKETS = Array.from({ length: 100 }, (_, i) => i);

export default function RolloutTraceViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="사용자 해시 0~99, 분당 10,000건"
      title="한 사용자를 한 버전에 묶고, 되돌릴 땐 비율을 0으로 돌립니다"
      description="칸 하나가 해시 나머지 하나, 곧 사용자의 1%입니다. 요청 수, 40초 조회, 2초 상한, 1분 확인 주기는 계산을 보이려고 정한 값입니다(가정)."
      note="해시 고정과 자동 되돌리기 조건은 토스뱅크 발표(영상 자동 자막) 기준이며, 단계별 대기 시간과 임계치는 발표에 없습니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="사용자 해시 칸 100개가 단계마다 새 버전과 이전 버전 중 어디로 가는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3">
                <p className="text-sm font-bold text-foreground">{labels[index]}</p>
                <p className="text-xs tabular-nums text-muted-foreground">신규 비율 {s.newPct}%</p>
              </div>
              <div className="mx-auto grid max-w-xs grid-cols-10 gap-1" aria-hidden="true">
                {BUCKETS.map((b) => (
                  <span key={b} className={`aspect-square border ${CELL_CLASS[s.cellOf(b)]}`} />
                ))}
              </div>
              <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
                <span>빈 칸: 이전 버전</span>
                <span>채운 칸: 새 버전</span>
                <span className="text-[#b45309]">주황: 오류</span>
              </div>
              <p className="mt-3 text-xs text-foreground">
                <span className="font-bold">표</span> · {s.table}
              </p>
              <p
                className={`mt-2 border-l-2 pl-3 text-sm font-bold ${
                  s.alarm ? "border-[#b45309] text-[#b45309]" : "border-primary text-foreground"
                }`}
              >
                {s.readout}
              </p>
              <p className="mt-3 border-l border-primary/50 pl-4 text-sm leading-6 text-muted-foreground">{NOTES[index]}</p>
            </div>
          ))}
        />
        <AnimatedSceneControls {...scene} labels={labels} />
        <StaticSceneList labels={labels} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
