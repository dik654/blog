import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import ResponsiveVizTable from "@/components/viz/ResponsiveVizTable";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";

const SCENE_LABELS = ["인증된 DAG", "L1 후보", "지지 1개", "L1 건너뜀", "L2 후보", "지지 2개", "L2 확정", "L1부터 출력"] as const;
const ROUND_X = [8, 29, 50, 71, 92] as const;
const AUTHOR_Y = [26, 45, 64, 83] as const;
const AUTHORS = ["A", "B", "C", "D"] as const;

type NodeId = `r${1 | 2 | 3 | 4 | 5}${"a" | "b" | "c" | "d"}`;
type DagNode = { id: NodeId; round: 1 | 2 | 3 | 4 | 5; author: typeof AUTHORS[number]; x: number; y: number };
type EdgeKind = "l1-support" | "l2-support" | "recovery";
type DagEdge = { from: NodeId; to: NodeId; kind?: EdgeKind };

const DAG_NODES: readonly DagNode[] = ROUND_X.flatMap((x, roundIndex) =>
  AUTHORS.map((author, authorIndex) => ({
    id: `r${roundIndex + 1}${author.toLowerCase()}` as NodeId,
    round: (roundIndex + 1) as DagNode["round"],
    author,
    x,
    y: AUTHOR_Y[authorIndex],
  })),
);

const PARENTS: Record<2 | 3 | 4 | 5, readonly (readonly number[])[]> = {
  2: [[0, 1, 2], [0, 1, 3], [0, 1, 2], [0, 1, 2]],
  3: [[0, 1, 2], [0, 2, 3], [0, 1, 2], [1, 2, 3]],
  4: [[0, 1, 2], [0, 2, 3], [0, 1, 3], [0, 1, 3]],
  5: [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]],
};

const DAG_EDGES: readonly DagEdge[] = ([2, 3, 4, 5] as const).flatMap((round) =>
  PARENTS[round].flatMap((parents, authorIndex) => parents.map((parentIndex) => {
    const from = `r${round}${AUTHORS[authorIndex].toLowerCase()}` as NodeId;
    const to = `r${round - 1}${AUTHORS[parentIndex].toLowerCase()}` as NodeId;
    const kind: EdgeKind | undefined = from === "r2b" && to === "r1d"
      ? "l1-support"
      : (from === "r4a" || from === "r4b") && to === "r3c"
        ? "l2-support"
        : from === "r3c" && to === "r2b"
          ? "recovery"
          : undefined;
    return { from, to, kind };
  })),
);

const NODE_BY_ID = Object.fromEntries(DAG_NODES.map((node) => [node.id, node])) as Record<NodeId, DagNode>;

type TraceState = {
  title: string;
  detail: string;
  result: string;
  visibleRound: number;
  activeNodes: readonly NodeId[];
  activeKinds: readonly EdgeKind[];
  l1Status: "대기" | "지지 부족" | "간접 확정";
  l2Status: "아직 없음" | "후보" | "명시적 확정";
  output: readonly string[];
};

const TRACE_STATES: readonly TraceState[] = [
  { title: "Narwhal이 인증서와 부모 연결을 모은다", detail: "Tusk는 거래 원문을 다시 보내지 않고 각 노드에 있는 인증서 그래프를 읽는다.", result: "거래 묶음의 보관은 확인했지만 순서는 아직 정해지지 않았다.", visibleRound: 1, activeNodes: ["r1a", "r1b", "r1c", "r1d"], activeKinds: [], l1Status: "대기", l2Status: "아직 없음", output: [] },
  { title: "1라운드에 D가 만든 인증서를 표시한다", detail: "그림에서는 나중에 뽑힐 인증서를 미리 L1이라고 표시했다. 이 라운드에서는 실제로 누가 뽑힐지 아직 모른다.", result: "L1 후보 표시 · 추첨 전", visibleRound: 1, activeNodes: ["r1d"], activeKinds: [], l1Status: "대기", l2Status: "아직 없음", output: [] },
  { title: "2라운드에서 B만 L1을 직접 가리킨다", detail: "n=4, f=1이면 서로 다른 작성자 f+1명, 곧 2명이 필요하다. 같은 작성자가 여러 번 가리켜도 한 명으로 센다.", result: "L1 지지 1/2 · 기준 미달", visibleRound: 2, activeNodes: ["r1d", "r2b"], activeKinds: ["l1-support"], l1Status: "지지 부족", l2Status: "아직 없음", output: [] },
  { title: "3라운드에 L1이 뽑혀도 이번에는 건너뛴다", detail: "공통 동전은 1라운드 D를 골랐다. B 한 명만 그 인증서를 지지해 L1은 아직 출력할 수 없다.", result: "첫 묶음 종료 · 출력 없음", visibleRound: 3, activeNodes: ["r1d", "r2b", "r3a", "r3b", "r3c", "r3d"], activeKinds: ["l1-support"], l1Status: "지지 부족", l2Status: "아직 없음", output: [] },
  { title: "3라운드에서 둘째 묶음도 시작한다", detail: "이전 묶음과 새 묶음이 한 라운드를 공유한다. 다음 추첨에서 뽑힐 C의 인증서를 L2로 표시했다.", result: "L2 후보 표시 · 추첨 전", visibleRound: 3, activeNodes: ["r1d", "r2b", "r3c"], activeKinds: ["recovery"], l1Status: "지지 부족", l2Status: "후보", output: [] },
  { title: "4라운드에서 A와 B가 L2를 가리킨다", detail: "서로 다른 두 사람이므로 f+1을 채운다. L2에서 2라운드 B의 기록인 R2-B를 거쳐 L1까지 갈 수도 있다.", result: "L2 지지 2/2 · 추첨 전", visibleRound: 4, activeNodes: ["r1d", "r2b", "r3c", "r4a", "r4b"], activeKinds: ["l2-support", "recovery"], l1Status: "지지 부족", l2Status: "후보", output: [] },
  { title: "5라운드에 L2가 뽑히면 바로 확정한다", detail: "공통 동전으로 L2를 고르고 지지 수를 확인했다. 이제 직전 확정 지점까지 부모를 거슬러 가며 앞선 지도자를 찾는다.", result: "L2 명시적 확정 · 부모를 따라 L1 확인", visibleRound: 5, activeNodes: ["r1d", "r2b", "r3c", "r4a", "r4b", "r5a", "r5b", "r5c", "r5d"], activeKinds: ["l2-support", "recovery"], l1Status: "간접 확정", l2Status: "명시적 확정", output: [] },
  { title: "먼저 L1을, 그다음 L2를 출력한다", detail: "각 지도자보다 앞선 인증서 중 아직 내보내지 않은 것만 정해진 순서로 놓는다. 인증서가 도착한 순서가 달라도 결과는 같다.", result: "L1의 미출력 조상 → L1 → L2의 나머지 조상 → L2", visibleRound: 5, activeNodes: ["r1d", "r2b", "r3c", "r4a", "r4b"], activeKinds: ["l1-support", "l2-support", "recovery"], l1Status: "간접 확정", l2Status: "명시적 확정", output: ["L1 쪽 인과 과거", "L1", "L2 쪽 인과 과거", "L2"] },
] as const;

const TRACE_NOTES = TRACE_STATES.map((state) => `${state.title}. ${state.detail} ${state.result}`);

function edgeIsActive(edge: DagEdge, state: TraceState) { return Boolean(edge.kind && state.activeKinds.includes(edge.kind)); }
function nodeIsActive(node: DagNode, state: TraceState) { return state.activeNodes.includes(node.id); }
function nodeLabel(node: DagNode) { return node.id === "r1d" ? "L1" : node.id === "r3c" ? "L2" : `${node.round}${node.author}`; }

function StatusCell({ label, value, active }: { label: string; value: string; active?: boolean }) {
  return <div className={`min-w-0 border p-2.5 ${active ? "border-primary bg-primary/10" : "border-border bg-background"}`}><p className="break-keep text-[9px] font-bold text-muted-foreground">{label}</p><p className="mt-1 break-keep text-xs font-black leading-5">{value}</p></div>;
}

export function TuskWaveTraceViz() {
  const scenes = useAnimatedScenes(SCENE_LABELS.length, 6500, { loop: false });
  const state = TRACE_STATES[scenes.active];
  return <VizFrame eyebrow="설명용 DAG · n=4 · f=1 · 지지 기준 f+1=2" title="L2를 확정한 뒤 부모를 따라 L1을 찾는다" description="논문 그림 5를 바탕으로 그렸다. 나중에 뽑힐 두 후보를 L1과 L2로 미리 표시하고 추첨 시점에 지지 수를 확인한다." note="화살표는 새 인증서에서 앞 라운드의 부모 인증서로 향한다. 부모는 2f+1개다. 확정 순서를 읽을 때 필요한 연결을 강조했다." documentFlow canvasClassName="p-2.5 sm:p-5">
    <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="두 개의 겹치는 Tusk wave에서 L1을 건너뛰고 L2 확정 뒤 L1을 복구하는 여덟 단계" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
      <div data-viz-scene-stage className="min-h-[38rem] sm:min-h-[41rem]">
        <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {SCENE_LABELS[scenes.active]}</p>
        <StableSceneStack
          active={scenes.active}
          scenes={TRACE_STATES.map((step) => (
            <div key={step.title}>
              <h4 className="mt-2 break-keep text-base font-bold leading-7">{step.title}</h4>
              <p className="mt-1 text-xs font-semibold leading-5 text-muted-foreground">{step.detail}</p>
            </div>
          ))}
        />
        <div className="relative mt-3 h-[19rem] overflow-hidden border border-border bg-background sm:h-[22rem]" aria-label="5개 라운드와 4개 검증자 인증서 DAG">
          <div className="absolute inset-x-0 top-1 grid grid-cols-5 px-1 text-center text-[8px] font-black sm:text-[10px]">{[1, 2, 3, 4, 5].map((round) => <span key={round}>라운드 {round}</span>)}</div>
          <div className="absolute left-[2%] right-[48%] top-7 h-1 bg-destructive/65" aria-hidden="true" /><div className="absolute left-[48%] right-[2%] top-7 h-1 bg-primary/65" aria-hidden="true" />
          <div className="absolute left-[2%] top-8 text-[8px] font-bold text-destructive">wave 1</div><div className="absolute left-[50%] top-8 text-[8px] font-bold text-primary">wave 2</div>
          {state.visibleRound >= 3 && <div className="absolute left-1/2 top-11 -translate-x-1/2 border border-destructive bg-background px-1.5 py-0.5 text-[8px] font-black text-destructive">동전 → L1</div>}
          {state.visibleRound >= 5 && <div className="absolute right-1 top-11 border border-primary bg-background px-1.5 py-0.5 text-[8px] font-black text-primary">동전 → L2</div>}
          <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><marker id="tusk-arrow-primary" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto"><path d="M0,0 L4,2 L0,4 Z" fill="var(--primary)" /></marker><marker id="tusk-arrow-danger" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto"><path d="M0,0 L4,2 L0,4 Z" fill="var(--destructive)" /></marker></defs>
            {DAG_EDGES.map((edge) => { const from = NODE_BY_ID[edge.from]; const to = NODE_BY_ID[edge.to]; const visible = from.round <= state.visibleRound; const active = edgeIsActive(edge, state); const danger = edge.kind === "l1-support" && state.l1Status === "지지 부족"; const markerEnd = visible && active ? danger ? "url(#tusk-arrow-danger)" : "url(#tusk-arrow-primary)" : undefined; return <line key={`${edge.from}-${edge.to}-${markerEnd ?? "line"}`} x1={from.x - 6} y1={from.y} x2={to.x + 6} y2={to.y} stroke={active ? danger ? "var(--destructive)" : "var(--primary)" : "var(--border)"} strokeWidth={active ? 1.25 : 0.8} strokeOpacity={visible ? active ? 1 : 0.5 : 0} strokeLinecap="round" vectorEffect="non-scaling-stroke" markerEnd={markerEnd} className="transition-all duration-200" />; })}
          </svg>
          {DAG_NODES.map((node) => { const visible = node.round <= state.visibleRound; const active = nodeIsActive(node, state); const l1 = node.id === "r1d"; const l2 = node.id === "r3c"; const rejected = l1 && state.l1Status === "지지 부족"; const committed = (l1 && state.l1Status === "간접 확정") || (l2 && state.l2Status === "명시적 확정"); const color = committed || l2 ? "border-primary bg-primary text-primary-foreground" : rejected || l1 ? "border-destructive bg-destructive text-destructive-foreground" : active ? "border-foreground bg-foreground text-background" : "border-border bg-card text-muted-foreground"; return <div key={node.id} className={`absolute flex h-8 w-[12%] -translate-x-1/2 -translate-y-1/2 items-center justify-center border text-[8px] font-black transition-all duration-200 sm:h-10 sm:text-[10px] ${color}`} style={{ left: `${node.x}%`, top: `${node.y}%`, opacity: visible ? active || l1 || l2 ? 1 : 0.52 : 0 }} aria-hidden="true">{nodeLabel(node)}</div>; })}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2"><StatusCell label="L1 상태" value={state.l1Status} active={state.l1Status === "간접 확정"} /><StatusCell label="L2 상태" value={state.l2Status} active={state.l2Status === "명시적 확정"} /><StatusCell label="현재 결과" value={state.output.length ? "순서 출력" : "출력 없음"} active={state.output.length > 0} /></div>
        <div className={`mt-3 min-h-16 border p-3 ${state.output.length ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}><p className="text-[9px] font-black">{state.output.length ? "결정된 순서" : "이번 장면의 판단"}</p>{state.output.length ? <div className="mt-2 flex flex-wrap items-center gap-1 text-[10px] font-bold">{state.output.map((item, index) => <span key={item} className="contents">{index > 0 && <span aria-hidden="true">→</span>}<span className="border border-primary-foreground/45 px-2 py-1">{item}</span></span>)}</div> : <p className="mt-1 text-xs font-semibold leading-5">{state.result}</p>}</div>
      </div>
      <AnimatedSceneControls {...scenes} labels={SCENE_LABELS} controlLabels={SCENE_LABELS} playLabel="Tusk 확정 과정 재생" className="transition-none" />
    </div>
    <StaticSceneList labels={SCENE_LABELS} notes={TRACE_NOTES} />
  </VizFrame>;
}

const ORDER_LABELS = ["선택", "지지", "문턱", "복구", "정렬", "출력"] as const;
const ORDER_SCENES = [
  {
    code: "leader = choose_leader(common_coin,\n  wave.first_round)",
    heading: "둘째 묶음의 공통 동전으로 3라운드 C의 인증서 L2를 고른다",
    detail: "첫 라운드에 쓴 인증서 중 하나를 마지막 라운드에 고른다. 지지 수는 따로 확인해야 한다.",
    leader: "L2 · 후보",
    support: "아직 세지 않음",
    recovered: "없음",
    output: "없음",
  },
  {
    code: "support = count_distinct_authors(\n  pointing_to(L2))",
    heading: "4라운드에서 L2를 직접 가리킨 작성자는 A와 B다",
    detail: "같은 작성자가 여러 번 가리켜도 한 명으로 센다.",
    leader: "L2 · 후보",
    support: "A·B = 2명",
    recovered: "없음",
    output: "없음",
  },
  {
    code: "if support < f + 1:\n  return NO_EXPLICIT_COMMIT",
    heading: "n=4, f=1이면 지지 두 명으로 기준을 채운다",
    detail: "L2는 2≥f+1이므로 바로 확정한다. 앞서 L1은 지지가 한 명뿐이라 이 단계에서 건너뛰었다.",
    leader: "L2 · 명시적 확정",
    support: "2/2 · 통과",
    recovered: "L1은 아직 미출력",
    output: "없음",
  },
  {
    code: "leaders = recover_linked_previous_leaders(L2)",
    heading: "L2에서 부모를 거슬러 올라가며 L1을 찾는다",
    detail: "L2 → R2-B → L1로 이어져 앞서 건너뛴 L1을 찾을 수 있다. 직전 확정 지점까지만 거슬러 간다.",
    leader: "L2 · 현재 기준",
    support: "2/2",
    recovered: "[L2, L1]",
    output: "아직 없음",
  },
  {
    code: "leaders = oldest_first([L2, L1])",
    heading: "찾아낸 지도자를 오래된 순서인 [L1, L2]로 놓는다",
    detail: "노드마다 도착 순서가 달라도 라운드와 부모 경로는 모두 다시 확인할 수 있다.",
    leader: "L2 · 현재 기준",
    support: "2/2",
    recovered: "[L1, L2]",
    output: "출력 준비",
  },
  {
    code: "for leader in [L1, L2]:\n  output(unordered_ancestors(leader))",
    heading: "아직 출력하지 않은 조상을 지도자 앞에 놓는다",
    detail: "L1 쪽 조상, L1, L2 쪽에 남은 조상, L2 순이다. 앞서 출력한 인증서는 다시 내보내지 않는다.",
    leader: "L2 · 확정",
    support: "2/2",
    recovered: "L1 먼저",
    output: "L1 과거→L1→L2 과거→L2",
  },
] as const;

const ORDER_NOTES = ORDER_LABELS.map((label, index) => `${label}. ${ORDER_SCENES[index].heading} ${ORDER_SCENES[index].detail}`);

export function TuskOrderingPseudocodeViz() {
  const scenes = useAnimatedScenes(ORDER_SCENES.length, 6800, { loop: false });
  const scene = ORDER_SCENES[scenes.active];
  return <VizFrame
    eyebrow="Tusk의 정렬 절차 · 의사코드와 상태"
    title="확정한 지도자에서 출발해 출력 순서를 구한다"
    description="앞의 DAG에서 L2를 확정한 뒤 건너뛴 L1이 최종 순서에 들어오는 시점을 찾는다."
    note="함수 이름은 논문과 연구용 구현을 설명하기 위해 붙였다. 논문에서는 공통 동전으로 지도자를 고른다. 공개된 연구용 코드에서는 테스트 밖에서 라운드 로빈을 쓴다."
    documentFlow
    canvasClassName="p-3 sm:p-6"
  >
    <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="Tusk의 정렬 절차와 상태" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:ring-2 focus-visible:ring-primary">
      <div data-viz-scene-stage className="min-h-[33rem] space-y-4 sm:min-h-[23rem]">
        <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
          {ORDER_LABELS.map((label, index) => <div key={label} className={`border px-1 py-2 text-center text-[9px] font-black ${index === scenes.active ? "border-primary bg-primary/10" : index < scenes.active ? "border-foreground/30 bg-background" : "border-border bg-background text-muted-foreground"}`}>{index + 1}. {label}</div>)}
        </div>
        <div className="border border-border bg-foreground p-4 text-background">
          <p className="text-[10px] font-black text-primary-foreground/70">실행 중인 의사코드 · {scenes.active + 1}/{ORDER_SCENES.length}</p>
          <code className="mt-2 block font-mono text-[11px] font-bold leading-6 sm:text-sm">
            {scene.code.split("\n").map((line, index) => (
              <span key={`${scenes.active}-${index}`} className={`block wrap-anywhere ${line.startsWith(" ") ? "pl-2" : ""}`}>
                {line.trimStart()}
              </span>
            ))}
          </code>
        </div>
        <div className="border border-border bg-background p-4">
          <h4 className="break-keep text-base font-black leading-6">{scene.heading}</h4>
          <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">{scene.detail}</p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[["지도자", scene.leader], ["직접 지지", scene.support], ["복구 목록", scene.recovered], ["출력", scene.output]].map(([label, value]) => <div key={label} className="min-w-0 border border-border bg-background p-3"><p className="text-[9px] font-bold text-muted-foreground">{label}</p><p className="mt-1 break-keep text-xs font-black leading-5">{value}</p></div>)}
        </div>
      </div>
      <AnimatedSceneControls {...scenes} labels={ORDER_LABELS} controlLabels={ORDER_LABELS} playLabel="정렬 절차 재생" compact />
    </div>
    <StaticSceneList labels={ORDER_LABELS} notes={ORDER_NOTES} />
  </VizFrame>;
}

const EVIDENCE_ROWS = [
  ["2022 논문", "3라운드 wave·공통 동전·f+1 지지", "비동기 적대자에서 지도자 확정 기대 7라운드, 무작위 지연에서 각 블록 기대 4.5라운드", "현재 제품의 실제 배치"],
  ["논문 프로토타입", "고정 커밋 70dc862의 consensus/src/lib.rs", "f+1 지지·이전 지도자 경로·DAG 펼치기", "공통 동전: TODO이며 실제 선택은 라운드 로빈"],
  ["2024년 후속 분석", "동전을 일찍 알 수 있는 구현과 wave 종료 때만 검사하는 규칙", "모두 wave를 진행해도 한 정직한 참여자만 계속 확정할 수 있는 실행", "원 논문의 모든 안전성까지 반박"],
  ["현재 Sui", "Mysticeti 기반 DAG 합의", "Tusk 계보를 발전시킨 별도 프로토콜", "Tusk가 현재 Sui 합의라는 주장"],
] as const;

export function TuskEvidenceBoundaryViz() { return <VizFrame eyebrow="논문 · 프로토타입 · 후속 분석 · 현재 제품" title="같은 Tusk라는 이름 아래에서도 확인되는 사실은 근거마다 다릅니다" description="논문이 제안한 알고리즘과 당시 공개 코드, 이후의 형식적 반론, 현재 제품 경로를 한 줄로 합치지 않습니다." documentFlow canvasClassName="p-0"><ResponsiveVizTable columns={["근거", "확인 대상", "확인되는 것", "이 근거만으로 말할 수 없는 것"]} rows={EVIDENCE_ROWS} desktopMinWidthClassName="min-w-[980px]" /></VizFrame>; }

const LIVENESS_ROWS = [
  ["안전성", "정직한 참여자가 상충하는 지도자 순서를 확정하지 않음", "원 논문의 인과 경로·quorum 교차 논증", "2024 공격에서도 같은 지도자 순서는 유지"],
  ["원 논문의 진행 주장", "비동기 적대자에서도 지도자 확정 확률이 wave마다 상수", "동전이 지지 가능한 지도자보다 늦게 드러난다는 전제", "기대값이지 시간 상한은 아님"],
  ["2024 반론의 실행", "모두 다음 wave로 진행하지만 대부분은 지도자를 확정하지 못함", "동전 공개 시점·서로 다른 local DAG·wave 종료 시점의 검사", "메시지를 영원히 버리는 공격이 아님"],
  ["완화책의 경계", "늦게 도착한 지지도 다시 검사하고, 오래 확정이 없으면 back-pressure", "약한 진행 회복과 저장 공간 제한에 도움", "DAG-Rider 수준의 강한 진행성이 자동 복구됨"],
] as const;

export function TuskLivenessBoundaryViz() { return <VizFrame eyebrow="안전성과 진행성은 별도 주장" title="모두 다음 라운드로 움직이는 것과 모두 계속 확정하는 것은 다릅니다" description="원 논문의 주장과 2024년 반론이 각각 어떤 전제와 결론을 갖는지 나눠 읽습니다." documentFlow canvasClassName="p-0"><ResponsiveVizTable columns={["구분", "무엇을 묻나", "핵심 근거", "경계"]} rows={LIVENESS_ROWS} desktopMinWidthClassName="min-w-[940px]" /></VizFrame>; }
