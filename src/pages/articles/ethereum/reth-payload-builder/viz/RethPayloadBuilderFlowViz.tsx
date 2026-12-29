import { StableSceneStack } from "@/components/viz/StableSceneStack";
import type { ReactNode } from "react";
import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const labels = [
  "요청",
  "검증",
  "작업",
  "선택",
  "실행",
  "개선",
  "반환",
] as const;

const notes = [
  "합의 클라이언트가 부모로 쓸 끝 블록과 다음 블록의 속성을 보낸다. 속성에는 시각과 수수료를 받을 주소, prevRandao와 포크별 필드가 들어간다.",
  "API 버전과 포크를 확인하고 다음 시각이 현재 끝 블록보다 늦은지 본다. 시각이 잘못되면 이미 반영한 체인 변경은 유지하고 조립은 시작하지 않는다.",
  "부모와 속성으로 8바이트 번호를 계산하고 작업을 등록한다. 작업이 부모 헤더와 속성, 마감과 자원 사용 기간을 관리한다.",
  "기본 수수료와 블롭 수수료에 맞는 거래를 찾는다. 매번 지금 대기 중인 거래를 읽는다.",
  "가스와 블롭 수, 블록 크기를 각각 살핀다. 유효한 실행의 상태 변화와 영수증, 사용량, 팁을 임시 후보에 반영한다.",
  "다음 주기에 대기열을 다시 읽어 처음부터 조립할 수 있다. 팁 합계가 기존 후보보다 커야 바꾼다.",
  "getPayload가 번호에 연결된 시각과 버전을 확인한다. 최선의 후보가 없으면 진행 중인 조립을 기다리거나 빈 후보와 먼저 끝나는 쪽을 택한다.",
] as const;

function MobileScene({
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
      <span className="font-mono text-[8px] font-black tracking-[0.12em] text-primary">{eyebrow}</span>
      <h4 className="mt-1 break-keep text-sm font-bold">{title}</h4>
      <dl className="mt-3 grid gap-px bg-border p-px text-[10px] leading-4">
        {rows.map(([term, description]) => (
          <div key={term} className="grid grid-cols-[4.75rem_minmax(0,1fr)] gap-2 bg-background px-2 py-2">
            <dt className="font-bold text-primary">{term}</dt>
            <dd className="break-keep text-muted-foreground">{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Stage({
  title,
  detail,
  value,
  active,
}: {
  title: string;
  detail: string;
  value: string;
  active: boolean;
}) {
  return (
    <div className={`min-w-0 border px-3 py-3 transition-colors duration-300 ${active ? "border-primary bg-primary/5" : "border-border bg-background text-muted-foreground/65"}`}>
      <strong className="block break-keep text-xs">{title}</strong>
      <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground">{detail}</span>
      <code className="mt-2 block break-all text-[9px] text-primary">{value}</code>
    </div>
  );
}

export default function RethPayloadBuilderFlowViz() {
  const scenes = useAnimatedScenes(labels.length, 9200, { loop: false });
  const active = scenes.active;

  const mobileScenes: readonly ReactNode[] = [
    <MobileScene key="request" eyebrow="ENGINE_FORKCHOICEUPDATED" title="다음 블록의 조건을 받는다" rows={[["Head", "parent block hash"], ["Attributes", "timestamp · recipient · randao"], ["결과", "아직 후보 없음"]]} />,
    <MobileScene key="validate" eyebrow="TWO VALIDATION GATES" title="규칙과 블록 시각을 확인한다" rows={[["API", "버전별 속성"], ["Tree", "timestamp > head timestamp"], ["실패", "조립하지 않음"]]} />,
    <MobileScene key="job" eyebrow="PAYLOAD SERVICE" title="번호와 작업을 연결한다" rows={[["ID", "SHA-256 결과 앞 8바이트"], ["고정", "parent · attributes"], ["작업", "deadline · resources"]]} />,
    <MobileScene key="select" eyebrow="CURRENT TXPOOL VIEW" title="매번 대기열을 새로 읽는다" rows={[["입력", "base fee · blob fee"], ["순서", "best transactions"], ["주의", "거래 목록이 바뀔 수 있음"]]} />,
    <MobileScene key="execute" eyebrow="TEMPORARY BLOCK STATE" title="유효한 실행 결과를 반영한다" rows={[["Budget", "가스 · 블롭 수 · RLP 크기"], ["EVM", "state diff · receipt"], ["Value", "Σ tip × actual gas"]]} />,
    <MobileScene key="improve" eyebrow="INTERVAL REBUILD" title="더 나은 후보를 보관한다" rows={[["새 시도", "대기열 다시 읽기"], ["Better", "후보 교체"], ["Aborted", "기존 후보 유지"]]} />,
    <MobileScene key="resolve" eyebrow="ENGINE_GETPAYLOAD" title="번호로 후보를 찾는다" rows={[["검사", "timestamp · API version"], ["Resolve", "최선 또는 대체 후보"], ["경계", "체인 확정 전"]]} />,
  ];

  return (
    <VizFrame
      eyebrow="Engine API 요청 한 건"
      title="같은 작업에서 대기 중인 거래를 다시 읽고 후보를 개선한다"
      description="forkchoiceUpdated로 조립을 요청한 뒤 getPayload로 후보를 받기까지 일곱 장면을 따라간다."
      note="거래 건수나 금액을 생략하고 작업별로 어떤 값을 관리하는지 살펴본다. Reth v2.8.1의 기본 제한 시간이나 실제 네트워크 성능을 나타내지 않는다."
      canvasClassName="flex flex-col justify-center px-2 py-0 sm:px-5 sm:py-0"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-payload-builder-scene={active}
        tabIndex={0}
        role="group"
        aria-label="합의 클라이언트의 요청으로 Reth가 후보 블록을 조립하는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="sm:hidden">
          <div className="grid grid-cols-7 gap-1" aria-label="후보 조립과 조회의 일곱 단계">
            {labels.map((label, index) => (
              <div key={label} className="min-w-0 text-center">
                <span className={`block h-1 ${index === active ? "bg-primary" : index < active ? "bg-primary/35" : "bg-border"}`} />
                <span className={`mt-1 block font-mono text-[8px] font-black ${index === active ? "text-foreground" : "text-muted-foreground"}`}>{String(index + 1).padStart(2, "0")}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 flex min-h-72 items-center"><div className="w-full"><StableSceneStack active={active} scenes={mobileScenes} /></div></div>
        </div>

        <div className="hidden border border-border bg-background p-3 sm:block">
          <div className="grid grid-cols-7 gap-1">
            {labels.map((label, index) => (
              <div key={label} className={`min-w-0 border-t-2 px-1 py-2 text-center text-[9px] font-bold ${index === active ? "border-primary text-foreground" : index < active ? "border-primary/35 text-muted-foreground" : "border-border text-muted-foreground/55"}`}>
                {String(index + 1).padStart(2, "0")} · {label}
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-[minmax(0,1fr)_2rem_minmax(0,1fr)_2rem_minmax(0,1fr)] items-center gap-2">
            <Stage title="엔진 API" detail={active < 2 ? "요청 수신" : active < 6 ? "payloadId 반환" : "getPayload 호출"} value={active < 6 ? "forkchoiceUpdated(attrs)" : "getPayload(id)"} active={active <= 1 || active === 6} />
            <span className="text-center text-primary" aria-hidden>→</span>
            <Stage title="조립 서비스와 작업" detail={active < 2 ? "아직 등록 전" : active < 5 ? "반복 조립" : active < 6 ? "후보 교체" : "조회 뒤 제거"} value={active < 2 ? "—" : "id → {config, best, deadline}"} active={active === 2 || active === 5 || active === 6} />
            <span className="text-center text-primary" aria-hidden>→</span>
            <Stage title="조립기의 임시 상태" detail={active < 3 ? "실행 전" : active < 4 ? "현재 대기열" : active < 5 ? "EVM 실행 중" : "최선의 후보 보관"} value={active < 3 ? "—" : active === 3 ? "best_txs(base_fee, blob_fee)" : "block + receipts + fees"} active={active >= 3} />
          </div>
          <div className="mt-3 grid gap-px bg-border p-px text-[10px] leading-4 sm:grid-cols-4">
            {[
              ["고정되는 것", "parent · attributes · payloadId"],
              ["다시 읽는 것", "매번 현재 대기열"],
              ["임시 상태", "candidate state · receipts · fees"],
              ["아직 모르는 것", "제안자의 선택과 기준 체인 포함 여부"],
            ].map(([title, body]) => <div key={title} className="bg-background px-3 py-2"><strong>{title}</strong><span className="mt-1 block text-muted-foreground">{body}</span></div>)}
          </div>
        </div>

        <StableSceneStack
          active={active}
          scenes={labels.map((_, step) => {
            const content = <>
              <strong className="mb-1 block font-mono text-[9px] text-primary">{String(step + 1).padStart(2, "0")}/{String(labels.length).padStart(2, "0")} · {labels[step]}</strong>
              {notes[step]}
            </>;
            return step === active
              ? <p key={step} data-scene-note className="mt-2 min-h-28 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-14 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>
              : <p key={step} className="mt-2 min-h-28 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-14 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>;
          })}
        />
        <AnimatedSceneControls
          {...scenes}
          labels={labels}
          controlLabels={["요청", "검증", "작업", "선택", "실행", "개선", "반환"]}
          playLabel="후보 조립 과정 재생"
          className="mt-0 sm:!min-h-0 sm:!border-t-0 sm:!pt-2 [&>p]:hidden [&_[data-viz-desktop-controls]]:gap-1 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button]:px-1 [&_[data-viz-desktop-controls]>button]:py-1 [&_[data-viz-desktop-controls]>button:last-child]:w-20"
        />
      </div>
      <StaticSceneList labels={labels} notes={notes} />
    </VizFrame>
  );
}
