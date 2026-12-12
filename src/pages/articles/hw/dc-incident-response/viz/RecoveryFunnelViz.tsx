import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. small-case의 같은 작업(5번 랙 발화) 뒤를 따라간다.
 * 숫자: 20:16께 발화·23:13께 첫 주수(감사원 결과 보도), 영향 시스템 709개, 재해복구를 갖춘 54개, 실제 재해복구로 살린 7개,
 * 1등급 40개 중 재해복구 13개, 1등급 평균 10.8일·2등급 평균 18.2일, 목표 3시간, 전체 복구 95일(2025-12-30).
 */
type Bar = { name: string; value: number; max: number; text: string; danger?: boolean };
type Scene = { label: string; headline: string; bars: readonly Bar[]; verdict: string; danger?: boolean };

const SCENES: readonly Scene[] = [
  {
    label: "발화에서 첫 물까지",
    headline: "20:16 → 23:13",
    bars: [{ name: "물을 쓰기까지", value: 177, max: 180, text: "약 2시간 57분", danger: true }],
    verdict: "운영 측이 물 사용 자제를 요청했고 전원 차단과 방수포는 없었음",
    danger: true,
  },
  {
    label: "재해복구를 갖춘 시스템",
    headline: "709개 중 54개",
    bars: [
      { name: "영향 시스템", value: 709, max: 709, text: "709개" },
      { name: "재해복구 갖춤", value: 54, max: 709, text: "54개 · 7.6%" },
    ],
    verdict: "다른 곳에서 돌릴 준비가 있던 시스템은 열에 하나도 안 됨",
  },
  {
    label: "실제로 넘어간 시스템",
    headline: "54개 중 7개",
    bars: [
      { name: "재해복구 갖춤", value: 54, max: 709, text: "54개" },
      { name: "재해복구로 살림", value: 7, max: 709, text: "7개 · 약 1%", danger: true },
    ],
    verdict: "갖춘 것과 써 본 것의 차이 · 47개는 넘어가지 못함",
    danger: true,
  },
  {
    label: "걸린 날짜",
    headline: "목표 3시간",
    bars: [
      { name: "목표", value: 3, max: 2280, text: "3시간" },
      { name: "1등급 평균", value: 259, max: 2280, text: "10.8일" },
      { name: "2등급 평균", value: 437, max: 2280, text: "18.2일" },
      { name: "전체 복구", value: 2280, max: 2280, text: "95일", danger: true },
    ],
    verdict: "가장 중요한 1등급도 평균 10.8일",
    danger: true,
  },
];

const NOTES = [
  "감사원 결과 보도에 따르면 불은 오후 8시 16분께 났고 물을 뿌리기 시작한 것은 오후 11시 13분께였습니다. 리튬 배터리 불은 결국 물로 식혀야 하는데, 그 결정이 약 3시간 늦었습니다.",
  "감사원은 영향 시스템 709개 가운데 재해복구(DR)를 갖춘 것이 54개라고 밝혔습니다. 나머지는 백업에서 장비를 새로 마련해 다시 설치해야 했습니다.",
  "갖춘 54개 가운데 실제로 다른 곳으로 넘겨 살린 것은 7개였습니다. 넘겨 본 적이 없는 대기 시스템은 문서에만 있는 상태로 남았습니다.",
  "판교 화재 뒤 내건 목표는 3시간 안의 복구였습니다. 1등급 40개도 평균 10.8일, 2등급 68개는 평균 18.2일이 걸렸고, 709개 전체 복구는 화재 95일 뒤인 2025년 12월 30일에 끝났습니다.",
] as const;

export default function RecoveryFunnelViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="5번 랙의 불이 남긴 복구"
      title="재해복구는 갖춘 수가 아니라 실제로 넘겨 본 수만큼만 작동합니다"
      description="수치는 2026년 9월 감사원 감사 결과를 보도한 두 기사와 2025년 12월 행정안전부 발표를 따릅니다. 분모는 정부가 정정한 709개입니다."
      note="마지막 장면의 막대는 시간 단위로 그렸습니다. 3시간 막대는 너무 짧아 거의 보이지 않습니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="국정자원 화재 뒤 물을 쓰기까지의 시간과 재해복구 시스템 수, 복구 기간 보기"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <p className="mb-3 text-xl font-bold tabular-nums text-foreground">{s.headline}</p>
              <div className="grid gap-2">
                {s.bars.map((bar) => (
                  <div key={bar.name}>
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="font-bold text-muted-foreground">{bar.name}</span>
                      <span className="tabular-nums text-foreground">{bar.text}</span>
                    </div>
                    <div className="mt-1 h-4 border border-border bg-background">
                      <div
                        className={`h-full ${bar.danger ? "bg-[#b45309]" : "bg-primary/70"}`}
                        style={{ width: `${Math.max((bar.value / bar.max) * 100, 0.5)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p
                className={`mt-4 border-l-2 pl-3 text-sm font-bold ${
                  s.danger ? "border-[#b45309] text-[#b45309]" : "border-primary text-foreground"
                }`}
              >
                {s.verdict}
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
