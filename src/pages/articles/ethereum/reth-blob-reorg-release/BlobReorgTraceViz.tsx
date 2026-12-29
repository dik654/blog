import { StableSceneStack } from "@/components/viz/StableSceneStack";
import type { ReactNode } from "react";
import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const labels = [
  "보관",
  "이전 블록",
  "체인 변경",
  "차집합",
  "재결합",
  "재등록",
  "최종 확정",
] as const;

const notes = [
  "검증을 통과한 T₀는 대기열에, 사이드카 S₀는 BlobStore에 있다. 거래 해시 H₀로 S₀를 찾을 수 있다.",
  "기준 블록 100에 T₀가 들어가면 대기열에서 T₀가 빠진다. 블록이 확정될 때까지 S₀를 남기고 추적기에 100 → [H₀]를 적는다.",
  "체인 변경 알림에는 블록 100과 100′이 함께 담겨 있다. 블록 100은 기준 체인에서 빠지고 100′이 그 자리를 차지한다.",
  "이전 갈래에서 새 갈래에 없는 거래만 고른다. 예시에서 새 갈래에는 H₀가 없으므로 T₀가 다시 검사할 후보가 된다.",
  "블록 본문만으로는 전파할 블롭 거래의 길이를 구할 수 없다. get_blob(H₀)으로 S₀를 찾으면 T₀에 붙인다. 찾지 못하면 후보에서 뺀다.",
  "새 상태와 새 갈래에 포함된 거래를 대기열에 반영한다. 이어서 T₀를 외부 거래로 넣어 본 뒤 높이 100의 기록을 100′의 내용으로 바꾼다.",
  "T₀가 블록 101에 다시 들어가고 101이 확정되면 추적기가 정리할 해시 H₀를 내보낸다. 대기열 관리 코드가 S₀ 삭제를 요청하고 별도 작업이 파일을 지운다.",
] as const;

function StateCell({
  eyebrow,
  title,
  detail,
  active,
}: {
  eyebrow: string;
  title: string;
  detail: string;
  active: boolean;
}) {
  return (
    <div
      className={`min-w-0 border px-3 py-3 transition-colors duration-300 ${
        active
          ? "border-primary bg-primary/5"
          : "border-border bg-background text-muted-foreground/65"
      }`}
    >
      <span className="font-mono text-[8px] font-black tracking-[0.12em] text-primary">
        {eyebrow}
      </span>
      <strong className="mt-1 block break-keep text-xs">{title}</strong>
      <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground">
        {detail}
      </span>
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
      <span className="font-mono text-[8px] font-black tracking-[0.12em] text-primary">
        {eyebrow}
      </span>
      <h4 className="mt-1 break-keep text-sm font-bold">{title}</h4>
      <dl className="mt-3 grid gap-px bg-border p-px text-[10px] leading-4">
        {rows.map(([term, description]) => (
          <div
            key={term}
            className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-2 bg-background px-2 py-2"
          >
            <dt className="font-bold text-primary">{term}</dt>
            <dd className="break-keep text-muted-foreground">{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function BlobReorgTraceViz() {
  const scenes = useAnimatedScenes(labels.length, 9500, { loop: false });
  const active = scenes.active;

  const mobileScenes: readonly ReactNode[] = [
    <MobileCard
      key="stored"
      eyebrow="BEFORE INCLUSION"
      title="거래 해시 H₀가 T₀와 S₀를 연결한다"
      rows={[
        ["대기열", "실행과 순서 결정에 쓸 T₀"],
        ["BlobStore", "H₀ → sidecar S₀"],
        ["상태", "검증을 마친 후보"],
      ]}
    />,
    <MobileCard
      key="old"
      eyebrow="OLD CANONICAL #100"
      title="블록에는 T₀만 들어가고 S₀는 남는다"
      rows={[
        ["Block 100", "T₀ 포함"],
        ["추적기", "100 → [H₀]"],
        ["BlobStore", "S₀ 보관 · 확정 전"],
      ]}
    />,
    <MobileCard
      key="reorg"
      eyebrow="CANON STATE NOTIFICATION"
      title="100이 빠지고 100′이 기준 블록이 된다"
      rows={[
        ["Old", "100 · T₀ 포함"],
        ["New", "100′ · T₀ 없음"],
        ["사건", "Reorg { old, new }"],
      ]}
    />,
    <MobileCard
      key="difference"
      eyebrow="OLD − NEW"
      title="H₀가 다시 검사할 후보로 남는다"
      rows={[
        ["Old hashes", "{H₀}"],
        ["New hashes", "{}"],
        ["차집합", "{H₀}"],
      ]}
    />,
    <MobileCard
      key="join"
      eyebrow="POOL.GET_BLOB(H₀)"
      title="거래 T₀와 사이드카 S₀를 다시 묶는다"
      rows={[
        ["Hit", "try_from_eip4844(T₀, S₀)"],
        ["Miss", "후보에서 제외"],
        ["하지 않는 일", "해시만으로 블롭 원문 복원"],
      ]}
    />,
    <MobileCard
      key="reinsert"
      eyebrow="UPDATE THEN REINSERT"
      title="새 상태를 반영한 뒤 T₀를 넣는다"
      rows={[
        ["1", "on_canonical_state_change"],
        ["2", "add_external_transactions"],
        ["추적기", "100 → []로 교체"],
      ]}
    />,
    <MobileCard
      key="finality"
      eyebrow="REINCLUDED #101 → FINALIZED"
      title="101이 확정되면 S₀를 정리한다"
      rows={[
        ["추적기", "101 → [H₀]"],
        ["Finalized", "정리 대상 H₀"],
        ["Store", "delete_blobs → cleanup"],
      ]}
    />,
  ];

  return (
    <VizFrame
      className="scroll-mt-20"
      eyebrow="이전 거래와 노드에 남은 사이드카"
      title="T₀를 다시 넣으려면 S₀를 찾아야 한다"
      description="블록 100에서 빠진 T₀를 고른 뒤 사이드카를 조회해 대기열에 다시 넣어 본다. 나중에 새 블록이 확정되면 자료를 정리한다."
      note="T₀와 H₀, S₀, 블록 100과 100′, 101은 설명을 위한 예시다. 실제 메인넷에서 체인 변경을 관측한 기록과는 다르다."
      canvasClassName="flex flex-col justify-center px-2 py-0 sm:px-5 sm:py-0"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-blob-reorg-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Reth가 기준 체인 변경 뒤 블롭 거래와 보관한 사이드카를 다시 연결하는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="sm:hidden">
          <div className="grid grid-cols-7 gap-1" aria-label="블롭 거래를 다시 등록하고 정리하는 일곱 단계">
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

        <div className="hidden border border-border bg-background p-3 sm:block">
          <div className="grid grid-cols-7 gap-1" aria-label="기준 체인 변경 과정">
            {labels.map((label, index) => (
              <div
                key={label}
                className={`min-w-0 border-t-2 px-1 py-2 text-center text-[9px] font-bold transition-colors ${
                  index === active
                    ? "border-primary text-foreground"
                    : index < active
                      ? "border-primary/35 text-muted-foreground"
                      : "border-border text-muted-foreground/55"
                }`}
              >
                {String(index + 1).padStart(2, "0")} · {label}
              </div>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <section className="grid gap-2" aria-label="기준 체인 상태">
              <p className="font-mono text-[9px] font-black tracking-[0.12em] text-muted-foreground">
                CHAIN
              </p>
              <StateCell
                eyebrow="OLD #100"
                title={active < 2 ? "기준 블록 · T₀ 포함" : "기준에서 빠짐 · T₀ 확인"}
                detail="블록에 T₀는 있지만 사이드카의 바이트는 없다."
                active={active === 1 || active === 2 || active === 3}
              />
              <StateCell
                eyebrow="NEW #100′"
                title={active < 2 ? "아직 선택 전" : "기준 블록 · T₀ 없음"}
                detail="새 갈래에서 H₀가 보이지 않으므로 차집합에 남는다."
                active={active === 2 || active === 3 || active === 5}
              />
              <StateCell
                eyebrow="LATER #101"
                title={active < 6 ? "다음 포함을 기다림" : "T₀ 포함 뒤 최종 확정"}
                detail="추적기가 높이 101의 H₀를 넘기면 자료를 정리한다."
                active={active === 6}
              />
            </section>

            <section className="grid gap-2" aria-label="대기열과 BlobStore 상태">
              <p className="font-mono text-[9px] font-black tracking-[0.12em] text-muted-foreground">
                LOCAL POOL STATE
              </p>
              <StateCell
                eyebrow="TRANSACTION POOL"
                title={
                  active === 0
                    ? "T₀ 대기"
                    : active < 5
                      ? "T₀는 블록 100에 포함"
                      : active < 6
                        ? "T₀와 S₀ 재등록"
                        : "T₀는 블록 101에 포함"
                }
                detail="새 기준 상태를 먼저 적용한 뒤 후보를 다시 넣는다."
                active={active === 0 || active === 5}
              />
              <StateCell
                eyebrow="BLOBSTORE H₀"
                title={active < 6 ? "S₀ 보관" : "S₀ 삭제 대상"}
                detail={
                  active === 4
                    ? "자료가 있으면 결합, 없으면 재등록 중단"
                    : "블록이 확정되기 전에 거래를 다시 넣을 수 있도록 사이드카를 보관한다."
                }
                active={active === 0 || active === 1 || active === 4 || active === 6}
              />
              <StateCell
                eyebrow="CANON TRACKER"
                title={
                  active < 1
                    ? "기록 없음"
                    : active < 5
                      ? "100 → [H₀]"
                      : active < 6
                        ? "100 → []로 교체"
                        : "101 → [H₀] → Finalized"
                }
                detail="체인이 바뀌면 같은 높이의 기록을 새 블록에 든 블롭 거래 해시 목록으로 바꾼다."
                active={active === 1 || active === 5 || active === 6}
              />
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
              ? <p key={step} data-scene-note className="mt-2 min-h-28 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:h-auto sm:min-h-14 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>
              : <p key={step} className="mt-2 min-h-28 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:h-auto sm:min-h-14 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>;
          })}
        />
        <AnimatedSceneControls
          {...scenes}
          labels={labels}
          controlLabels={["보관", "Old", "체인 변경", "차집합", "결합", "재등록", "Final"]}
          playLabel="블롭 거래의 재등록과 정리 재생"
          className="mt-0 sm:!min-h-0 sm:!border-t-0 sm:!pt-2 [&>p]:hidden [&_[data-viz-desktop-controls]]:gap-1 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button]:px-1 [&_[data-viz-desktop-controls]>button]:py-1 [&_[data-viz-desktop-controls]>button:last-child]:w-20"
        />
      </div>
      <StaticSceneList labels={labels} notes={notes} />
    </VizFrame>
  );
}
