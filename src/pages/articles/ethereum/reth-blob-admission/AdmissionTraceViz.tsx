import { StableSceneStack } from "@/components/viz/StableSceneStack";
import type { ReactNode } from "react";
import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const labels = [
  "제출",
  "거래 형식",
  "상태 조회",
  "계정",
  "사이드카",
  "결과",
  "대기열",
] as const;

const notes = [
  "외부에서 받은 T₀는 유형 3 거래다. v0 사이드카 한 개가 딸려 있다. 아직 검증 전이고 대기열에도 들어가지 않았다.",
  "계정을 읽기 전에 포크와 거래 크기, 가스와 수수료 조건, 체인 식별자, 거래에 필요한 최소 가스와 블롭 개수를 확인한다.",
  "첫 검사를 통과하면 최신 계정 상태를 읽을 준비를 한다. 상태를 가져오지 못하면 Error다. 거래의 규칙 위반을 뜻하는 Invalid와 구별한다.",
  "같은 시점의 계정에서 바이트코드와 논스, 잔액을 확인한다. 거래와 계정의 순번은 모두 7이다. T₀의 최대 비용을 잔액으로 감당할 수 있는지 본다.",
  "새로 받은 사이드카는 Present다. 적용 중인 포크에 맞는 버전인지 보고 거래의 참조값과 KZG 증명을 검사한다.",
  "새로 받은 블롭 거래가 모든 검사를 통과하면 ValidWithSidecar다. 규칙 위반은 Invalid, 조회 실패는 Error로 기록한다.",
  "검증을 통과한 거래는 대기열의 등록과 용량 검사를 거친다. 잠금을 푼 뒤 새로 등록한 거래의 자료를 저장한다. 용량 때문에 빠진 거래의 자료는 이어서 지운다.",
] as const;

function Stage({
  number,
  title,
  detail,
  state,
}: {
  number: number;
  title: string;
  detail: string;
  state: "future" | "current" | "done";
}) {
  return (
    <div
      className={`min-w-0 border p-3 transition-colors duration-300 ${
        state === "current"
          ? "border-primary bg-primary/5"
          : state === "done"
            ? "border-primary/35 bg-background"
            : "border-border bg-background text-muted-foreground/65"
      }`}
    >
      <div className="flex items-baseline justify-between gap-2">
        <strong className="break-keep text-xs">{title}</strong>
        <span className="font-mono text-[9px] font-black text-primary">
          {String(number + 1).padStart(2, "0")}
        </span>
      </div>
      <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">
        {detail}
      </p>
    </div>
  );
}

function MobileCard({
  eyebrow,
  title,
  rows,
}: {
  eyebrow: string;
  title: string;
  rows: readonly [string, string][];
}) {
  return (
    <section className="border border-primary p-3">
      <span className="text-[8px] font-black tracking-[0.12em] text-muted-foreground">
        {eyebrow}
      </span>
      <h4 className="mt-1 break-keep text-sm font-bold">{title}</h4>
      <dl className="mt-3 grid gap-px bg-border p-px text-[10px] leading-4">
        {rows.map(([term, description]) => (
          <div key={term} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-2 bg-background px-2 py-2">
            <dt className="font-bold text-primary">{term}</dt>
            <dd className="break-keep text-muted-foreground">{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function AdmissionTraceViz() {
  const scenes = useAnimatedScenes(labels.length, 9000, { loop: false });
  const active = scenes.active;
  const status = (step: number) =>
    active === step ? "current" : active > step ? "done" : "future";

  const mobileScenes: readonly ReactNode[] = [
    <MobileCard
      key="input"
      eyebrow="EXTERNAL SUBMISSION"
      title="T₀ · 새 블롭 거래"
      rows={[
        ["거래", "유형 3 · 순번 7 · 블롭 참조 1개"],
        ["사이드카", "v0 · 블롭과 커밋먼트, 증명 각 1개"],
        ["현재 상태", "아직 미검증 · 미삽입"],
      ]}
    />,
    <MobileCard
      key="stateless"
      eyebrow="VALIDATE_STATELESS"
      title="계정 없이 할 수 있는 검사"
      rows={[
        ["포크와 유형", "칸쿤과 EIP-4844 적용 여부"],
        ["형식과 비용", "크기·가스·수수료·체인과 최소 가스"],
        ["블롭 개수", "1개 이상, 포크별 한도 이하"],
      ]}
    />,
    <MobileCard
      key="provider"
      eyebrow="STATE PROVIDER"
      title="검사에 통과한 거래의 계정을 읽는다"
      rows={[
        ["성공", "같은 시점의 계정 정보로 검사"],
        ["실패", "조회 실패는 Error"],
        ["이유", "입력 위반과 노드 의존성 장애를 분리"],
      ]}
    />,
    <MobileCard
      key="account"
      eyebrow="VALIDATE_STATEFUL"
      title="T₀와 보낸 계정을 대조한다"
      rows={[
        ["바이트코드", "허용하는 방식으로 보냈는지 확인"],
        ["논스", "T₀ 7 · 계정 7"],
        ["잔액", "최대 비용이 잔액 이하인지 확인"],
      ]}
    />,
    <MobileCard
      key="sidecar"
      eyebrow="VALIDATE_EIP4844"
      title="새 사이드카의 참조값과 증명을 확인한다"
      rows={[
        ["버전", "포크에서 허용하는 v0 또는 v1"],
        ["참조값", "거래 참조값과 커밋먼트 대조"],
        ["KZG", "블롭과 커밋먼트, 증명"],
      ]}
    />,
    <MobileCard
      key="outcome"
      eyebrow="TYPED OUTCOME"
      title="검사 결과를 세 가지로 나눈다"
      rows={[
        ["Valid", "현재 기준으로 등록 시도 가능"],
        ["Invalid", "거래 규칙 위반"],
        ["Error", "검사에 필요한 자료 조회 실패"],
      ]}
    />,
    <MobileCard
      key="pool"
      eyebrow="POOL INSERTION"
      title="검증 뒤에 등록을 시도한다"
      rows={[
        ["대기열", "중복과 교체, 순서 확인"],
        ["용량", "등록 뒤 discard_worst로 한도 적용"],
        ["사이드카", "새 자료를 저장한 뒤 빠진 자료를 정리"],
      ]}
    />,
  ];

  return (
    <VizFrame
      className="scroll-mt-20"
      eyebrow="블롭 거래 T₀의 접수"
      title="검증이 끝난 거래를 대기열에 넣어 본다"
      description="T₀가 거래 자체의 검사와 계정 조회, 사이드카 검증을 거쳐 대기열에 등록되기까지 일곱 단계를 따라간다."
      note="거래 순번과 금액은 설명용이다. 실제 한도와 포크, 상태는 노드 설정과 기준 블록에서 확인한다."
      canvasClassName="flex flex-col justify-center px-2 py-0 sm:px-5 sm:py-0"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-blob-admission-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Reth가 블롭 거래 한 건을 검사하고 대기열에 넣는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="sm:hidden">
          <div className="grid grid-cols-7 gap-1" aria-label="블롭 거래를 받는 일곱 단계">
            {labels.map((label, index) => (
              <div key={label} className="min-w-0 text-center">
                <span className={`block h-1 ${index === active ? "bg-primary" : index < active ? "bg-primary/35" : "bg-border"}`} />
                <span className={`mt-1 block font-mono text-[8px] font-black ${index === active ? "text-foreground" : "text-muted-foreground"}`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-2 flex min-h-60 items-center">
            <div className="w-full"><StableSceneStack active={active} scenes={mobileScenes} /></div>
          </div>
        </div>

        <div className="hidden gap-3 border border-border bg-background p-3 sm:grid">
          <div className="grid grid-cols-[minmax(0,1fr)_2rem_minmax(0,1fr)] items-stretch gap-3">
            <section className="grid gap-2" aria-label="거래와 계정 검사">
              <p className="text-[9px] font-black tracking-[0.12em] text-muted-foreground">TRANSACTION VALIDATOR</p>
              <Stage number={0} title="T₀ · 제출" detail="유형 3 · 순번 7 · v0 사이드카" state={status(0)} />
              <Stage number={1} title="거래 형식" detail="포크·크기·가스·수수료·체인·블롭 개수" state={status(1)} />
              <Stage number={2} title="상태 조회" detail="최신 계정 상태 조회에 실패하면 Error" state={status(2)} />
              <Stage number={3} title="계정" detail="바이트코드·논스·잔액" state={status(3)} />
            </section>

            <div className="flex items-center justify-center" aria-hidden>
              <span className={`text-2xl transition-colors ${active >= 4 ? "text-primary" : "text-muted-foreground/30"}`}>→</span>
            </div>

            <section className="grid gap-2" aria-label="블롭 검증과 대기열 등록">
              <p className="text-[9px] font-black tracking-[0.12em] text-muted-foreground">BLOB · POOL BOUNDARY</p>
              <Stage number={4} title="사이드카" detail="버전·참조값과 KZG 증명" state={status(4)} />
              <Stage number={5} title="검증 결과" detail="ValidWithSidecar · Invalid · Error" state={status(5)} />
              <Stage number={6} title="대기열 등록" detail="등록과 용량 검사 뒤 BlobStore에 전달" state={status(6)} />
              <div className="grid grid-cols-3 gap-px bg-border p-px text-center text-[9px] leading-4">
                <div className={`bg-background px-1 py-2 ${active >= 5 ? "opacity-100" : "opacity-45"}`}><strong className="block text-emerald-700">VALID</strong><span>현재 기준</span></div>
                <div className={`bg-background px-1 py-2 ${active >= 1 ? "opacity-100" : "opacity-45"}`}><strong className="block text-amber-700">INVALID</strong><span>규칙 위반</span></div>
                <div className={`bg-background px-1 py-2 ${active >= 2 ? "opacity-100" : "opacity-45"}`}><strong className="block text-rose-700">ERROR</strong><span>조회 실패</span></div>
              </div>
            </section>
          </div>
        </div>

        <StableSceneStack
          active={active}
          scenes={labels.map((_, step) => {
            const content = <>
              <strong className="mb-1 block font-mono text-[9px] text-primary">
                {String(step + 1).padStart(2, "0")}/{String(labels.length).padStart(2, "0")} · {labels[step]}
              </strong>
              {notes[step]}
            </>;
            return step === active
              ? <p key={step} data-scene-note className="mt-2 min-h-20 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-14 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>
              : <p key={step} className="mt-2 min-h-20 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-14 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>;
          })}
        />
        <AnimatedSceneControls
          {...scenes}
          labels={labels}
          controlLabels={["제출", "형식", "조회", "계정", "블롭", "결과", "대기열"]}
          playLabel="Blob admission 경로 재생"
          className="mt-0 sm:!min-h-0 sm:!border-t-0 sm:!pt-2 [&>p]:hidden [&_[data-viz-desktop-controls]]:gap-1 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button]:px-1 [&_[data-viz-desktop-controls]>button]:py-1 [&_[data-viz-desktop-controls]>button:last-child]:w-20"
        />
      </div>
      <StaticSceneList labels={labels} notes={notes} />
    </VizFrame>
  );
}
