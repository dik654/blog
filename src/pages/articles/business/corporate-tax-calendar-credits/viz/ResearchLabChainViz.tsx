import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절 후반. 연구 조직 인정 → 연구·인력개발비 세액공제 → 벤처 확인(연구개발 유형) → 전문연구요원
 * 순서로 문이 열리고, 앞 문이 다음 문의 조건이 되는 연쇄를 보인다. 3절 회사(소기업, 연구전담요원 3명,
 * 연구 인건비 3억 원, 매출 40억 원)는 가정. 기준값은 2026.2.1. 시행 연구소 시행령 제6조, 조특법 제10조,
 * 벤처기업법 시행령 제2조의3⑤, 병역법 시행령 제72조①.
 */
const STOPS = ["연구소 인정", "세액공제", "벤처 확인", "병역 대체 연구 인력"] as const;

type Scene = { label: string; stop: number; checks: string; why: string; fail: string; ok: string };

const SCENES: readonly Scene[] = [
  {
    label: "연구 조직을 인정받음",
    stop: 0,
    checks: "소기업 연구전담요원 3명(창업 3년까지 2명, 벤처면 2명) · 독립·구분 공간 · 겸직 없음",
    why: "연구만 하는 사람과 공간이 있는지 확인해 제도를 남용하지 못하게 한다.",
    fail: "인원 미달이나 겸직 → 인정 취소, 뒤의 문이 함께 흔들림",
    ok: "연구전담요원 3명",
  },
  {
    label: "연구 인건비 일부를 세금에서 뺌",
    stop: 1,
    checks: "인정 이후 연구전담요원 인건비 등 · 중소기업 일반 25%",
    why: "연구 성과가 회사 밖에도 퍼지므로 국가는 세금을 덜 걷는 방식으로 연구비 일부를 부담한다.",
    fail: "인정 취소 사유 뒤의 비용 → 공제에서 빠짐",
    ok: "연구 인건비 3억 원 → 공제 대상",
  },
  {
    label: "같은 연구비로 벤처 확인",
    stop: 2,
    checks: "연구 조직 보유 · 연간 연구개발비 5천만 원 이상 · 매출 대비 5% 이상",
    why: "실제로 연구에 돈을 쓰는 기업인지 확인한다. 확인받은 회사는 세금 감면과 인원 요건 완화 혜택을 볼 수 있다.",
    fail: "3년 유효기간 만료 → 창업벤처 감면과 2명 기준이 끊김",
    ok: "3억 원 · 매출 40억 원 대비 7.5%",
  },
  {
    label: "병역을 대신하는 연구 인력",
    stop: 3,
    checks: "중소기업 부설연구소 · 자연계 석사 이상 연구전담요원 창업기업 1명, 그 밖 2명",
    why: "연구 조직을 갖춰야 연구 인력이 3년간 연구에 전념하며 복무할 기관으로 선정될 수 있다.",
    fail: "지정 분야 밖 업무 배치 → 편입 취소 위험",
    ok: "연구기관 선정 신청 가능",
  },
];

const NOTES = [
  "먼저 사람과 공간을 갖춘다. 2026년 2월부터는 별도 시행령에서 인정 요건을 정한다.",
  "법인세를 신고할 때 공제를 신청한다. 나중에 세무조사를 받으면 연구원이 실제로 연구만 했는지 검증받는다.",
  "연구 조직이 있어야 연구개발 유형을 고를 수 있다. 창업한 지 3년 미만이면 매출 대비 비율은 보지 않는다.",
  "병무청에 연구기관 선정을 신청한다. 선정되면 해마다 배정된 인원 안에서 채용한다. 여기서도 겸직은 금지한다.",
] as const;

export default function ResearchLabChainViz() {
  const scene = useAnimatedScenes(SCENES.length, 4800);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="연구소 하나가 여는 네 개의 문"
      title="연구소 인정을 잃으면 공제와 벤처 확인, 채용에 영향이 간다"
      description="인원과 비율은 2026년 12월 12일 기준 법령 본문을 따랐다. 3절 회사의 인원과 인건비, 매출은 가정이다."
      note="학위와 경력, 업종에 따른 세부 자격과 해마다 바뀌는 배정 인원은 신청 전에 그해 안내에서 다시 확인한다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="연구소 인정에서 병역 대체 연구 인력까지 네 단계마다 확인하는 것과 막히는 자리"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <ol className="grid grid-cols-4 gap-1" aria-label="네 단계">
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
