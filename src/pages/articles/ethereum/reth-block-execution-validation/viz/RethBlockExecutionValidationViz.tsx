import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const labels = ["고정", "기준선", "REVERT", "오류", "포크", "차이", "복구"] as const;
const notes = [
  "두 프로그램에 같은 체인 설정과 부모 상태, 헤더와 블록 원본을 준다. 판본과 빌드 조건을 기록하고 프로세스와 저장 폴더는 분리한다.",
  "정상 입력에서 실행 결과와 변경 묶음, 실행 뒤 검증 판정과 상태 루트를 모두 남긴다. 해시 하나만 같다고 대조를 마치지 않는다.",
  "거래 하나가 REVERT를 돌려준다고 하자. 두 실행기의 실패 영수증과 가스, 논스와 나머지 상태가 같아야 한다. 블록 자체는 유효할 수 있다.",
  "논스나 최소 필요 가스, 거래 형식이 잘못된 입력을 각각 준다. 기존 프로그램이 블록을 거절하면 새 프로그램도 같은 지점에서 거절해야 한다.",
  "포크 적용 직전과 직후의 블록을 각각 실행한다. 환경 구성과 시스템 호출, 거래 결과와 헤더 대조 중 첫 차이가 생긴 곳을 적는다.",
  "헤더의 가스와 영수증, 요청이나 상태 루트의 기댓값을 하나만 바꾼다. 실행이 끝났어도 뒤이은 검사에서 차이를 발견해 거절해야 한다.",
  "새 프로그램을 격리하고 기준 판본과 체인 규칙, 실행 설정을 기록한 대로 되돌린다. 모든 입력과 재시작 뒤 결과가 다시 같아야 서비스를 재개한다.",
] as const;

const baseStatus = ["입력 대기", "통과", "실패 영수증 · 통과", "거절", "통과", "거절", "통과"] as const;
const candidateStatus = ["입력 대기", "통과", "대조 중", "대조 중", "대조 중", "대조 중", "격리 후 재실행"] as const;
const evidence = [
  "판본 · 체인 설정 · 부모 상태 · 블록 원본",
  "결과 · 변경 묶음 · 판정 · 상태 루트",
  "영수증 · 가스 · 논스 · 상태",
  "오류 종류 · 승인한 결과 없음",
  "실행 환경 · 시스템 호출 · 결과 · 헤더 대조",
  "실제 값과 기댓값 · 거절 이유",
  "복구 자료의 요약값 · 재실행 결과",
] as const;

export default function RethBlockExecutionValidationViz() {
  const scenes = useAnimatedScenes(labels.length, 11200, { loop: false });
  const active = scenes.active;
  return (
    <VizFrame
      eyebrow="실무 경로 · 같은 입력을 두 실행기에 재생"
      title="정상 결과를 먼저 기록하고 한 번에 한 조건만 바꾼다"
      description="같은 입력으로 호출 실패와 거래 오류, 포크 적용 전후, 헤더 불일치와 원래 판본 복구를 대조한다."
      note="격리한 사본을 쓰는 실험 계획이다. 실제 장비의 성능과 복구 시간은 아직 재지 않았다. 운영 노드에 장애를 일으키지 않는다."
      canvasClassName="flex flex-col justify-center px-2 py-0 sm:px-5 sm:py-0"
    >
      <div id={scenes.playbackId} data-viz-live-only data-reth-block-execution-validation-scene={active} tabIndex={0} role="group" aria-label="같은 입력으로 두 구현의 결과를 비교하고 오류와 중단 뒤 복구를 확인한다." onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div className="grid grid-cols-7 gap-1">
          {labels.map((label, index) => <div key={label} className="min-w-0 text-center"><span className={`block h-1 ${index === active ? "bg-primary" : index < active ? "bg-primary/35" : "bg-border"}`} /><span className={`mt-1 block font-mono text-[8px] font-black ${index === active ? "text-foreground" : "text-muted-foreground"}`}>{String(index + 1).padStart(2, "0")}<span className="hidden md:inline"> · {label}</span></span></div>)}
        </div>

        <StableSceneStack
          active={active}
          scenes={labels.map((_, step) => (
            <div key={step} className="mt-3 grid grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)] items-stretch gap-2">
              <div className="border border-border p-4">
                <span className="font-mono text-[9px] font-black text-muted-foreground">기준 · v2.8.1</span>
                <strong className="mt-2 block break-keep text-sm">{baseStatus[step]}</strong>
                <p className="mt-2 text-[10px] leading-4 text-muted-foreground">비교할 기준값</p>
              </div>
              <div className="flex items-center justify-center text-primary" aria-hidden>⇄</div>
              <div className={`border p-4 ${step === labels.length - 1 ? "border-amber-500" : "border-primary/60"}`}>
                <span className="font-mono text-[9px] font-black text-primary">변경안</span>
                <strong className="mt-2 block break-keep text-sm">{candidateStatus[step]}</strong>
                <p className="mt-2 text-[10px] leading-4 text-muted-foreground">별도 프로세스와 폴더</p>
              </div>
            </div>
          ))}
        />

        <StableSceneStack
          active={active}
          scenes={labels.map((_, step) => (
            <div key={step} className="mt-3 border-y border-border py-3">
              <p className="font-mono text-[9px] font-black text-primary">현재 대조할 증거</p>
              <p className="mt-1 break-keep text-xs font-bold leading-5">{evidence[step]}</p>
            </div>
          ))}
        />

        <StableSceneStack
          active={active}
          scenes={labels.map((_, step) => (
            <div key={step} className="mt-3 grid grid-cols-4 gap-px bg-border p-px text-center">
              {[
                ["결과", step === 0 ? "—" : step === 3 ? "오류" : "영수증·가스"],
                ["상태", step === 0 ? "—" : step === 3 ? "미승인" : "변경 묶음"],
                ["판정", step < 1 ? "—" : step === 2 ? "유효 가능" : step === 3 || step === 5 ? "거절" : "대조"],
                ["복구", step === 6 ? "재실행" : "대기"],
              ].map(([title, value]) => <div key={title} className="min-w-0 bg-background px-2 py-3"><strong className="block text-[10px]">{title}</strong><span className="mt-1 block break-keep text-[9px] leading-4 text-muted-foreground">{value}</span></div>)}
            </div>
          ))}
        />

        <StableSceneStack
          active={active}
          scenes={labels.map((_, step) => {
            const content = <>
              <strong className="mb-1 block font-mono text-[9px] text-primary">{String(step + 1).padStart(2, "0")}/{String(labels.length).padStart(2, "0")} · {labels[step]}</strong>
              {notes[step]}
            </>;
            return step === active
              ? <p key={step} data-scene-note className="mt-3 min-h-36 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:h-auto sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>
              : <p key={step} className="mt-3 min-h-36 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:h-auto sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>;
          })}
        />
        <AnimatedSceneControls {...scenes} labels={labels} controlLabels={["고정", "기준", "REVERT", "오류", "포크", "차이", "복구"]} playLabel="실행 결과 대조 과정 재생" className="sticky bottom-0 mt-0 bg-background/95 sm:static sm:!min-h-0 sm:!border-t-0 sm:bg-transparent sm:!pt-2 [&>p]:hidden [&_[data-viz-desktop-controls]]:gap-1 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button]:px-1 [&_[data-viz-desktop-controls]>button]:py-1 [&_[data-viz-desktop-controls]>button:last-child]:w-20" />
      </div>
      <StaticSceneList labels={labels} notes={notes} />
    </VizFrame>
  );
}
