import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["입력 고정", "후보", "초기 확인", "자료 경로", "장애", "복구", "결정"] as const;
const NOTES = [
  "각 판의 커밋과 기능, 통신 설정과 체인 규칙을 고정한다. 노드 탐색 응답과 시계, 난수 초깃값, 장애 일정도 같은 실행 기록에 묶는다.",
  "같은 주소와 노드 기록을 주고 후보 수, 접속 순서와 준비 중인 자리 수를 비교한다. 서명이 있어도 아직 활성 연결은 없다.",
  "인증한 ID와 Hello의 ID, 지원 목록의 교집합과 선택한 버전, Status 결과를 한 세션 단위로 대조한다.",
  "같은 알림과 요청, 응답을 재생한다. 어떤 메시지를 받아들이고 어떤 중복이나 요청하지 않은 응답을 거절하는지, 대기열과 요청을 비웠는지 본다.",
  "ID나 최초 블록 불일치, 공통 규격 없음, Status 무응답, 크기 초과와 느린 수신을 따로 확인한다. 종료 사유나 정리 결과가 달라지면 실패다.",
  "변경판을 격리하고 실행 파일과 기능, 통신 설정을 복구한다. 같은 시험을 모두 통과하고 자리를 돌려주고 버퍼도 비워야 복구에 성공한다.",
  "결과와 자원 사용 한도, 재시작과 복구를 대조한 뒤에야 지연과 CPU, 메모리를 비교한다. 실제 측정값이 없으면 제안 단계로 남긴다.",
] as const;

const GATES = [
  ["조건", "판본과 설정, 체인"],
  ["후보", "주소와 접속, 준비"],
  ["확인", "ID와 버전, 체인"],
  ["자료", "알림과 요청, 대기열"],
  ["장애", "종료 사유와 정리"],
  ["복원", "다시 실행"],
  ["결정", "채택과 기각"],
] as const;

export default function RethNetworkValidationViz() {
  const scenes = useAnimatedScenes(SCENES.length, 10000, { loop: false });
  const active = scenes.active;
  const warning = active === 4;

  return (
    <VizFrame
      eyebrow="Reth 통신 기능 변경 시험"
      title="같은 연결에서 처리 결과와 자원 정리, 복구 과정을 비교한다"
      description="속도를 재기 전에 ID와 선택 버전, Status 결과와 받아들인 메시지가 같은지, 연결이 쓴 자리를 돌려줬는지 확인한다."
      note="격리한 시험 노드에서 할 일이다. 실제 장비에서 연결 시간과 복구 시간을 아직 재지 않았다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-network-validation-scene={active}
        tabIndex={0}
        role="group"
        aria-label="통신 시험의 조건을 정해 두 판을 나란히 검증하고 복구와 채택을 판단하는 일곱 단계"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-7 gap-px bg-border p-px" aria-label="네트워크 변경 검증 전체 단계">
          {GATES.map(([title], index) => (
            <div key={title} className={`min-w-0 bg-background py-2 text-center ${index === active ? warning ? "text-amber-700 dark:text-amber-300" : "text-primary" : index < active ? "text-foreground" : "text-muted-foreground"}`}>
              <span className="block font-mono text-[8px] font-black">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 hidden break-keep text-[8px] leading-3 sm:block lg:text-[9px]">{title}</strong>
            </div>
          ))}
        </div>

        <StableSceneStack
          active={active}
          scenes={SCENES.map((_, step) => (
            <section key={step} className="mt-3 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-2 border border-border bg-background p-3 sm:min-h-[11rem] sm:gap-3 sm:p-4">
              <div className="min-w-0 border border-border p-2 sm:p-3">
                <span className="font-mono text-[9px] font-black text-muted-foreground">기준판</span>
                <strong className="mt-2 block break-keep text-xs sm:text-sm">고정한 기준 구현</strong>
                <span className="mt-2 block break-keep text-[9px] leading-4 text-muted-foreground sm:text-[10px]">실행 번호와 연결 기록, 자원 사용량</span>
                <span className="mt-2 block break-keep text-[10px] font-bold text-primary">기대 결과</span>
              </div>
              <div className="flex items-center text-center font-mono text-[10px] font-black text-primary">{step === 5 ? "복구" : "대조"}</div>
              <div className={`min-w-0 border p-2 sm:p-3 ${step === 4 ? "border-amber-500/70" : "border-primary/45"}`}>
                <span className="font-mono text-[9px] font-black text-muted-foreground">변경판</span>
                <strong className="mt-2 block break-keep text-xs sm:text-sm">
                  {step < 4 ? "같은 연결을 따로 시험" : step === 4 ? "격리와 기록 보존" : step === 5 ? "기준판 복원" : "채택 조건 확인"}
                </strong>
                <span className="mt-2 block break-keep text-[9px] leading-4 text-muted-foreground sm:text-[10px]">{GATES[step][1]}</span>
                <span className={`mt-2 block break-keep text-[10px] font-bold ${step === 4 ? "text-amber-700 dark:text-amber-300" : "text-primary"}`}>{step < 4 ? "기록 수집 중" : step === 4 ? "잘못된 연결과 남은 자원 확인" : step === 5 ? "전체 시험 재통과" : "제안 또는 기각"}</span>
              </div>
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
        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["입력", "후보", "초기 확인", "자료", "장애", "복구", "결정"]}
          playLabel="검증 절차 재생"
          className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
