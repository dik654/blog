import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const LIFECYCLE_SCENES = [
  "앱의 변경 요청",
  "묶음 만들기",
  "두 값 쓰기",
  "merkleize",
  "이력 검사",
  "apply",
  "sync",
  "현재 값 확인",
] as const;

const LIFECYCLE_SHORT_LABELS = [
  "외부",
  "batch",
  "write",
  "root",
  "검사",
  "apply",
  "sync",
  "proof",
] as const;

const LIFECYCLE_NOTES = [
  "외부 앱이 Alice=10과 Bob=15라는 두 값을 정했다고 하자. QMDB는 송금 규칙을 실행하지 않는다. 앱이 보낸 변경 사항만 받는다.",
  "데이터베이스의 현재 루트에 이어질 임시 묶음 batch-7을 만든다. 다른 갈래에 있는 묶음을 먼저 적용하면 batch-7을 계속 쓸 수 없다. 영구히 읽을 수 있는 복사본과 차이가 있다.",
  "Alice와 Bob의 새 값을 batch-7에 적는다. 지금 조회되는 값도 디스크의 상태도 그대로다.",
  "merkleize가 두 값을 바꿨을 때의 루트 후보 R7을 계산한다. R7이 나와도 아직 데이터베이스에 적용하기 전이고 영구 저장 절차도 남았다.",
  "validate_batch는 batch-7의 출발점과 부모 이력이 현재 데이터베이스의 확정된 이력과 이어지는지 검사한다. 같은 부모에서 갈라진 다른 묶음을 먼저 적용했다면 StaleBatch 오류가 난다.",
  "apply_batch가 연산 로그와 Current에서 조회하는 값에 batch-7을 반영한다. 지금 조회하는 루트는 R7이다. 문서의 규약대로 영구 저장을 끝내려면 commit, start_sync, sync 중 하나를 거쳐야 한다.",
  "sync가 적용한 상태를 디스크에 저장한다. 중단 뒤 다시 시작할 때 따로 복구할 필요가 없다. commit도 적용한 상태를 영구 저장하지만 다시 시작할 때 복구 절차가 필요할 수 있다.",
  "새 검증기가 연산과 활성 비트맵 조각으로 기준 루트를 다시 계산한다. 계산한 결과가 R7과 같고 Alice의 최신 연산에 대응하는 비트가 1이면 현재 값 검증을 통과한다.",
] as const;

const ACTORS = [
  ["APPLICATION", "앱이 두 값을 바꿈"],
  ["BATCH-7", "임시 갈래"],
  ["CURRENT QMDB", "연산·활성 여부·루트"],
  ["DURABLE STORAGE", "저널·메타데이터"],
  ["VERIFIER", "루트 다시 계산"],
] as const;

const ACTIVE: readonly (readonly number[])[] = [
  [0],
  [0, 1],
  [0, 1],
  [1, 2],
  [1, 2],
  [1, 2],
  [2, 3],
  [2, 3, 4],
];

const STATE = [
  ["기준 루트", "R6", "영구 저장", "완료", "proof", "이전 상태"],
  ["batch", "batch-7", "조회 루트", "R6", "디스크", "R6"],
  ["변경", "Alice=10 · Bob=15", "조회 루트", "R6", "디스크", "R6"],
  ["루트 후보", "R7", "조회 루트", "R6", "디스크", "R6"],
  ["부모 이력", "일치", "루트 후보", "R7", "디스크", "R6"],
  ["조회 루트", "R7", "영구 저장", "대기", "디스크", "R6"],
  ["조회 루트", "R7", "영구 저장", "완료", "디스크", "R7"],
  ["기준 루트", "R7", "활성 상태", "Alice 최신=1", "검증", "통과"],
] as const;

function LifecycleMap({ active }: { active: number }) {
  return (
    <div aria-label="앱에서 바꾼 값이 QMDB의 변경 묶음에 담겨 영구 저장된 뒤 검증기를 거치는 경로">
      <div className="grid gap-px bg-border p-px sm:grid-cols-2 xl:grid-cols-3">
        {ACTORS.map(([name, role], index) => (
          <div
            key={name}
            className={`min-w-0 bg-background px-2.5 py-3 transition-colors sm:min-h-24 sm:px-3 ${ACTIVE[active].includes(index) ? "ring-2 ring-inset ring-primary" : "opacity-45"}`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className={`block break-keep font-mono text-[8px] font-black sm:text-[9px] ${ACTIVE[active].includes(index) ? "text-primary" : "text-muted-foreground"}`}>{name}</span>
              <span className="font-mono text-[8px] text-muted-foreground" aria-label={`${index + 1}단계`}>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <strong className="mt-1 block break-keep text-[11px] leading-5 sm:text-xs">{role}</strong>
          </div>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-px bg-border p-px text-center text-[9px] leading-4 sm:text-xs sm:leading-5">
        {[0, 1, 2].map((index) => (
          <div key={STATE[active][index * 2]} className="min-w-0 bg-background px-2 py-2.5 sm:py-3">
            <span className="block break-keep text-muted-foreground">{STATE[active][index * 2]}</span>
            <strong className="mt-1 block break-keep text-primary">{STATE[active][index * 2 + 1]}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StorageLifecycleViz() {
  const scenes = useAnimatedScenes(LIFECYCLE_SCENES.length, 3900, { loop: false });
  const active = scenes.active;
  return (
    <VizFrame
      eyebrow="변경 묶음 추적 · Commonware v2026.9.0"
      title="루트 후보가 R7일 때 디스크에는 어떤 값이 남아 있을까?"
      description="두 값을 담은 batch-7을 만들고 sync를 거쳐 Current로 검증하기까지 따라가 보자."
      note="Alice와 Bob의 값은 저장 과정을 보여 주기 위한 가정이다. QMDB가 송금 규칙을 실행하거나 클라이언트에 자동으로 응답하지는 않는다."
      canvasClassName="p-1.5 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-commonware-storage-scene={active}
        tabIndex={0}
        role="group"
        aria-label="앱이 바꾼 두 값이 QMDB에 영구 저장되고 검증을 거치는 여덟 장면"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage>
          <div className="min-w-0" aria-label="Commonware Storage의 저장과 검증을 보여 주는 여덟 장면">
            <div className="grid min-w-0 grid-cols-4 gap-px bg-border p-px sm:grid-cols-8">
              {LIFECYCLE_SCENES.map((scene, index) => (
                <button
                  type="button"
                  key={scene}
                  aria-pressed={index === active}
                  onClick={() => scenes.setActive(index)}
                  className={`min-h-11 min-w-0 bg-background px-0.5 py-1 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary lg:min-w-0 lg:py-2 ${index === active ? "text-primary" : index < active ? "text-foreground" : "text-muted-foreground"}`}
                >
                  <span className="block font-mono text-[8px] font-black">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="mt-1 block break-keep text-[10px] leading-3 lg:hidden">{LIFECYCLE_SHORT_LABELS[index]}</strong>
                  <strong className="mt-1 hidden break-keep text-[8px] leading-3 lg:block">{scene}</strong>
                </button>
              ))}
            </div>
          </div>
          <div className="mt-2 sm:mt-3"><LifecycleMap active={active} /></div>
          <p data-scene-note className="mt-2 min-h-[8.5rem] border-l-2 border-primary/50 pl-2.5 text-[10px] leading-4 text-muted-foreground sm:mt-3 sm:min-h-[5rem] sm:pl-4 sm:text-sm sm:leading-6">{LIFECYCLE_NOTES[active]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={LIFECYCLE_SCENES} controlLabels={LIFECYCLE_SCENES} playLabel="저장 과정 재생" className="mt-0 sm:mt-4" compact />
      </div>
      <StaticSceneList labels={LIFECYCLE_SCENES} notes={LIFECYCLE_NOTES} />
    </VizFrame>
  );
}

const LEAF_GROUPS = [
  { peak: "peak · position 14", size: 8, leaves: [0, 1, 2, 3, 4, 5, 6, 7] },
  { peak: "peak · position 17", size: 2, leaves: [8, 9] },
  { peak: "peak · position 18", size: 1, leaves: [10] },
] as const;

export function MmrElevenViz() {
  return (
    <VizFrame
      eyebrow="트리 구조 · 잎 11개"
      title="잎 11개를 8·2·1개씩 세 트리로 나눈다"
      description="새 잎을 붙여도 기존 노드 번호는 바뀌지 않는다. 세 꼭대기를 미리 정한 결합 규칙에 따라 합치면 루트를 얻는다."
      note="location은 잎을 붙인 순서다. position은 자식부터 부모 순서로 모든 노드에 붙인 번호다."
      canvasClassName="p-2 sm:p-5"
    >
      <div className="grid gap-2 sm:grid-cols-[8fr_2fr_1fr]" aria-label="MMR의 잎 11개를 각각 8개, 2개, 1개씩 담은 트리 세 개">
        {LEAF_GROUPS.map((group) => (
          <div key={group.peak} className="min-w-0 border border-border bg-background p-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <strong className="break-keep text-[10px] text-primary sm:text-xs">{group.peak}</strong>
              <span className="text-[9px] text-muted-foreground">{group.size} leaves</span>
            </div>
            <div className={`mt-2 grid gap-px bg-border p-px ${group.size === 8 ? "grid-cols-8" : group.size === 2 ? "grid-cols-2" : "grid-cols-1"}`}>
              {group.leaves.map((leaf) => (
                <div key={leaf} className="min-w-0 bg-background px-0.5 py-2 text-center font-mono text-[8px] sm:text-[10px]">L{leaf}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-[1fr_auto_1fr_auto_1fr] gap-px bg-border p-px text-center text-[10px] sm:text-xs">
        <p className="bg-background px-2 py-3"><span className="block text-muted-foreground">11₁₀</span><strong>1011₂</strong></p>
        <span className="flex items-center bg-background px-1 text-primary" aria-hidden>→</span>
        <p className="bg-background px-2 py-3"><span className="block text-muted-foreground">값이 1인 비트</span><strong>3개</strong></p>
        <span className="flex items-center bg-background px-1 text-primary" aria-hidden>→</span>
        <p className="bg-background px-2 py-3"><span className="block text-muted-foreground">전체 노드</span><strong>22−3=19</strong></p>
      </div>
    </VizFrame>
  );
}

export function ProofBoundaryViz() {
  const operations = [
    ["op 0", "Alice=10", "0 · 값이 바뀌어 비활성"],
    ["op 1", "Bob=15", "1 · 현재 값"],
    ["op 2", "Alice=8", "1 · 현재 값"],
  ] as const;
  return (
    <VizFrame
      eyebrow="같은 연산 기록에 대한 두 질문"
      title="Any는 이력을 보고 Current는 활성 비트까지 확인한다"
      description="앞선 저장 뒤 Alice의 값을 8로 바꾼 경우다. Any에서는 처음 기록한 Alice=10을 확인할 수 있다. op 2가 생긴 뒤 op 0으로는 현재 값 검증을 통과하지 못한다."
      note="Current는 연산 트리의 루트와 비트맵을 접붙인 트리의 루트를 합쳐 기준 루트를 구한다. 마지막 조각의 상태에 따라 해시를 하나 더 포함한다."
      canvasClassName="p-2 sm:p-5"
    >
      <div className="grid gap-px bg-border p-px" aria-label="연산 세 건과 각 연산의 활성 비트">
        {operations.map(([id, value, bit]) => (
          <div key={id} className="grid grid-cols-[0.52fr_0.9fr_1.58fr] gap-px bg-border text-[10px] leading-5 sm:text-sm">
            <strong className="min-w-0 bg-background px-2 py-2 font-mono text-primary sm:px-3">{id}</strong>
            <span className="min-w-0 bg-background px-2 py-2 font-bold sm:px-3">{value}</span>
            <span className="min-w-0 break-keep bg-background px-2 py-2 text-muted-foreground sm:px-3">{bit}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 grid gap-px bg-border p-px sm:grid-cols-2">
        <div className="min-w-0 bg-background p-3">
          <span className="font-mono text-[9px] font-black text-muted-foreground">ANY · op 0</span>
          <strong className="mt-1 block break-keep text-xs sm:text-sm">Alice=10이 이력에 있었음 · 통과</strong>
          <p className="mt-1 break-keep text-[10px] leading-5 text-muted-foreground sm:text-xs">이후에 값을 바꿨는지는 알 수 없다.</p>
        </div>
        <div className="min-w-0 bg-background p-3 ring-2 ring-inset ring-primary">
          <span className="font-mono text-[9px] font-black text-primary">CURRENT · op 0</span>
          <strong className="mt-1 block break-keep text-xs sm:text-sm">활성 비트=0 · 현재 값 검증 실패</strong>
          <p className="mt-1 break-keep text-[10px] leading-5 text-muted-foreground sm:text-xs">op 2의 Alice=8은 활성 비트가 1이므로 같은 기준 루트에서 검증을 통과한다.</p>
        </div>
      </div>
    </VizFrame>
  );
}

export function BranchDurabilityViz() {
  return (
    <VizFrame
      eyebrow="두 묶음 중 하나만 적용한 예"
      title="A를 먼저 적용하면 B는 현재 이력에서 벗어난다"
      description="묶음의 유효성과 영구 저장 여부는 따로 확인한다. 이력이 맞아 적용에 성공했어도 sync를 마쳤다고 단정할 수는 없다."
      note="상태를 바꾸는 메서드에서 오류가 나거나 작업이 끝나기 전에 future를 버리면 데이터베이스 핸들을 잃을 수 있다. validate_batch를 호출하면 핸들을 넘기기 전에 유효성을 확인할 수 있다."
      canvasClassName="p-2 sm:p-5"
    >
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-stretch" aria-label="같은 상태에서 갈라진 두 묶음 A와 B 중 A를 적용한 뒤 B를 쓸 수 없게 되는 과정">
        <div className="border border-primary bg-primary/[0.04] p-3">
          <span className="font-mono text-[9px] font-black text-primary">BASE R6 → BATCH A</span>
          <strong className="mt-2 block break-keep text-sm">validate · apply 성공</strong>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">데이터베이스는 R7-A까지 반영한 이력을 따른다.</p>
        </div>
        <div className="hidden items-center text-primary sm:flex" aria-hidden>→</div>
        <div className="border border-border bg-background p-3">
          <span className="font-mono text-[9px] font-black text-muted-foreground">BASE R6 → BATCH B</span>
          <strong className="mt-2 block break-keep text-sm">validate · StaleBatch</strong>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">B는 R7-A를 잇지 않는다. B를 읽거나 그 아래에 새 묶음을 만들거나 B를 적용할 수 없다.</p>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-[1fr_auto_1fr_auto_1fr] gap-px bg-border p-px text-center text-[9px] leading-4 sm:text-xs sm:leading-5">
        <p className="bg-background px-2 py-3"><strong className="block text-primary">apply</strong>조회하는 루트 변경</p>
        <span className="flex items-center bg-background px-1 text-primary" aria-hidden>→</span>
        <p className="bg-background px-2 py-3"><strong className="block text-primary">commit</strong>영구 저장 · 시작 시 복구가 필요할 수 있음</p>
        <span className="flex items-center bg-background px-1 text-primary">또는</span>
        <p className="bg-background px-2 py-3"><strong className="block text-primary">sync</strong>영구 저장 · 시작 시 복구 불필요</p>
      </div>
    </VizFrame>
  );
}
