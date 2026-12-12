import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. 32대 클러스터의 링크 256개 가운데 하나가 밤 10시에 플랩(가정).
 * 숫자는 본문·계산 장부·연습문제와 같다: 링크 월 고장 0.057% → 256개에 월 0.146개,
 * 야간 20분 작업 → 시간당 $375·15분 단위 $187.50, 시간당 $250·1시간 단위 $250.
 */
const LADDER = [
  "펌웨어 버전 확인",
  "포트 카운터 초기화",
  "뽑아서 닦고 다시 꽂기",
  "양쪽 트랜시버를 예비품으로",
  "케이블 교체",
  "스위치나 NIC 점검",
] as const;

type Scene =
  | { label: string; kind: "link"; note: string }
  | { label: string; kind: "ladder"; current: number }
  | { label: string; kind: "bill" };

const SCENES: readonly Scene[] = [
  { label: "링크가 흔들림", kind: "link", note: "포트 카운터의 링크 다운 횟수가 계속 늘어납니다(예시)" },
  { label: "닦기까지", kind: "ladder", current: 2 },
  { label: "하나만 교체", kind: "ladder", current: 3 },
  { label: "청구서 비교", kind: "bill" },
];

const NOTES = [
  "256개 링크 가운데 하나입니다. 월 0.057%라면 한 달에 0.146개꼴이라 드물지만, 학습 작업 전체가 이 한 가닥 때문에 멈춥니다.",
  "공짜인 일부터 합니다. 버전을 보고 카운터를 비운 뒤 광섬유를 뽑아 검사하고 닦아 다시 꽂습니다. 바꿀 때마다 약 30분 지켜봅니다.",
  "닦아도 안 되면 양쪽 트랜시버를 예비품으로 바꿉니다. 케이블은 아직 그대로 둡니다. 함께 바꾸면 범인을 영영 모릅니다.",
  "야간 20분 작업 한 번입니다. 시간 단가가 더 비싼 쪽이 15분 단위 덕분에 오히려 싸게 나옵니다.",
] as const;

function Ladder({ current }: { current: number }) {
  return (
    <div className="grid gap-2">
      {LADDER.map((step, index) => {
        const done = index < current;
        const now = index === current;
        const tone = now
          ? "border-primary bg-primary/15 text-foreground"
          : done
            ? "border-border bg-muted/40 text-muted-foreground"
            : "border-dashed border-border text-muted-foreground";
        return (
          <div key={step} className={`flex items-center justify-between border px-3 py-1.5 text-sm ${tone}`}>
            <span className={now ? "font-bold" : ""}>{step}</span>
            <span className="text-[11px]">{now ? "지금" : done ? "확인함" : "아직"}</span>
          </div>
        );
      })}
      <p className="text-[11px] text-muted-foreground">위가 싸고 아래로 갈수록 비쌉니다</p>
    </div>
  );
}

function LinkScene({ note }: { note: string }) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <div className="shrink-0 border border-border px-3 py-2 text-xs font-bold text-foreground">서버 GPU-07</div>
        <div className="relative h-0 min-w-0 flex-1 border-t-2 border-dashed border-[#b45309]">
          <span className="absolute left-1/2 top-1 -translate-x-1/2 whitespace-nowrap text-[11px] text-[#b45309]">
            붙었다 끊겼다
          </span>
        </div>
        <div className="shrink-0 border border-border px-3 py-2 text-xs font-bold text-foreground">스위치 포트</div>
      </div>
      <p className="mt-8 text-sm text-foreground">{note}</p>
    </div>
  );
}

function Bill() {
  const rows = [
    { name: "시간당 $375 · 15분 단위", blocks: "15분 블록 2개 = 30분", amount: 187.5 },
    { name: "시간당 $250 · 1시간 단위", blocks: "1시간 블록 1개", amount: 250 },
  ];
  return (
    <div className="grid gap-4">
      {rows.map((row) => (
        <div key={row.name} className="min-w-0">
          <div className="flex items-baseline justify-between gap-2 text-xs">
            <span className="font-bold text-foreground">{row.name}</span>
            <span className="tabular-nums text-muted-foreground">${row.amount.toFixed(2)}</span>
          </div>
          <div className="mt-2 h-7 border border-border bg-background">
            <div className="h-full bg-primary/70" style={{ width: `${(row.amount / 250) * 100}%` }} />
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">실제 20분 → {row.blocks}</p>
        </div>
      ))}
    </div>
  );
}

export default function LinkRepairViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="링크 하나, 밤 10시"
      title="싼 손질부터 하나씩 바꾸고, 대리 작업은 과금 단위로 셉니다"
      description="장애 장면과 20분 작업은 사례를 위한 값입니다(가정). 요금은 공개 요금표를 정리한 2차 자료의 미국 업무 외 단가입니다."
      note="조치 순서는 NVIDIA InfiniBand 운영 가이드를 따랐고, 국내 리모트 핸즈 요금은 공개되지 않습니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="흔들리는 링크를 싼 조치부터 하나씩 바꾸고, 야간 대리 작업의 청구액을 과금 단위로 비교하는 그림"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              {s.kind === "link" && <LinkScene note={s.note} />}
              {s.kind === "ladder" && <Ladder current={s.current} />}
              {s.kind === "bill" && <Bill />}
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
