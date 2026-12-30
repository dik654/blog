import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["전체", "로컬", "빌드", "중개", "검증", "선택", "서명", "경계"] as const;

const NOTES = [
  "한 슬롯에서 Reth는 로컬 후보를 준비하고 외부 빌더는 각자 후보를 제시한다. 합의 클라이언트와 제안자가 둘 중 한 경로를 고른다. 경로마다 상태를 관리하는 주체와 문제가 생길 수 있는 단계가 다르다.",
  "합의 클라이언트가 Engine API로 블록 조립을 요청하면 Reth가 부모 블록 P 위에 로컬 후보 L을 만든다. 외부에서 제안이 오지 않거나 마감에 늦으면 서명 전에 L을 쓸 수 있다.",
  "외부 빌더는 공개 거래와 따로 전달받은 거래를 실행해 본문과 서명한 제안서를 만든다. rbuilder가 Reth의 코드 패키지를 써도 두 프로그램은 별도 프로세스에서 각자 상태를 관리한다.",
  "릴레이는 빌더가 제출한 제안서를 보관하다가 제안자 쪽에서 getHeader를 요청하면 제안서를 보낸다. 응답을 받아도 부모 블록, 서명, 포크별 형식을 확인해야 한다. 본문이 제때 올지도 아직 모른다.",
  "값이 5인 A와 7인 C의 부모는 요청한 P다. 값이 9인 B는 부모가 Q라서 제외한다. 요청 조건을 모두 충족한 제안끼리 값을 비교한다.",
  "이 예에서 마감 전에 도착해 검사를 통과한 외부 제안 중 값이 가장 큰 C(7)를 고른다. 로컬 후보 L도 준비해 두지만 한 슬롯에서 최종 제안할 블록은 하나다.",
  "제안자는 외부 후보의 헤더를 넣은 블라인드 비콘 블록에 서명해 릴레이에 보낸다. 릴레이가 돌려준 본문이 그 헤더와 일치해야 블록을 제안할 수 있다.",
  "서명 전에 외부 제안이 없거나 검사를 통과하지 못하거나 늦으면 로컬 후보를 쓸 수 있다. 특정 헤더에 서명한 뒤 본문이 오지 않더라도 로컬 본문으로 바꿀 수는 없다.",
] as const;

type NodeId = "reth" | "builder" | "relay" | "boost" | "cl" | "proposer";

const NODES: ReadonlyArray<{ id: NodeId; owner: string; title: string; detail: string }> = [
  { id: "reth", owner: "실행 클라이언트", title: "Reth 로컬 빌더", detail: "Engine API · 로컬 L" },
  { id: "builder", owner: "별도 서비스", title: "외부 빌더", detail: "본문과 서명한 제안" },
  { id: "relay", owner: "중계자", title: "릴레이", detail: "헤더와 본문 전달" },
  { id: "boost", owner: "제안자 쪽", title: "mev-boost", detail: "중계자 조회와 후보 선택" },
  { id: "cl", owner: "합의 클라이언트", title: "비콘 노드", detail: "두 경로 조정" },
  { id: "proposer", owner: "검증자", title: "제안자", detail: "서명과 블록 제안" },
];

const ACTIVE: ReadonlyArray<readonly NodeId[]> = [
  ["reth", "builder", "relay", "boost", "cl", "proposer"],
  ["reth", "cl"],
  ["builder"],
  ["builder", "relay", "boost"],
  ["relay", "boost"],
  ["reth", "boost", "cl"],
  ["relay", "boost", "cl", "proposer"],
  ["reth", "relay", "boost", "cl", "proposer"],
];

const CANDIDATES = [
  { id: "local", label: "Local L", value: "4", parent: "P" },
  { id: "bid5", label: "Bid A", value: "5", parent: "P" },
  { id: "bid9", label: "Bid B", value: "9", parent: "Q" },
  { id: "bid7", label: "Bid C", value: "7", parent: "P" },
] as const;

const CANDIDATE_STATES: ReadonlyArray<ReadonlyArray<string>> = [
  ["준비 경로", "도착 예정", "도착 예정", "도착 예정"],
  ["준비 완료", "대기", "대기", "대기"],
  ["준비 완료", "빌더 조립", "빌더 조립", "빌더 조립"],
  ["준비 완료", "중계자 수신", "중계자 수신", "중계자 수신"],
  ["유효", "유효", "부모 불일치", "유효"],
  ["대기", "후보", "제외", "선택"],
  ["대기 종료", "미선택", "제외", "본문 전달"],
  ["서명 전 대안", "제안 없음과 구분", "검사 탈락과 구분", "서명 뒤 미전달 가능"],
];

const RECEIPTS = [
  "로컬과 외부에서 후보를 동시에 준비한다. 제안할 블록은 하나다.",
  "Reth는 부모 P 위에 로컬 후보 L을 만든다. 예시 값은 4다.",
  "외부 빌더들이 A(5), B(9), C(7)를 제시한다.",
  "릴레이는 제안서를 보관하고 mev-boost의 요청에 응답한다.",
  "B는 값이 9여도 부모가 P가 아닌 Q라서 제외한다.",
  "제때 도착해 검사를 통과한 외부 제안 중 C(7)를 고른다.",
  "헤더에 서명한 뒤 C의 본문을 받아 확인하고 블록을 제안한다.",
  "서명 뒤 본문이 오지 않으면 로컬 후보로 바꿀 수 없다.",
] as const;

function FlowNode({ node, selected, index }: { node: (typeof NODES)[number]; selected: boolean; index: number }) {
  return (
    <div
      data-mev-node={node.id}
      data-active={selected ? "true" : "false"}
      className={`relative min-w-0 bg-background p-2.5 sm:p-4 ${selected ? "ring-2 ring-inset ring-primary" : "opacity-35"}`}
    >
      <span className="font-mono text-[8px] font-black text-primary sm:text-[9px]">{String(index + 1).padStart(2, "0")} · {node.owner}</span>
      <strong className="mt-1 block break-keep text-[10px] leading-4 sm:text-sm sm:leading-5">{node.title}</strong>
      <span className="mt-1 block break-keep text-[8px] leading-3 text-muted-foreground sm:text-[11px] sm:leading-5">{node.detail}</span>
      {node.id === "builder" || node.id === "boost" || node.id === "cl" ? (
        <span aria-hidden className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 bg-background px-1 text-primary sm:block">→</span>
      ) : null}
    </div>
  );
}

export default function RethMevFlowViz() {
  const scenes = useAnimatedScenes(SCENES.length, 10000, { loop: false });
  const active = scenes.active;
  const activeIds = new Set(ACTIVE[active]);

  return (
    <VizFrame
      eyebrow="개념 경로 · 한 slot의 후보 선택"
      title="Reth가 만든 L과 외부에서 온 A·B·C 중 한 후보를 고른다"
      description="부모 블록 P를 지정한 슬롯에서 로컬 후보 L과 외부 제안 세 건을 비교한다. 헤더를 확인하고 서명한 뒤 본문을 받기까지 어떤 선택을 할 수 있을까?"
      note="값과 시각은 순서를 설명하기 위한 가정이다. 실제 수익과 지연 시간은 측정하지 않았다. Builder API는 본문에서 지정한 규격과 mev-boost 소스 버전을 기준으로 삼았다."
      canvasClassName="px-2 py-2 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-mev-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Reth의 로컬 후보와 외부 빌더의 경로를 비교하는 여덟 장면"
        onKeyDown={scenes.onKeyDown}
        className="scroll-mt-20 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-8 gap-px bg-border p-px" aria-label="Reth와 MEV의 여덟 장면">
          {SCENES.map((scene, index) => (
            <div key={scene} className={`min-w-0 bg-background px-0.5 py-2 text-center ${index === active ? "text-primary" : index < active ? "text-foreground" : "text-muted-foreground"}`}>
              <span className="block font-mono text-[8px] font-black">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 hidden break-keep text-[8px] leading-3 lg:block">{scene}</strong>
            </div>
          ))}
        </div>

        <div className="mt-2 grid grid-cols-3 gap-px bg-border p-px sm:mt-3" aria-label="로컬 후보와 외부 제안을 준비하는 주체">
          {NODES.map((node, index) => <FlowNode key={node.id} node={node} selected={activeIds.has(node.id)} index={index} />)}
        </div>

        <div className="mt-2 grid grid-cols-2 gap-px bg-border sm:grid-cols-4 p-px sm:mt-3" aria-label="로컬 후보와 외부 제안 세 건의 상태">
          {CANDIDATES.map((candidate, index) => {
            const state = CANDIDATE_STATES[active][index];
            const selected = active === 5 && candidate.id === "bid7";
            const rejected = active >= 4 && candidate.id === "bid9";
            return (
              <div key={candidate.id} className={`min-w-0 bg-background p-2.5 sm:p-3 ${selected ? "ring-2 ring-inset ring-primary" : rejected ? "opacity-45" : ""}`}>
                <span className="block break-keep text-[9px] font-bold text-muted-foreground sm:text-[10px]">{candidate.label}</span>
                <strong className="mt-1 block text-xs sm:text-sm">{candidate.value} · 부모 {candidate.parent}</strong>
                <span className="mt-1 block break-keep text-[8px] leading-3 text-primary sm:text-[10px] sm:leading-4">{state}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-2 grid grid-cols-[0.55fr_1.45fr] gap-px bg-border p-px sm:mt-3">
          <div className="min-w-0 bg-background p-3">
            <span className="text-[9px] font-bold text-muted-foreground sm:text-[10px]">현재 장면</span>
            <strong className="mt-1 block break-keep text-xs leading-5 sm:text-sm">{SCENES[active]}</strong>
          </div>
          <div className="min-w-0 bg-background p-3">
            <span className="text-[9px] font-bold text-muted-foreground sm:text-[10px]">단계별 기록</span>
            <strong className="mt-1 block break-keep text-[10px] leading-4 text-primary sm:text-sm sm:leading-5">{RECEIPTS[active]}</strong>
          </div>
        </div>

        <p data-scene-note className="mt-2 min-h-24 border-l-2 border-primary/50 pl-3 text-[11px] leading-[1.125rem] text-muted-foreground sm:mt-3 sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{NOTES[active]}</p>
        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["전체", "로컬", "빌드", "중개", "검증", "선택", "서명", "경계"]}
          playLabel="재생"
          className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]]:flex-nowrap [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button]:whitespace-nowrap [&_[data-viz-desktop-controls]>button]:px-1 [&_[data-viz-desktop-controls]>button:last-child]:w-24"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
