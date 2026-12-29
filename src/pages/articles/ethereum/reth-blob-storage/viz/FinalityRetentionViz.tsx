import type { ReactNode } from "react";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #retention — canonical block마다 Blob tx hash를 tracker에 적고,
 * finality 전 reorg에 대비해 sidecar를 남기며, finalized 높이 이하 hash만 삭제 queue → cleanup으로 보낸다.
 * 블록 N−1·N·N+1과 H₁·H₂는 H₀ 주변을 보이기 위한 설명용 가정이다.
 */
const BLOCKS = [
  { block: "N−1", hash: "H₁" },
  { block: "N", hash: "H₀" },
  { block: "N+1", hash: "H₂" },
] as const;

type Phase = "record" | "reorg" | "finalized" | "queued" | "cleaned";

const SCENES: readonly { label: string; summary: string; note: string; phase: Phase }[] = [
  {
    label: "기준 블록이 생길 때마다 기록",
    summary: "블록 번호 → 블롭 거래 해시",
    phase: "record",
    note: "기준 블록에 든 블롭 거래의 해시를 BlobStoreCanonTracker에 적는다. 그림의 세 블록은 모두 확정 전이라 사이드카 파일이 세 개 다 남아 있다.",
  },
  {
    label: "확정 전에 체인이 바뀐다면",
    summary: "T₀와 S₀를 연결해 대기열에 다시 등록",
    phase: "reorg",
    note: "블록 N이 기준 체인에서 빠졌다고 하자. 빠진 T₀를 다시 등록하려면 H₀로 S₀를 찾을 수 있어야 한다. 이 때문에 확정 전에 사이드카를 남겨 둔다.",
  },
  {
    label: "체인이 바뀌지 않고 N까지 확정",
    summary: "높이가 N 이하인 거래만 정리 대상",
    phase: "finalized",
    note: "이번에는 블록 N이 확정됐다고 하자. 추적기는 N 이하의 블록에 속한 거래 해시 H₁과 H₀만 내보낸다. N+1은 아직 확정 전이어서 H₂는 추적기에 남는다.",
  },
  {
    label: "디스크에서는 삭제 예약",
    summary: "delete_all → txs_to_delete",
    phase: "queued",
    note: "디스크 방식의 delete_all은 H₁과 H₀를 txs_to_delete에 넣는다. 이때도 blob_dir에는 파일이 남아 있다. 메모리 방식은 삭제 요청을 받으면 즉시 지운다.",
  },
  {
    label: "별도 작업에서 정리",
    summary: "H₁과 H₀ 파일 삭제 · H₂ 파일 유지",
    phase: "cleaned",
    note: "별도 작업에서 cleanup을 호출해 목록에 든 H₁과 H₀ 파일을 지운다. 이미 없는 파일(NotFound)도 성공으로 센다. 확정 전인 H₂의 사이드카는 남는다.",
  },
];

const ORDER: readonly Phase[] = ["record", "reorg", "finalized", "queued", "cleaned"];

function Slot({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-w-0 rounded-lg border border-border bg-background p-2">
      <p className="text-[10px] font-black tracking-[0.08em] text-muted-foreground">{title}</p>
      <div className="mt-2 flex min-h-[1.75rem] flex-wrap gap-1">{children}</div>
    </div>
  );
}

function Chip({ text, tone }: { text: string; tone: "on" | "off" | "warn" | "gone" }) {
  const cls =
    tone === "on"
      ? "border-primary text-foreground"
      : tone === "warn"
        ? "border-amber-600 text-amber-700 dark:text-amber-400"
        : tone === "gone"
          ? "border-dashed border-border text-muted-foreground/60 line-through"
          : "border-border text-muted-foreground";
  return <span className={`rounded border px-1.5 py-0.5 font-mono text-[11px] ${cls}`}>{text}</span>;
}

export default function FinalityRetentionViz() {
  return (
    <SceneShell
      eyebrow="최종 확정 전의 보관"
      title="블록이 확정된 거래의 파일만 정리 대상이 된다"
      description="맨 위 한 칸이 기준 체인의 블록 하나다. 아래는 추적기와 삭제 대기 목록, 파일 상태다. 확정한 높이 이하는 체인이 바뀌어도 되돌리지 않는다고 보고 정리한다. 블록 N−1과 N+1, H₁과 H₂는 예시다."
      note="디스크 방식에서 체인이 바뀌면 거래를 다시 넣기 위해 자료를 둔다. 이 기간을 합의 계층의 자료 제공 기간이나 장기 보존 기간으로 볼 수는 없다."
      ariaLabel="기준 블록을 추적하고 체인 변경 때 다시 등록하거나 확정한 높이까지 삭제하는 과정"
      scenes={SCENES}
      render={(active) => {
        const phase = SCENES[active].phase;
        const step = ORDER.indexOf(phase);
        const finalizedUpTo = step >= 2 ? 1 : -1;
        const reorg = phase === "reorg";
        return (
          <div className="min-w-0 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {BLOCKS.map((item, index) => {
                const isFinal = index <= finalizedUpTo;
                const dropped = reorg && index === 1;
                return (
                  <div
                    key={item.block}
                    className={`min-w-0 rounded-lg border px-2 py-2 text-center ${
                      dropped
                        ? "border-dashed border-amber-600"
                        : isFinal
                          ? "border-emerald-600 bg-emerald-600/5"
                          : "border-border"
                    }`}
                  >
                    <span className="block font-mono text-xs font-bold">Block {item.block}</span>
                    <span className="block font-mono text-[11px] text-muted-foreground">{item.hash}</span>
                    <span
                      className={`mt-1 block text-[10px] font-bold ${
                        dropped ? "text-amber-700 dark:text-amber-400" : isFinal ? "text-emerald-700 dark:text-emerald-400" : "text-muted-foreground"
                      }`}
                    >
                      {dropped ? "기준에서 빠짐" : isFinal ? "확정" : "확정 전"}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="min-h-[2.5rem] rounded-lg border border-dashed border-border px-2 py-2 text-xs leading-5">
              {reorg ? (
                <span>
                  <strong className="text-amber-700 dark:text-amber-400">다시 등록 ·</strong>
                  T₀를 대기열에 넣기 위해 H₀로 S₀를 다시 찾는다.
                </span>
              ) : step >= 2 ? (
                <span>
                  <strong className="text-emerald-700 dark:text-emerald-400">확정 높이 = N · </strong>
                  정리 대상 H₁, H₀
                </span>
              ) : (
                <span className="text-muted-foreground">확정 높이가 아직 N−1보다 낮다고 가정</span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2">
              <Slot title="블록 추적">
                {BLOCKS.map((item, index) =>
                  index <= finalizedUpTo ? null : (
                    <Chip key={item.hash} text={`${item.block}·${item.hash}`} tone="off" />
                  ),
                )}
              </Slot>
              <Slot title="txs_to_delete">
                {step === 3 ? (
                  <>
                    <Chip text="H₁" tone="warn" />
                    <Chip text="H₀" tone="warn" />
                  </>
                ) : (
                  <span className="text-[11px] text-muted-foreground">비어 있음</span>
                )}
              </Slot>
              <Slot title="blob_dir 파일">
                {BLOCKS.map((item, index) => (
                  <Chip key={item.hash} text={item.hash} tone={step === 4 && index <= 1 ? "gone" : "on"} />
                ))}
              </Slot>
            </div>
          </div>
        );
      }}
    />
  );
}
