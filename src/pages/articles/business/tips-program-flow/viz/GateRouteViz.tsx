import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절. 3절의 회사(창업팀 90%, 운영사 10%, 운영사 투자 2억 원)가
 * 투자 → 추천 → 사전 검토 → 선정 평가 → 협약을 지나며 문마다 무엇을 확인받는지 보인다.
 * 기준값은 중소벤처기업부 공고 제2026-40호(2026.1.26.)의 일반 트랙.
 */
const STOPS = ["투자", "추천", "사전 검토", "선정 평가", "협약"] as const;

type Scene = { label: string; stop: number; checks: string; why: string; fail: string; ok: string };

const SCENES: readonly Scene[] = [
  {
    label: "투자사가 먼저 돈을 넣음",
    stop: 0,
    checks: "운영사 투자 또는 확약 2억 원 이상(본사가 비수도권이면 1억 원 이상)",
    why: "이 사례에서는 민간 투자사가 추천 전에 투자금을 납입했다.",
    fail: "투자나 확약이 없음 → 추천도 없음",
    ok: "2억 원 · 지분 10%",
  },
  {
    label: "투자사가 정부에 추천",
    stop: 1,
    checks: "투자사마다 1년에 추천할 수 있는 수 안에서",
    why: "추천할 수 있는 수가 정해져 있어 투자사가 모든 회사를 올리기는 어렵다.",
    fail: "연간 한도 소진 → 올해 이 투자사의 추가 추천 불가",
    ok: "추천서 제출",
  },
  {
    label: "자격과 지분을 먼저 봄",
    stop: 2,
    checks: "창업 7년 이내(신산업 10년) · 창업팀 2인 이상 지분 60% 이상 · 운영사 합계 30% 이하",
    why: "창업팀이 주인으로 남고 투자사가 사실상 지배하지 않는지 확인한다.",
    fail: "기준 하나라도 어긋남 → 평가 전에 탈락",
    ok: "창업팀 90% · 투자사 10%",
  },
  {
    label: "발표로 평가",
    stop: 3,
    checks: "투자사는 시장성을, 창업팀은 기술성을 발표 · 퇴직연금 도입 시 가점 1점",
    why: "돈을 투자한 쪽과 기술을 만들 쪽이 각자 맡은 부분을 설명한다.",
    fail: "미선정 → 특약이 없으면 투자금과 지분은 남음",
    ok: "선정",
  },
  {
    label: "협약하고 연구비 지급",
    stop: 4,
    checks: "중기부 승인 → 협약 → 2년 최대 8억 원을 연구비 계좌로",
    why: "연구비 전용 계좌에 돈을 받으면 항목별로 사용 내역을 추적하고 정산할 수 있다.",
    fail: "선정 뒤 투자 계약이 취소되면 지급 중단 · 선정 취소",
    ok: "정부 8억 원 + 회사 몫 25% 이상",
  },
];

const NOTES = [
  "회사는 먼저 투자사를 설득해 투자금을 받고 지분을 준다.",
  "정부가 지정한 투자사마다 1년에 추천할 수 있는 회사 수가 정해져 있다.",
  "발표 평가 전에 서류에서 자격과 지분율을 확인한다. 3절 회사의 창업팀 90%와 투자사 10%는 두 기준을 여유 있게 충족한다.",
  "평가에서 떨어지더라도 이미 맺은 투자 계약이 자동으로 취소되지는 않는다.",
  "정부 연구비는 협약 뒤에 들어온다. 민간 투자 계약이 취소되면 정부가 지원할 근거도 사라진다.",
] as const;

export default function GateRouteViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="정부 연구비까지 다섯 개의 문"
      title="투자부터 협약까지 무엇을 확인하고 어디서 탈락할 수 있을까?"
      description="2026년 공고의 일반 트랙이 기준이다. 3절의 창업팀 90%, 투자사 10%, 투자금 2억 원은 가정이다."
      note="일정과 서류는 해마다 공고와 운영지침에서 달라질 수 있어 신청 전에 그해 공고를 다시 읽는다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="투자에서 협약까지 다섯 단계마다 확인하는 것과 떨어졌을 때 남는 것"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <ol className="grid grid-cols-5 gap-1" aria-label="다섯 단계">
                {STOPS.map((stop, stopIndex) => (
                  <li
                    key={stop}
                    className={`min-w-0 border px-1 py-2 text-center text-[11px] leading-4 ${
                      stopIndex === s.stop
                        ? "border-primary bg-primary/15 font-bold text-foreground"
                        : stopIndex < s.stop
                          ? "border-border bg-muted/40 text-muted-foreground"
                          : "border-dashed border-border text-muted-foreground"
                    }`}
                  >
                    {stop}
                  </li>
                ))}
              </ol>
              <div className="mt-4 grid gap-3 text-sm">
                <div className="border-l-2 border-primary pl-3">
                  <p className="text-xs font-bold text-foreground">무엇을 보나</p>
                  <p className="mt-1 leading-6 text-foreground">{s.checks}</p>
                </div>
                <div className="border-l-2 border-primary/50 pl-3">
                  <p className="text-xs font-bold text-foreground">왜</p>
                  <p className="mt-1 leading-6 text-muted-foreground">{s.why}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="border border-border p-2">
                    <p className="text-xs font-bold text-foreground">3절 회사의 결과</p>
                    <p className="mt-1 text-xs leading-5 tabular-nums text-foreground">{s.ok}</p>
                  </div>
                  <div className="border border-dashed border-[#b45309] p-2">
                    <p className="text-xs font-bold text-[#b45309]">여기서 막히면</p>
                    <p className="mt-1 text-xs leading-5 text-foreground">{s.fail}</p>
                  </div>
                </div>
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
