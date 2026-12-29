import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #update-order 마지막 문단 — Tracker가 높이 100의 [H₀]를 100′의 빈 목록으로
 * 교체하지 않으면 100′ finality 때 Pool에서 다시 대기 중인 T₀의 S₀를 잘못 지울 수 있다.
 * 왼쪽 = Reth v2.8.1(교체함), 오른쪽 = 교체하지 않았다고 가정한 비교용 경로.
 * 마지막 장면은 #finality의 block 101 재포함 fixture를 이어 그린다.
 */

type Tone = "ok" | "warn" | "plain" | "muted";

interface Lane {
  tracker: string;
  store: string;
  storeTone: Tone;
  event: string;
}

interface Scene {
  label: string;
  summary: string;
  pool: string;
  reth: Lane;
  naive: Lane;
  note: string;
}

const SCENES: readonly Scene[] = [
  {
    label: "블록 100에 포함",
    summary: "두 경로가 같음",
    pool: "T₀는 블록 100에 포함",
    reth: { tracker: "100 → [H₀]", store: "S₀ 보관", storeTone: "plain", event: "확정 전이라 보관" },
    naive: { tracker: "100 → [H₀]", store: "S₀ 보관", storeTone: "plain", event: "확정 전이라 보관" },
    note: "기존 블록 100에 T₀가 들어갔다. 추적기는 높이 100에 H₀를 적고 BlobStore는 확정될 때까지 S₀를 남긴다. 여기까지는 두 경우가 같다.",
  },
  {
    label: "체인 변경과 재등록",
    summary: "높이 100의 기록이 갈림",
    pool: "T₀에 S₀를 붙여 다시 등록하고 대기",
    reth: { tracker: "100 → [] (100′ 내용)", store: "S₀ 보관", storeTone: "plain", event: "새 갈래의 기록으로 교체" },
    naive: { tracker: "100 → [H₀] (기존 기록)", store: "S₀ 보관", storeTone: "plain", event: "블록 100의 기록 유지" },
    note: "100′이 기준 블록이 됐다. T₀는 다시 대기열 후보가 된다. Reth는 높이 100의 기록을 100′의 목록으로 바꾼다. 여기서는 빈 목록이다. 오른쪽은 기록을 바꾸지 않은 경우를 가정했다.",
  },
  {
    label: "블록 100′ 확정",
    summary: "오른쪽에서만 H₀를 내보냄",
    pool: "T₀는 대기열에 남음",
    reth: { tracker: "높이 100의 목록이 비어 있음", store: "S₀ 유지", storeTone: "ok", event: "on_finalized_block(100) → H₀ 없음" },
    naive: { tracker: "높이 100에서 H₀를 꺼냄", store: "S₀가 지워질 수 있음", storeTone: "warn", event: "on_finalized_block(100) → Finalized [H₀]" },
    note: "100′이 확정되면 추적기는 높이 100의 거래 해시를 정리 대상으로 내보낸다. 왼쪽은 빈 목록이고 오른쪽은 H₀가 있다. 오른쪽에서는 대기열의 T₀에 필요한 S₀를 지울 수 있다.",
  },
  {
    label: "블록 101에 다시 포함",
    summary: "왼쪽에서는 이제 S₀ 정리",
    pool: "T₀는 블록 101에 포함",
    reth: { tracker: "101 → [H₀] → 확정 뒤 정리", store: "delete_blobs → cleanup_blobs", storeTone: "plain", event: "on_finalized_block(101) → Finalized [H₀]" },
    naive: { tracker: "101 → [H₀]", store: "100′ 확정 때 S₀가 이미 지워졌을 수 있음", storeTone: "muted", event: "이후 동작은 이 글의 범위 밖" },
    note: "T₀를 포함한 101이 확정되면 왼쪽에서는 H₀를 내보내 delete_blobs와 별도 작업의 cleanup_blobs로 S₀를 정리한다. 블록에 다시 들어가지 못한 거래가 오래 대기하면 노드의 보관 기한과 조건에 따라 거래와 사이드카를 뺄 수 있다.",
  },
];

const LABELS = SCENES.map((scene) => scene.label);
const NOTES = SCENES.map((scene) => scene.note);

const TONE_CLASS: Record<Tone, string> = {
  ok: "border-emerald-600 text-emerald-800 dark:text-emerald-300",
  warn: "border-dashed border-rose-600 text-rose-700 dark:text-rose-400",
  plain: "border-border text-foreground",
  muted: "border-dashed border-border text-muted-foreground",
};

function LaneColumn({ heading, sub, lane }: { heading: string; sub: string; lane: Lane }) {
  return (
    <section className="min-w-0 rounded-lg border border-border p-2 sm:p-3" aria-label={heading}>
      <strong className="block break-keep text-xs">{heading}</strong>
      <span className="block break-keep text-[10px] leading-4 text-muted-foreground">{sub}</span>
      <dl className="mt-3 grid gap-2 text-xs">
        <div>
          <dt className="font-mono text-[9px] font-black tracking-[0.1em] text-primary">TRACKER</dt>
          <dd className="mt-1 break-keep font-mono text-[11px] leading-5">{lane.tracker}</dd>
        </div>
        <div>
          <dt className="font-mono text-[9px] font-black tracking-[0.1em] text-primary">BLOBSTORE H₀</dt>
          <dd className={`mt-1 break-keep rounded-md border px-2 py-1 text-[11px] leading-5 ${TONE_CLASS[lane.storeTone]}`}>{lane.store}</dd>
        </div>
        <div>
          <dt className="font-mono text-[9px] font-black tracking-[0.1em] text-primary">EVENT</dt>
          <dd className="mt-1 break-keep text-[11px] leading-5 text-muted-foreground">{lane.event}</dd>
        </div>
      </dl>
    </section>
  );
}

export default function TrackerReplaceViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6000);

  return (
    <VizFrame
      eyebrow="추적 기록의 교체"
      title="높이 100의 기록을 바꾸지 않으면 S₀가 먼저 지워질 수 있다"
      description="추적기는 블록 높이마다 블롭 거래의 해시를 적어 둔다. 해당 높이가 확정되면 이 해시를 정리 대상으로 넘긴다. 왼쪽은 Reth v2.8.1의 동작이고 오른쪽은 기록을 그대로 둔 경우다."
      note="거래 T₀와 H₀, S₀, 블록 100과 100′, 101은 본문과 같은 예시다. 오른쪽은 기록을 바꾸는 이유를 설명하려고 가정한 상황이다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="체인이 바뀌었을 때 같은 높이의 기록을 교체하는 경우와 교체하지 않는다고 가정한 경우의 비교"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={SCENES.map((item) => (
            <div key={item.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="text-base font-bold">{item.label}</h4>
              <span className="font-mono text-sm font-bold text-primary">{item.summary}</span>
            </div>
          ))}
        />

        <div className="mt-4 min-w-0">
          <StableSceneStack
            active={scenes.active}
            scenes={SCENES.map((item) => (
              <div key={item.label} className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs">
                <span className="font-bold text-primary">대기열의 T₀</span>
                <span className="break-keep">{item.pool}</span>
              </div>
            ))}
          />
          <StableSceneStack
            active={scenes.active}
            className="mt-3"
            scenes={SCENES.map((item) => (
              <div key={item.label} className="grid grid-cols-2 gap-2 sm:gap-3">
                <LaneColumn heading="Reth v2.8.1 · 교체함" sub="새 갈래에 맞춰 같은 높이의 기록을 교체" lane={item.reth} />
                <LaneColumn heading="교체하지 않음 (가정)" sub="이전 블록 100의 기록을 유지한다고 가정" lane={item.naive} />
              </div>
            ))}
          />
        </div>

        <StableSceneStack
          active={scenes.active}
          className="mt-4"
          scenes={SCENES.map((item) => (
            <p key={item.label} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
              {item.note}
            </p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={LABELS} />
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
