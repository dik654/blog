import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["입력 조건", "주소", "가스 경계", "입력값", "구현", "장애", "복구"] as const;
const NOTES = [
  "두 프로그램에서 Reth 태그와 커밋, revm 판본과 기능 설정, ChainSpec의 요약값과 포크, 호출 원본과 장비를 고정한다.",
  "홈스테드부터 오사카까지 규칙별로 주소 목록과 함수 구현을 대조한다. 주소가 빠졌거나 일찍 등록되면 바로 기각한다.",
  "입력마다 필요한 가스를 구한다. 1 적게, 정확히, 1 많게 넘겨 반환 상태와 사용량, 출력 바이트를 비교한다.",
  "공식 규칙과 저장소에 있는 시험 자료를 사용한다. 정상 입력과 경계 길이, 형식이 맞지 않는 경우의 결과가 모두 맞아야 성능을 비교한다.",
  "연산 라이브러리별로 프로세스를 따로 띄워 출력 바이트와 상태, 가스가 같은지 확인한다. 수집 도구가 결과를 고치지 않는다.",
  "패닉과 제공자 오류, 중단과 재시작 뒤 불완전한 결과가 성공으로 노출되지 않는지 확인한다. 실험 기록을 보존한다.",
  "새 프로그램을 격리하고 기준 판본과 의존 패키지, 기능 설정과 ChainSpec, 실행 설정으로 되돌린다. 모든 입력에서 다시 같은 결과가 나와야 복구가 끝난다.",
] as const;

function Gate({ title, body, state }: { title: string; body: string; state: "idle" | "active" | "done" | "warn" }) {
  const tone = state === "active" ? "border-primary text-primary" : state === "done" ? "border-primary/35" : state === "warn" ? "border-amber-500/70 text-amber-700 dark:text-amber-300" : "border-border text-muted-foreground";
  return <div className={`min-w-0 border bg-background p-3 ${tone}`}><strong className="block break-keep text-xs">{title}</strong><span className="mt-2 block break-keep text-[10px] leading-4 text-muted-foreground">{body}</span></div>;
}

export default function RethPrecompilesValidationViz() {
  const scenes = useAnimatedScenes(SCENES.length, 9800, { loop: false });
  const active = scenes.active;
  const gates = [
    ["실행 조건", "판본과 기능, 포크"],
    ["주소", "규칙별 주소와 함수"],
    ["가스", "필요량과 그 앞뒤"],
    ["입력값", "정상 입력과 형식 오류"],
    ["구현", "상태와 가스, 출력"],
    ["장애", "패닉과 재시작"],
    ["복구", "모든 입력 재실행"],
  ] as const;

  return (
    <VizFrame
      eyebrow="내장 함수 변경 검증"
      title="한 호출의 결과를 중단과 복구 기록까지 이어서 본다"
      description="두 프로그램에 같은 입력을 따로 주고 한 조건씩 바꿔 대조한 뒤 성능을 잰다."
      note="격리한 시험 노드에서 확인할 계획이다. 대상 환경의 처리량과 복구 시간은 아직 측정하지 않았다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div id={scenes.playbackId} data-viz-live-only data-reth-precompiles-validation-scene={active} tabIndex={0} role="group" aria-label="두 구현에서 주소 목록과 가스, 반환값과 중단 뒤 복구를 대조하는 일곱 단계" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div className="sm:hidden">
          <div className="grid grid-cols-7 gap-px bg-border p-px" aria-label="내장 함수 시험 순서">
            {gates.map(([title], index) => (
              <div key={title} className={`min-w-0 bg-background py-2 text-center ${index === active ? "text-primary" : index < active ? "text-foreground" : "text-muted-foreground"}`}>
                <span className="font-mono text-[8px] font-black">{String(index + 1).padStart(2, "0")}</span>
              </div>
            ))}
          </div>
          <StableSceneStack
            active={active}
            scenes={SCENES.map((_, step) => (
              <div key={step} className={`mt-2 border bg-background p-3 ${step === 5 ? "border-amber-500/70" : "border-primary"}`}>
                <strong className="block text-sm">{gates[step][0]}</strong>
                <span className="mt-2 block break-keep text-[10px] leading-4 text-muted-foreground">{gates[step][1]}</span>
              </div>
            ))}
          />
        </div>
        <div className="hidden gap-2 sm:grid sm:grid-cols-2 lg:grid-cols-7">
          {gates.map(([title, body], index) => <Gate key={title} title={title} body={body} state={index === active ? (index === 5 ? "warn" : "active") : index < active ? "done" : "idle"} />)}
        </div>
        <StableSceneStack
          active={active}
          scenes={SCENES.map((_, step) => (
            <section key={step} className="mt-3 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 border border-border bg-background p-3 sm:min-h-[11rem] sm:gap-3 sm:p-4">
              <div className="min-w-0 border border-border p-2 sm:p-3"><span className="font-mono text-[9px] font-black text-muted-foreground">기준</span><strong className="mt-2 block break-keep text-xs sm:text-sm">고정한 기준 구현</strong><span className="mt-1 block break-words text-[9px] leading-4 text-muted-foreground sm:text-[10px]">실험 번호와 입력 해시, 결과</span></div>
              <div className="text-center font-mono text-[10px] font-black text-primary">{step < 6 ? "대조" : "복구"}</div>
              <div className={`min-w-0 border p-2 sm:p-3 ${step === 5 ? "border-amber-500/70" : "border-primary/45"}`}><span className="font-mono text-[9px] font-black text-muted-foreground">변경안</span><strong className="mt-2 block break-keep text-xs sm:text-sm">{step === 5 ? "격리와 자료 보존" : step === 6 ? "기준 판본 복원" : "같은 입력으로 따로 실행"}</strong><span className="mt-1 block break-words text-[9px] leading-4 text-muted-foreground sm:text-[10px]">{step < 4 ? "기록 수집 중" : step === 4 ? "상태와 가스, 출력 대조" : step === 5 ? "잘못된 성공 금지" : "모든 입력 재검사"}</span></div>
            </section>
          ))}
        />
        <StableSceneStack
          active={active}
          scenes={SCENES.map((_, step) => {
            const content = NOTES[step];
            return step === active
              ? <p key={step} data-scene-note className="mt-3 min-h-24 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>
              : <p key={step} className="mt-3 min-h-24 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>;
          })}
        />
        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={["입력", "주소", "가스", "입력값", "구현", "장애", "복구"]} playLabel="검증 절차 재생" className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24" />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
