import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["고정", "기준선", "숨김", "잘못된 조각", "재시작", "되돌리기", "결정"] as const;
const NOTES = [
  "프로토콜과 포크, 인코딩 크기와 약속의 초기 설정, 보관 규칙과 노드 선택, 응답 기한과 실행 환경을 한 명세에 적는다.",
  "같은 D0~D3에서 만든 유효 조각 여덟 개를 기존 구현과 변경안에 넣는다. 네 표본의 증명이 맞고 원본을 복원했다는 기록이 비교의 기준이다.",
  "복원에 필요한 수보다 응답이 적거나 기한이 지난 뒤에 응답이 오는 경우를 각각 시험한다. 증명만 보고 AVAILABLE로 판정하면 변경안을 기각한다.",
  "값과 조각 번호, KZG 증명이나 머클 증명, 여분 값 중 하나만 바꾼다. 진위 오류와 인코딩 오류를 모두 성공으로 처리하면 원인을 추적하기 어렵다.",
  "담당 자료를 저장한 직후와 표본을 요청하는 도중에 각각 프로세스를 중단한다. 재시작 뒤에도 기록 중복과 보관 누락, 오래된 노드 정보 없이 같은 결과를 내야 한다.",
  "변경안을 격리하고 실행 파일과 구성, 초기 설정과 배치를 원래 요약값에 맞춰 복구한다. 정상, 누락, 잘못된 조각과 재시작 시험에서 원래 결과가 나와야 한다.",
  "정합성과 자원 한도, 재시작과 되돌리기 결과가 같을 때만 대역폭과 CPU, 메모리, p95를 비교한다. 실측 전에는 제안 단계로 남긴다.",
] as const;

const GATES = [
  ["명세", "버전과 배치, 기한"],
  ["기준", "증명과 표본, 복원"],
  ["누락", "미수신과 시간 초과"],
  ["오류", "값과 번호, 증명"],
  ["재시작", "담당 자료와 기록"],
  ["복구", "기준 시험 재생"],
  ["결정", "채택과 기각"],
] as const;

export default function DataAvailabilityValidationViz() {
  const scenes = useAnimatedScenes(SCENES.length, 10000, { loop: false });
  const active = scenes.active;
  const warning = active === 2 || active === 3;

  return (
    <VizFrame
      eyebrow="실무 경로 · 데이터 가용성 변경 검증"
      title="같은 조각을 재생해 판정·복원·되돌리기를 함께 비교한다"
      description="두 구현에 자료 누락과 잘못된 조각을 재생한다. 재시작하고 되돌린 뒤의 결과도 대조한다."
      note="격리한 시험 노드에서 확인할 계획이다. 대상 환경의 대역폭과 CPU 사용량, 복구 시간은 아직 재지 않았다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-da-validation-scene={active}
        tabIndex={0}
        role="group"
        aria-label="데이터 가용성 변경을 입력 고정부터 장애와 되돌리기까지 검증하는 일곱 단계"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-7 gap-px bg-border p-px">
          {GATES.map(([title], index) => (
            <div key={title} className={`min-w-0 bg-background py-2 text-center ${index === active ? warning ? "text-amber-700 dark:text-amber-300" : "text-primary" : index < active ? "text-foreground" : "text-muted-foreground"}`}>
              <span className="block font-mono text-xs font-black">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 hidden [overflow-wrap:anywhere] text-xs leading-3 sm:block lg:text-xs">{title}</strong>
            </div>
          ))}
        </div>

        <section className="mt-3 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-2 border border-border bg-background p-3 sm:min-h-[11rem] sm:gap-3 sm:p-4">
          <div className="min-w-0 border border-border p-2 sm:p-3">
            <span className="font-mono text-xs font-black text-muted-foreground">기존 구현</span>
            <strong className="mt-2 block [overflow-wrap:anywhere] text-xs sm:text-sm">고정한 기준 구현</strong>
            <span className="mt-2 block [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground sm:text-xs">D0~D3 · 8조각 · 기록</span>
            <span className="mt-2 block [overflow-wrap:anywhere] text-xs font-bold text-primary">기대 결과</span>
          </div>
          <div className="flex items-center text-center font-mono text-xs font-black text-primary">{active === 5 ? "복구" : "대조"}</div>
          <div className={`min-w-0 border p-2 sm:p-3 ${warning ? "border-amber-500/70" : "border-primary/45"}`}>
            <span className="font-mono text-xs font-black text-muted-foreground">변경안</span>
            <strong className="mt-2 block [overflow-wrap:anywhere] text-xs sm:text-sm">
              {active < 2 ? "같은 입력 독립 실행" : active < 4 ? "장애 판정 확인" : active === 4 ? "재시작·상태 복구" : active === 5 ? "원래대로 복구" : "채택 조건 판정"}
            </strong>
            <span className="mt-2 block [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground sm:text-xs">{GATES[active][1]}</span>
            <span className={`mt-2 block [overflow-wrap:anywhere] text-xs font-bold ${warning ? "text-amber-700 dark:text-amber-300" : "text-primary"}`}>{active < 2 ? "기록 수집 중" : active < 4 ? "잘못된 가용 판정 금지" : active === 4 ? "중복과 누락 금지" : active === 5 ? "모두 재검사" : "제안 또는 기각"}</span>
          </div>
        </section>

        <p data-scene-note className="mt-3 min-h-24 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{NOTES[active]}</p>
        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["고정", "정상", "숨김", "오염", "재시작", "복구", "결정"]}
          playLabel="검증 절차 재생"
          className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
