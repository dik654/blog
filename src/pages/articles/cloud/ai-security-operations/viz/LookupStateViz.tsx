import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절. 같은 서비스 로그 검색 하나가 돌려줄 수 있는 다섯 상태를 장면마다 넣고,
 * 결과만 적는 기록과 조회 상태를 함께 적는 기록이 각각 어떻게 판정하는지 나란히 본다.
 * 3절의 공격 알림은 셋째 장면(수집 끊김)이다.
 */
type Read = { record: string; verdict: string; safe: boolean };
type Scene = { label: string; raw: string; plain: Read; split: Read };

const SCENES: readonly Scene[] = [
  {
    label: "찾음",
    raw: "결과 3건",
    plain: { record: "3", verdict: "근거로 씀", safe: true },
    split: { record: "3건 · 수집 정상", verdict: "근거로 씀", safe: true },
  },
  {
    label: "0건, 수집 정상",
    raw: "결과 0건",
    plain: { record: "0", verdict: "문제 없음", safe: true },
    split: { record: "0건 · 수집 정상", verdict: "없음을 근거로 씀", safe: true },
  },
  {
    label: "0건, 수집 끊김",
    raw: "결과 0건",
    plain: { record: "0", verdict: "문제 없음", safe: false },
    split: { record: "0건 · 수집 끊김", verdict: "보류", safe: true },
  },
  {
    label: "조회 실패",
    raw: "시간 초과",
    plain: { record: "0", verdict: "문제 없음", safe: false },
    split: { record: "조회 실패 · 시간 초과", verdict: "보류 · 다시 조회", safe: true },
  },
  {
    label: "권한 오류",
    raw: "접근 거부",
    plain: { record: "0", verdict: "문제 없음", safe: false },
    split: { record: "권한 오류", verdict: "보류 · 권한 확인", safe: true },
  },
];

const NOTES = [
  "무언가 찾았다면 두 기록 모두 그 결과를 판정 근거로 씁니다. 차이가 생기는 것은 못 찾은 경우입니다.",
  "로그를 다 모으고 있는데 0건이면 정말 없다는 뜻이라 근거가 됩니다. 이 경우만 0건이 문제 없음과 같습니다.",
  "모으는 길이 끊긴 0건은 아무것도 확인하지 못한 것입니다. 결과만 적는 기록은 이 차이를 지워 공격 알림을 닫습니다.",
  "검색이 시간 초과로 실패해도 결과만 적으면 0과 구별되지 않습니다. 상태를 적으면 다시 조회할 일로 바뀝니다.",
  "권한이 없어 못 읽은 것도 0으로 적히면 정상처럼 보입니다. 상태를 적으면 누구의 권한이 빠졌는지가 숙제로 남습니다.",
] as const;

function ReadCard({ title, read }: { title: string; read: Read }) {
  return (
    <div
      className={`min-w-0 border px-3 py-2 ${
        read.safe ? "border-border bg-background" : "border-[#b45309] bg-[#b45309]/10"
      }`}
    >
      <p className="text-xs font-bold text-muted-foreground">{title}</p>
      <p className="mt-1 text-sm text-foreground">기록: {read.record}</p>
      <p className={`mt-1 text-sm font-bold ${read.safe ? "text-foreground" : "text-[#b45309]"}`}>판정: {read.verdict}</p>
    </div>
  );
}

export default function LookupStateViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="검색 하나, 다섯 상태"
      title="못 찾은 결과 넷 가운데 판정 근거가 되는 것은 하나뿐입니다"
      description="서비스 로그를 검색하는 한 조회를 단순화한 것입니다. 상태 이름은 설명을 위해 붙였습니다."
      note="빨간 칸은 아무것도 확인하지 못했는데 문제 없음으로 판정된 자리입니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="같은 검색의 다섯 결과 상태를 결과만 적는 기록과 상태를 함께 적는 기록으로 비교"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="mb-3 border border-dashed border-border px-3 py-2 text-sm text-foreground">
                검색이 돌려준 것: <span className="font-bold">{s.raw}</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <ReadCard title="결과만 적는 기록" read={s.plain} />
                <ReadCard title="조회 상태를 함께 적는 기록" read={s.split} />
              </div>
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
