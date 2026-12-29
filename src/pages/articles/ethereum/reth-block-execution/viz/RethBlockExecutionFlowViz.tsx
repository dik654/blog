import { StableSceneStack } from "@/components/viz/StableSceneStack";
import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const labels = ["입력", "환경", "사전", "송금 1", "송금 2", "사후", "결과", "검증"] as const;

const notes = [
  "부모 상태에서 Alice의 잔액은 10 ETH, Bob과 Carol은 각각 0 ETH다. 블록 본문에 송금 두 건이 이 순서로 들어 있다.",
  "헤더와 ChainSpec을 읽어 적용할 규칙과 기본 수수료, 수수료 수령자, 가스 한도와 시스템 호출에 필요한 자료를 정한다. 아직 거래는 실행하지 않았다.",
  "거래를 실행하기 전에 이 블록의 규칙이 정한 시스템 호출로 블록 해시나 비콘 루트 등을 처리한다. 세 사람의 잔액 표에는 별도 시스템 계정의 변경이 나타나지 않는다.",
  "Alice가 Bob에게 3 ETH를 보내고 가스 21,000에 해당하는 수수료 0.000021 ETH를 낸다. 첫 영수증의 누적 가스는 21,000이다.",
  "Bob의 새 잔액은 3 ETH다. Carol에게 2 ETH를 보내고 수수료 0.000021 ETH를 낸다. 누적 가스는 42,000이 된다.",
  "거래를 모두 처리하면 적용 규칙에 따라 요청과 인출, 보상 등의 사후 변경을 반영한다. 어떤 항목을 처리할지는 블록 시각과 ChainSpec에 달려 있다.",
  "영수증과 요청, 가스 사용량을 돌려준다. 변경 묶음에는 바뀐 계정의 변경 전후 값과 되돌릴 기록이 있다. 이 결과를 아직 검증하지는 않았다.",
  "별도 검증 코드가 가스 사용량, 영수증 루트, 로그 블룸, 규칙에 따른 요청과 접근 목록의 해시, 상태 루트를 헤더와 대조한다. 하나라도 다르면 기준 체인에 올리기 전에 거절한다.",
] as const;

const balances = [
  ["10.000000", "0.000000", "0.000000"],
  ["10.000000", "0.000000", "0.000000"],
  ["10.000000", "0.000000", "0.000000"],
  ["6.999979", "3.000000", "0.000000"],
  ["6.999979", "0.999979", "2.000000"],
  ["6.999979", "0.999979", "2.000000"],
  ["6.999979", "0.999979", "2.000000"],
  ["6.999979", "0.999979", "2.000000"],
] as const;

const activeDetail = [
  ["부모 상태", "송금 순서 · Alice→Bob, Bob→Carol"],
  ["실행 환경과 입력", "적용 규칙 · 기본 1 gwei · 가스 한도"],
  ["사전 처리", "시스템 계정 변경"],
  ["첫 영수증", "성공 · 누적 가스 21,000"],
  ["둘째 영수증", "성공 · 누적 가스 42,000"],
  ["사후 처리", "요청과 인출, 보상"],
  ["BlockExecutionOutput", "실행 결과와 변경 묶음"],
  ["수락 여부", "헤더와 비교"],
] as const;

export default function RethBlockExecutionFlowViz() {
  const scenes = useAnimatedScenes(labels.length, 9800, { loop: false });
  const active = scenes.active;
  const [alice, bob, carol] = balances[active];

  return (
    <VizFrame
      eyebrow="개념 경로 · 같은 블록의 두 송금"
      title="다음 거래가 앞 거래의 결과를 읽고 실행 뒤에는 검증이 이어진다"
      description="세 사람의 잔액과 누적 가스를 보며 입력과 환경, 사전 변경, 두 송금, 사후 변경, 결과와 검증을 여덟 장면으로 따라간다."
      note="금액과 가스는 순서를 설명하려고 정한 예다. 실제 네트워크의 처리량이나 수수료를 측정하지 않았다. 시스템 계정은 세 사람의 잔액 표에서 생략했다."
      canvasClassName="flex flex-col justify-center px-2 py-0 sm:px-5 sm:py-0"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-block-execution-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Reth가 부모 상태에서 블록을 실행하고 결과를 검증하는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-8 gap-1">
          {labels.map((label, index) => (
            <div key={label} className="min-w-0 text-center">
              <span className={`block h-1 ${index === active ? "bg-primary" : index < active ? "bg-primary/35" : "bg-border"}`} />
              <span className={`mt-1 block break-keep font-mono text-[8px] font-black ${index === active ? "text-foreground" : "text-muted-foreground"}`}>
                {String(index + 1).padStart(2, "0")}
                <span className="hidden md:inline"> · {label}</span>
              </span>
            </div>
          ))}
        </div>

        <StableSceneStack
          active={active}
          scenes={labels.map((_, step) => (
            <div key={step} className="mt-3 border-y border-border py-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[9px] font-black text-primary">{activeDetail[step][0]}</p>
                  <p className="mt-1 break-keep text-xs font-bold leading-5">{activeDetail[step][1]}</p>
                </div>
                <span className={`shrink-0 border px-2 py-1 font-mono text-[9px] font-bold ${step === labels.length - 1 ? "border-emerald-500 text-emerald-700" : "border-border text-muted-foreground"}`}>
                  {step === labels.length - 1 ? "검증 중" : "임시 실행"}
                </span>
              </div>
            </div>
          ))}
        />

        <div className="mt-3 grid grid-cols-3 gap-px bg-border p-px text-center">
          {[
            ["Alice", alice],
            ["Bob", bob],
            ["Carol", carol],
          ].map(([name, value]) => (
            <div key={name} className="min-w-0 bg-background px-2 py-3">
              <strong className="text-xs">{name}</strong>
              <span className="mt-1 block break-all font-mono text-[10px] text-primary sm:text-xs">{value}</span>
              <span className="block text-[9px] text-muted-foreground">ETH</span>
            </div>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)] items-stretch gap-2 text-center">
          <div className={`border px-2 py-3 ${active === 3 ? "border-primary" : "border-border"}`}>
            <strong className="block break-keep text-xs">Alice → Bob · 3 ETH</strong>
            <span className="mt-1 block text-[9px] leading-4 text-muted-foreground">가스 21,000 · 수수료 0.000021 ETH</span>
          </div>
          <div className="flex items-center justify-center text-primary" aria-hidden>→</div>
          <div className={`border px-2 py-3 ${active === 4 ? "border-primary" : "border-border"}`}>
            <strong className="block break-keep text-xs">Bob → Carol · 2 ETH</strong>
            <span className="mt-1 block text-[9px] leading-4 text-muted-foreground">가스 21,000 · 수수료 0.000021 ETH</span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-px bg-border p-px text-[10px] leading-4">
          <div className="bg-background p-2"><strong className="block text-xs">영수증</strong><span className="text-muted-foreground">{active < 3 ? "0" : active === 3 ? "1" : "2"}건</span></div>
          <div className="bg-background p-2"><strong className="block text-xs">사용 가스</strong><span className="text-muted-foreground">{active < 3 ? "0" : active === 3 ? "21,000" : "42,000"}</span></div>
          <div className="bg-background p-2"><strong className="block text-xs">상태</strong><span className="text-muted-foreground">{active < 3 ? "부모" : active < 6 ? "변경 중" : "묶음"}</span></div>
        </div>

        <StableSceneStack
          active={active}
          scenes={labels.map((_, step) => {
            const content = <>
              <strong className="mb-1 block font-mono text-[9px] text-primary">{String(step + 1).padStart(2, "0")}/{String(labels.length).padStart(2, "0")} · {labels[step]}</strong>
              {notes[step]}
            </>;
            return step === active
              ? <p key={step} data-scene-note className="mt-3 min-h-32 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:h-auto sm:min-h-16 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>
              : <p key={step} className="mt-3 min-h-32 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:h-auto sm:min-h-16 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>;
          })}
        />

        <AnimatedSceneControls
          {...scenes}
          labels={labels}
          controlLabels={["입력", "환경", "사전", "송금1", "송금2", "사후", "결과", "검증"]}
          playLabel="블록 실행 순서 재생"
          className="sticky bottom-0 mt-0 bg-background/95 sm:static sm:!min-h-0 sm:!border-t-0 sm:bg-transparent sm:!pt-2 [&>p]:hidden [&_[data-viz-desktop-controls]]:gap-1 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button]:px-1 [&_[data-viz-desktop-controls]>button]:py-1 [&_[data-viz-desktop-controls]>button:last-child]:w-20"
        />
      </div>
      <StaticSceneList labels={labels} notes={notes} />
    </VizFrame>
  );
}
