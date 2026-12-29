import { StableSceneStack } from "@/components/viz/StableSceneStack";
import type { ReactNode } from "react";
import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const labels = [
  "부모 상태",
  "설정 선택",
  "합계 검사",
  "가격 조건",
  "다음 초과분",
  "기본료",
  "헤더 검산",
] as const;

const notes = [
  "부모 블록의 초과분은 2개분, 사용량은 18개분이다. 실행 기본료를 1 Gwei로 고정하고 EIP-7918의 계산을 따라간다.",
  "헤더의 입력은 부모에게서 읽는다. 목표와 한도, 가격 갱신에 쓸 분모는 자식 시각에 맞춰 BPO2에서 고른다.",
  "2+18=20은 목표 14보다 크다. 0을 돌려주는 조건에 해당하지 않으므로 가격을 비교한다.",
  "부모 초과분으로 구한 블롭 하나의 명목 가격은 131,072 wei다. 8,192에 실행 기본료 1 Gwei를 곱한 값이 더 크므로 EIP-7918에서 추가한 계산을 쓴다.",
  "자식 초과분은 2+floor(18×(21−14)/21)=8개분이다. EIP-4844의 원래 식으로 목표를 뺀다면 6개분이 되지만 지금의 가격 조건에서는 8개분을 쓴다.",
  "블롭 가스 8×131,072를 정수 계산에 넣으면 기본료는 여전히 블롭 가스당 1 wei다. 초과분이 늘었다고 가격이 바로 오르지는 않는다.",
  "검증자는 부모 헤더와 자식 시각으로 초과분 8개분을 다시 계산한다. 자식 헤더의 값이 다르면 거절한다.",
] as const;

function StatusCard({
  eyebrow,
  title,
  rows,
  active,
}: {
  eyebrow: string;
  title: string;
  rows: readonly [string, string][];
  active: boolean;
}) {
  return (
    <section
      className={`min-w-0 border p-3 transition-colors duration-300 ${
        active ? "border-primary bg-primary/5" : "border-border bg-background"
      }`}
    >
      <span className="text-[8px] font-black tracking-[0.12em] text-muted-foreground">
        {eyebrow}
      </span>
      <h4 className="mt-1 break-keep text-sm font-bold">{title}</h4>
      <dl className="mt-3 grid gap-px bg-border p-px text-[10px] leading-4">
        {rows.map(([term, value]) => (
          <div
            key={term}
            className="grid grid-cols-[5.3rem_minmax(0,1fr)] gap-2 bg-background px-2 py-2"
          >
            <dt className="font-bold text-primary">{term}</dt>
            <dd className="break-keep text-muted-foreground">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Step({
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
      className={`min-w-0 border px-3 py-2.5 transition-colors duration-300 ${
        state === "current"
          ? "border-primary bg-primary/5"
          : state === "done"
            ? "border-primary/35 bg-background"
            : "border-border bg-background text-muted-foreground/60"
      }`}
    >
      <div className="flex items-baseline justify-between gap-2">
        <strong className="break-keep text-xs">{title}</strong>
        <span className="font-mono text-[9px] font-black text-primary">
          {String(number + 1).padStart(2, "0")}
        </span>
      </div>
      <p className="mt-1.5 break-keep text-[10px] leading-4 text-muted-foreground">
        {detail}
      </p>
    </div>
  );
}

export default function BlobFeeTraceViz() {
  const scenes = useAnimatedScenes(labels.length, 9000, { loop: false });
  const active = scenes.active;
  const status = (step: number) =>
    active === step ? "current" : active > step ? "done" : "future";

  const mobileScenes: readonly ReactNode[] = [
    <StatusCard
      key="parent"
      eyebrow="PARENT HEADER · BPO2 FIXTURE"
      title="부모 헤더에서 계산에 쓸 값을 읽는다"
      active
      rows={[
        ["초과분", "2개분 = 262,144 blob gas"],
        ["사용량", "18개분 = 2,359,296 blob gas"],
        ["실행 기본료", "1 Gwei"],
      ]}
    />,
    <StatusCard
      key="config"
      eyebrow="CHILD TIMESTAMP → BPO2"
      title="자식 시각에 맞는 설정을 고른다"
      active
      rows={[
        ["목표", "14개"],
        ["한도", "21개"],
        ["분모", "11,684,671"],
      ]}
    />,
    <StatusCard
      key="sum"
      eyebrow="FIRST BRANCH"
      title="합계가 목표보다 작은지 확인한다"
      active
      rows={[
        ["E + U", "2 + 18 = 20"],
        ["목표", "14"],
        ["결과", "20 ≥ 14 · 다음 조건으로"],
      ]}
    />,
    <StatusCard
      key="reserve"
      eyebrow="EIP-7918"
      title="실행 비용과 블롭의 명목 가격을 비교한다"
      active
      rows={[
        ["기준 가격", "8,192 × 1 Gwei"],
        ["명목 가격", "131,072 × 1 wei"],
        ["결과", "기준 가격이 더 큼"],
      ]}
    />,
    <StatusCard
      key="excess"
      eyebrow="CHILD EXCESS"
      title="자식 헤더에 초과분 8개분을 적는다"
      active
      rows={[
        ["증가분", "floor(18 × 7 / 21) = 6"],
        ["이전 초과분", "2"],
        ["다음 초과분", "2 + 6 = 8개분"],
      ]}
    />,
    <StatusCard
      key="fee"
      eyebrow="INTEGER FEE"
      title="초과분으로 자식 기본료를 계산한다"
      active
      rows={[
        ["입력", "8 × 131,072 blob gas"],
        ["기본료", "1 wei / blob gas"],
        ["블롭 하나", "131,072 wei"],
      ]}
    />,
    <StatusCard
      key="verify"
      eyebrow="CONSENSUS CHECK"
      title="다른 노드도 같은 8개분을 얻어야 한다"
      active
      rows={[
        ["예상값", "1,048,576 blob gas"],
        ["헤더", "child.excess_blob_gas"],
        ["불일치", "자식 헤더 거절"],
      ]}
    />,
  ];

  return (
    <VizFrame
      className="scroll-mt-20"
      eyebrow="부모 사용량과 자식 가격"
      title="부모의 블롭 사용량은 자식의 가격에 반영된다"
      description="BPO2에 맞춰 설정을 고른 뒤 EIP-7918의 가격 조건을 확인한다. 다음 초과분과 정수 기본료를 구하고 받은 헤더를 검증한다."
      note="2·18·14·21개분과 1 Gwei는 계산을 설명하려고 정한 예다. 특정 블록의 실제 수요나 가격을 측정하지 않았다."
      canvasClassName="flex flex-col justify-center px-2 py-0 sm:px-5 sm:py-0"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-blob-fee-scene={active}
        tabIndex={0}
        role="group"
        aria-label="부모 블록의 블롭 사용량으로 자식 블록의 초과분과 기본료를 구하는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="sm:hidden">
          <div className="grid grid-cols-7 gap-1" aria-label="블롭 가격 계산의 일곱 단계">
            {labels.map((label, index) => (
              <div key={label} className="min-w-0 text-center">
                <span
                  className={`block h-1 ${
                    index === active
                      ? "bg-primary"
                      : index < active
                        ? "bg-primary/35"
                        : "bg-border"
                  }`}
                />
                <span
                  className={`mt-1 block font-mono text-[8px] font-black ${
                    index === active ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-2 flex h-72 items-center">
            <div className="w-full"><StableSceneStack active={active} scenes={mobileScenes} /></div>
          </div>
        </div>

        <div className="hidden grid-cols-[minmax(0,1fr)_2rem_minmax(0,1.15fr)_2rem_minmax(0,1fr)] items-stretch gap-3 border border-border bg-background p-3 sm:grid">
          <section className="grid gap-2" aria-label="부모 블록 입력">
            <p className="text-[9px] font-black tracking-[0.12em] text-muted-foreground">
              PARENT BLOCK
            </p>
            <Step number={0} title="부모 헤더" detail="E=2 · U=18 · exec=1 Gwei" state={status(0)} />
            <div className="grid gap-px bg-border p-px text-[10px] leading-4">
              <div className="bg-background px-3 py-2">
                <strong className="text-primary">excess_blob_gas</strong>
                <span className="mt-1 block text-muted-foreground">262,144</span>
              </div>
              <div className="bg-background px-3 py-2">
                <strong className="text-primary">blob_gas_used</strong>
                <span className="mt-1 block text-muted-foreground">2,359,296</span>
              </div>
            </div>
          </section>

          <div className="flex items-center justify-center text-xl text-primary" aria-hidden>→</div>

          <section className="grid gap-2" aria-label="자식 블록 가격 계산">
            <p className="text-[9px] font-black tracking-[0.12em] text-muted-foreground">
              CHILD RULES
            </p>
            <Step number={1} title="BPO2 설정" detail="목표 14 · 한도 21 · 분모 11,684,671" state={status(1)} />
            <Step number={2} title="목표와 비교" detail="E+U=20 ≥ 목표 14" state={status(2)} />
            <Step number={3} title="EIP-7918" detail="기준 가격이 명목 가격보다 큼" state={status(3)} />
            <Step number={4} title="초과분 갱신" detail="2 + floor(18×7/21) = 8" state={status(4)} />
            <Step number={5} title="정수 가격" detail="fake_exp(1, 8×131,072, 11,684,671) = 1" state={status(5)} />
          </section>

          <div className="flex items-center justify-center text-xl text-primary" aria-hidden>→</div>

          <section className="grid gap-2" aria-label="자식 헤더 결과">
            <p className="text-[9px] font-black tracking-[0.12em] text-muted-foreground">
              CHILD HEADER
            </p>
            <Step number={6} title="헤더 검증" detail="계산한 초과분과 받은 값 대조" state={status(6)} />
            <div className={`border p-3 transition-colors ${active >= 4 ? "border-primary bg-primary/5" : "border-border"}`}>
              <span className="text-[9px] font-black text-primary">EXCESS</span>
              <strong className="mt-1 block text-lg">1,048,576 blob gas</strong>
              <span className="mt-1 block text-[10px] leading-4 text-muted-foreground">초과분 8개분</span>
            </div>
            <div className={`border p-3 transition-colors ${active >= 5 ? "border-primary bg-primary/5" : "border-border"}`}>
              <span className="text-[9px] font-black text-primary">BASE FEE</span>
              <strong className="mt-1 block text-lg">1 wei / blob gas</strong>
              <span className="mt-1 block text-[10px] leading-4 text-muted-foreground">블롭 하나에 131,072 wei</span>
            </div>
          </section>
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
              ? <p key={step} data-scene-note className="mt-2 min-h-28 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:h-auto sm:min-h-14 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>
              : <p key={step} className="mt-2 min-h-28 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:h-auto sm:min-h-14 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>;
          })}
        />
        <AnimatedSceneControls
          {...scenes}
          labels={labels}
          controlLabels={["부모", "설정", "합계", "조건", "초과분", "기본료", "검산"]}
          playLabel="블롭 가격 계산 재생"
          className="mt-0 sm:!min-h-0 sm:!border-t-0 sm:!pt-2 [&>p]:hidden [&_[data-viz-desktop-controls]]:gap-1 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button]:px-1 [&_[data-viz-desktop-controls]>button]:py-1 [&_[data-viz-desktop-controls]>button:last-child]:w-20"
        />
      </div>
      <StaticSceneList labels={labels} notes={notes} />
    </VizFrame>
  );
}
