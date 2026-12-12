import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 랙 8개에 서버 4대씩, 서버 32대(가정).
 * 숫자는 본문·계산 장부·연습문제와 같다: 전원 코드 6가닥 × 32 = 192, 링크 8개 × 32 = 256,
 * 광 포트 512, 인수 검증 탈락 10.36% → 약 3대(대체 지표).
 */
const RACKS = 8;
const PER_RACK = 4;
const FLAGGED = new Set([5, 18, 29]);

type Mode = "servers" | "cords" | "optics" | "flagged";
type Scene = { label: string; mode: Mode; total: string };

const SCENES: readonly Scene[] = [
  { label: "서버 32대", mode: "servers", total: "랙 8개 · 서버 32대 · GPU 256개" },
  { label: "전원 코드", mode: "cords", total: "서버마다 6가닥 · 모두 192가닥" },
  { label: "광 포트", mode: "optics", total: "서버마다 링크 8개의 양 끝 16 · 모두 512개" },
  { label: "인수에서 걸림", mode: "flagged", total: "10.36%를 대면 약 3대 · 회색 칸은 통과" },
];

const NOTES = [
  "칸 하나가 서버 한 대입니다. 열 문제 때문에 랙 하나에 4대까지만 올립니다.",
  "서버마다 굵은 전원 코드가 6가닥씩 붙습니다. 한 가닥이라도 같은 줄에 몰리거나 덜 꽂히면 이중화가 무너집니다.",
  "링크 하나에 광 포트가 양 끝 두 개입니다. 512개 모두 꽂기 전에 닦고, 양 끝에 이름표를 붙입니다.",
  "공개 실측 비율을 빌리면 약 3대가 넘겨받기 전 시험에서 걸립니다. 어느 칸인지는 미리 알 수 없어 전부 태워 봅니다.",
] as const;

function Cell({ index, mode }: { index: number; mode: Mode }) {
  const flagged = mode === "flagged" && FLAGGED.has(index);
  const dim = mode === "flagged" && !FLAGGED.has(index);
  const border = flagged ? "border-[#b45309]" : "border-border";
  const bg = flagged ? "bg-[#b45309]/15" : dim ? "bg-muted/40" : "bg-background";
  return (
    <div className={`flex h-9 items-center justify-center border ${border} ${bg}`} aria-hidden="true">
      {mode === "cords" && (
        <div className="flex gap-[2px]">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="h-4 w-[3px] bg-primary/70" />
          ))}
        </div>
      )}
      {mode === "optics" && (
        <div className="grid grid-cols-8 gap-[2px]">
          {Array.from({ length: 16 }, (_, i) => (
            <span key={i} className="h-[5px] w-[5px] rounded-full bg-primary/70" />
          ))}
        </div>
      )}
      {mode === "servers" && <span className="h-2 w-6 bg-primary/40" />}
      {flagged && <span className="text-[11px] font-bold text-[#b45309]">결함</span>}
    </div>
  );
}

export default function ClusterCountViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="랙 8개, 서버 32대"
      title="한 가닥의 확률은 작아도 끝이 700개를 넘으면 몇 번은 반드시 손볼 일이 생깁니다"
      description="랙 수와 서버 수는 계산을 보이려고 정한 값입니다(가정). 불량 비율은 공개 논문의 값을 빌린 대체 지표입니다."
      note="결함 칸의 위치는 그림을 위해 임의로 고른 것입니다. 관리망·저장망 케이블은 넣지 않았습니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="서버 32대 클러스터에서 전원 코드, 광 포트, 인수 시험 탈락 서버를 차례로 세는 그림"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                {Array.from({ length: RACKS }, (_, rack) => (
                  <div key={rack} className="min-w-0">
                    <p className="mb-1 text-[11px] text-muted-foreground">랙 {rack + 1}</p>
                    <div className="flex flex-col-reverse gap-1">
                      {Array.from({ length: PER_RACK }, (_, slot) => (
                        <Cell key={slot} index={rack * PER_RACK + slot} mode={s.mode} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 border-l-2 border-primary pl-3 text-sm font-bold text-foreground">{s.total}</p>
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
