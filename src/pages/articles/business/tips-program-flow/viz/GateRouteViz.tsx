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
    checks: "투자사 자기 돈 2억 원 이상(비수도권 1억 원 이상)",
    why: "정부가 고르기 전에 민간이 자기 돈으로 먼저 베팅하게 합니다.",
    fail: "투자 없음 → 추천도 없음",
    ok: "2억 원 · 지분 10%",
  },
  {
    label: "투자사가 정부에 추천",
    stop: 1,
    checks: "투자사마다 1년에 추천할 수 있는 수 안에서",
    why: "추천 수가 한정되어 있어 투자사가 아무 회사나 올리지 못합니다.",
    fail: "올해 남은 추천 자리 없음 → 다음 분기나 내년",
    ok: "추천서 제출",
  },
  {
    label: "자격과 지분을 먼저 봄",
    stop: 2,
    checks: "창업 7년 이내 · 창업팀 60% 이상 · 투자사 합계 30% 이하 · 퇴직연금 도입",
    why: "투자사가 회사를 사실상 지배하지 않고 창업팀이 주인으로 남는지 확인합니다.",
    fail: "기준 하나라도 어긋남 → 평가 전에 탈락",
    ok: "창업팀 90% · 투자사 10%",
  },
  {
    label: "발표로 평가",
    stop: 3,
    checks: "투자사는 시장성을, 창업팀은 기술성을 발표",
    why: "돈을 넣은 쪽과 기술을 만들 쪽이 각자 자기 몫을 설명합니다.",
    fail: "미선정 → 투자금과 지분은 남음",
    ok: "선정",
  },
  {
    label: "협약하고 연구비 지급",
    stop: 4,
    checks: "중기부 승인 → 협약 → 2년 최대 8억 원을 연구비 계좌로",
    why: "돈이 일반 통장이 아니라 연구비 계좌로 들어가야 항목별로 추적하고 정산할 수 있습니다.",
    fail: "선정 뒤 투자 계약이 취소되면 지급 중단 · 선정 취소",
    ok: "정부 8억 원 + 회사 몫 25% 이상",
  },
];

const NOTES = [
  "출발점은 정부가 아니라 투자사입니다. 회사는 먼저 투자사를 설득해 돈과 지분을 주고받습니다.",
  "투자사는 정부가 지정한 곳이고, 1년에 추천할 수 있는 회사 수가 정해져 있습니다.",
  "평가 전에 서류로 자격과 지분 비율을 봅니다. 3절의 회사는 90%와 10%라 두 선을 넉넉히 지킵니다.",
  "평가에서 떨어져도 앞에서 맺은 투자 계약은 따로라 되돌아가지 않습니다.",
  "정부 돈은 협약 뒤에 들어오고, 민간 베팅이 사라지면 그 돈의 근거도 사라집니다.",
] as const;

export default function GateRouteViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="정부 연구비까지 다섯 개의 문"
      title="문마다 확인하는 것이 다르고, 떨어지는 자리마다 남는 것이 다릅니다"
      description="2026년 공고의 일반 트랙 기준입니다. 3절의 회사(창업팀 90%, 투자사 10%, 투자 2억 원)는 가정입니다."
      note="실제 일정과 세부 서류는 해마다 공고와 운영지침에서 바뀌므로 신청 전에 그해 공고를 다시 읽습니다."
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
