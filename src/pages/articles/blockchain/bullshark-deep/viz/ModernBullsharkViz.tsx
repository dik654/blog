import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import ResponsiveVizTable from "@/components/viz/ResponsiveVizTable";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const TRACE_LABELS = ["L2 보류", "L4 연결", "L4 지지", "이전 앵커", "하위 DAG", "순서 저장"] as const;

const TRACE_STATES = [
  {
    title: "2라운드의 앵커 L2는 인증을 받았지만 이 노드에서는 지지표가 한 표뿐이다.",
    now: "L2를 DAG에 남겨 둔다. 지지표가 f+1=2에 못 미치므로 아직 직접 확정하지 못한다.",
    evidence: "인증서 DAG에 L2와 그 인과적 과거가 남아 있다.",
    pending: "인증서가 있어도 앵커를 확정하거나 전체 순서를 정한 것은 아니다.",
  },
  {
    title: "4라운드의 새 앵커 L4에서 L2까지 참조가 이어진다.",
    now: "같은 부모 요약값을 사용하므로 어느 노드에서든 L4 → 3라운드 인증서 → L2 경로를 확인할 수 있다.",
    evidence: "나중에 L4를 결정하면 L2를 앞에 놓을 공통 근거가 생겼다.",
    pending: "L4 자체는 아직 지지 기준을 채우지 못했다.",
  },
  {
    title: "5라운드의 B5와 C5가 L4를 부모로 참조한다.",
    now: "서로 다른 작성자의 지분을 더하면 support=2다. 지지가 기준값에 도달했다.",
    evidence: "이 구현에서 L4를 직접 확정할 조건을 갖췄다.",
    pending: "L4만 먼저 출력하면 이전 앵커가 순서에서 빠질 수 있다.",
  },
  {
    title: "L4에서 거슬러 올라가 아직 확정하지 않은 이전 앵커를 찾는다.",
    now: "L4에서 L2로 가는 길이 있어 목록은 [L4, L2]다. 출력할 때는 목록을 뒤집어 L2부터 처리한다.",
    evidence: "두 노드가 L2를 직접 확정한 시점이 달라도 앵커 순서는 L2 → L4로 일치한다.",
    pending: "앵커 목록만으로 그 사이에 있는 모든 인증서의 차례가 정해지지는 않는다.",
  },
  {
    title: "L2의 과거를 먼저 펼치고 L4의 과거에서 새로 나온 것만 뒤에 붙인다.",
    now: "DFS로 부모 요약값이 정렬된 집합을 따라간다. 작성자와 라운드를 확인해 이미 확정한 것은 빼고 라운드 기준으로 안정 정렬한다.",
    evidence: "인증서에 담긴 부모 관계를 따라가므로 도착 순서와 무관하게 같은 하위 DAG를 얻는다.",
    pending: "여기까지는 인증서의 순서만 얻었다. 거래를 성공적으로 실행했는지는 아직 알 수 없다.",
  },
  {
    title: "인증서마다 합의 인덱스를 부여하고 확정 상태를 저장한다.",
    now: "last_committed와 다음 인덱스, 출력한 요약값을 갱신한 뒤 애플리케이션에 인증서를 보낸다.",
    evidence: "재시작할 때 복구할 합의 순서와 어디까지 확정했는지에 관한 기록이 남는다.",
    pending: "인증서가 가리키는 묶음의 바이트를 받아 검증하고 실행하는 일이 남았다.",
  },
] as const;

const TRACE_NOTES = TRACE_STATES.map((state) => `${state.title} ${state.now} ${state.evidence} ${state.pending}`);

const ROUNDS = [
  { label: "r5 · L4 지지", nodes: ["A5", "B5 → L4", "C5 → L4", "D5"] },
  { label: "r4 · 새 앵커", nodes: ["L4 · A4", "B4", "C4", "D4"] },
  { label: "r3 · 연결", nodes: ["A3", "B3", "C3", "D3"] },
  { label: "r2 · 이전 앵커", nodes: ["L2 · A2", "B2", "C2", "D2"] },
] as const;

function nodeState(roundIndex: number, nodeIndex: number, scene: number) {
  const visible =
    (roundIndex === 3 && scene >= 0) ||
    (roundIndex === 2 && scene >= 1) ||
    (roundIndex === 1 && scene >= 1) ||
    (roundIndex === 0 && scene >= 2);

  const active =
    (scene === 0 && roundIndex === 3 && nodeIndex === 0) ||
    (scene === 1 && ((roundIndex === 3 && nodeIndex === 0) || (roundIndex === 2 && nodeIndex <= 2) || (roundIndex === 1 && nodeIndex === 0))) ||
    (scene === 2 && ((roundIndex === 0 && (nodeIndex === 1 || nodeIndex === 2)) || (roundIndex === 1 && nodeIndex === 0))) ||
    (scene === 3 && ((roundIndex === 3 && nodeIndex === 0) || (roundIndex === 1 && nodeIndex === 0))) ||
    (scene >= 4 && ((roundIndex === 3 && nodeIndex <= 2) || (roundIndex === 2 && nodeIndex <= 2) || (roundIndex === 1 && nodeIndex === 0)));

  return { visible, active };
}

function Progress({ active }: { active: number }) {
  return (
    <div className="mt-4 grid grid-cols-6 gap-1" aria-hidden="true">
      {TRACE_LABELS.map((label, index) => (
        <span key={label} className={`h-1.5 ${index <= active ? "bg-primary" : "bg-border"}`} />
      ))}
    </div>
  );
}

export function BullsharkCommitTraceViz() {
  const scenes = useAnimatedScenes(TRACE_LABELS.length, 6200, { loop: false });
  const state = TRACE_STATES[scenes.active];

  return (
    <VizFrame
      eyebrow="한 앵커 추적 · n=4, f=1"
      title="보류된 L2가 L4와 함께 한 줄의 순서가 되기까지"
      description="보관된 커밋 e67f915에서 확인한 부분 동기식 Bullshark의 절차를 여섯 단계로 살펴본다."
      note="L2와 L4는 설명을 위해 붙인 인증서 이름이다. 현재 Sui의 합의 구현이나 비동기식 Bullshark를 그린 것은 아니다."
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        tabIndex={0}
        role="group"
        aria-label="Bullshark가 보류된 L2와 새 앵커 L4를 결정적 순서로 출력하는 여섯 단계"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage className="min-h-[730px] lg:min-h-[670px] xl:min-h-[440px]">
          <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {TRACE_LABELS[scenes.active]}</p>
          <h4 className="mt-2 min-h-14 break-keep text-base font-bold leading-7">{state.title}</h4>

          <div className="mt-3 grid gap-3 xl:grid-cols-[1.15fr_.85fr]">
            <div className="border border-border bg-background p-3">
              <div className="mb-2 grid grid-cols-[5.5rem_repeat(4,minmax(0,1fr))] gap-1 text-center text-[9px] font-semibold text-muted-foreground">
                <span />
                <span>A</span><span>B</span><span>C</span><span>D</span>
              </div>
              <div className="space-y-2">
                {ROUNDS.map((round, roundIndex) => (
                  <div key={round.label} className="grid grid-cols-[5.5rem_repeat(4,minmax(0,1fr))] items-center gap-1">
                    <span className="break-keep text-[9px] font-semibold text-muted-foreground">{round.label}</span>
                    {round.nodes.map((node, nodeIndex) => {
                      const status = nodeState(roundIndex, nodeIndex, scenes.active);
                      return (
                        <span
                          key={node}
                          className={`min-w-0 border px-1 py-2 text-center text-[9px] font-bold leading-4 transition-colors duration-200 sm:text-[10px] ${
                            status.active
                              ? "border-primary bg-primary text-primary-foreground"
                              : status.visible
                                ? "border-border bg-card text-foreground"
                                : "border-border/40 bg-muted/20 text-muted-foreground/30"
                          }`}
                        >
                          {node}
                        </span>
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center text-[10px] font-bold">
                <div className={`border p-2 ${scenes.active >= 3 ? "border-primary bg-primary/10" : "border-border bg-card"}`}>앵커 L2</div>
                <span className="text-muted-foreground">→</span>
                <div className={`border p-2 ${scenes.active >= 2 ? "border-primary bg-primary/10" : "border-border bg-card"}`}>앵커 L4</div>
              </div>
            </div>

            <div className="grid gap-px border border-border bg-border p-px">
              <div className="min-w-0 bg-background p-3">
                <p className="text-[10px] font-semibold text-muted-foreground">지금 일어나는 일</p>
                <p className="mt-1 break-keep text-xs font-semibold leading-5">{state.now}</p>
              </div>
              <div className="min-w-0 bg-background p-3">
                <p className="text-[10px] font-semibold text-muted-foreground">새로 생긴 근거</p>
                <p className="mt-1 break-keep text-xs font-semibold leading-5">{state.evidence}</p>
              </div>
              <div className="min-w-0 bg-background p-3">
                <p className="text-[10px] font-semibold text-muted-foreground">아직 남은 단계</p>
                <p className="mt-1 break-keep text-xs font-semibold leading-5">{state.pending}</p>
              </div>
            </div>
          </div>
          <Progress active={scenes.active} />
        </div>
        <AnimatedSceneControls {...scenes} labels={TRACE_LABELS} controlLabels={TRACE_LABELS} playLabel="L2와 L4의 순서 결정 과정 재생" />
      </div>
      <StaticSceneList labels={TRACE_LABELS} notes={TRACE_NOTES} />
    </VizFrame>
  );
}

const DECISION_LABELS = ["DAG 저장", "앵커 후보", "지지 합산", "임계값", "이전 앵커", "순서 저장"] as const;

const DECISION_STATES = [
  {
    title: "새 인증서를 작성자와 라운드에 해당하는 자리에 넣어 자신의 DAG를 갱신한다.",
    code: "dag[certificate.round][certificate.author] = certificate",
    input: "Narwhal에서 검증한 인증서의 라운드와 작성자, 부모를 확인한다.",
    output: "작성자마다 한 칸씩 둔 DAG에 새 상태를 기록한다.",
    guard: "인증서를 저장한 것만으로 합의 순서에 새 항목이 더해지지는 않는다.",
  },
  {
    title: "방금 받은 홀수 라운드 인증서에서 직전 짝수 라운드를 앵커 후보로 삼는다.",
    code: "leader_round = certificate.round - 1; if invalid: return []",
    input: "5라운드 인증서를 받았다면 후보는 4라운드의 리더로 예정된 L4다.",
    output: "어느 라운드에서 어느 리더를 앵커로 확인할지 정해진다.",
    guard: "짝수 라운드가 아니거나 L4가 없으면 빈 결과를 돌려준다.",
  },
  {
    title: "다음 라운드에서 L4를 부모로 가리킨 작성자의 지분만 더한다.",
    code: "support = sum(stake(child.author) if L4 in child.parents)",
    input: "B5와 C5처럼 부모 목록에 L4의 요약값을 담은 서로 다른 작성자를 확인한다.",
    output: "각자 지분이 같은 이 예에서는 support=1+1=2다.",
    guard: "중복해서 받은 인증서나 L4를 참조하지 않은 자식은 세지 않는다.",
  },
  {
    title: "지지 투표권이 기준에 못 미치면 DAG만 보관한다.",
    code: "if support < validity_threshold: return []",
    input: "고정한 구현의 기준값과 방금 계산한 지지 투표권을 비교한다.",
    output: "2≥2이므로 L4를 직접 확정할 수 있다.",
    guard: "지지가 모자랄 때 임의의 타임아웃이나 먼저 도착한 값으로 대신할 수 없다.",
  },
  {
    title: "L4에서 닿는 이전 앵커 중 아직 확정하지 않은 것을 찾아 오래된 것부터 놓는다.",
    code: "leaders = reverse(order_leaders_from_current(L4))",
    input: "L4에서 3라운드의 인증서를 거쳐 L2에 닿는 부모 경로를 검증한다.",
    output: "앵커를 처리할 순서는 L2→L4가 된다.",
    guard: "L4에서 L2에 닿지 않으면 추측으로 L2를 끼워 넣지 않는다.",
  },
  {
    title: "각 앵커의 인과적 과거 중 새로 찾은 인증서에 인덱스를 붙여 저장하고 한 번씩 출력한다.",
    code: "for c in order_dag(leader): persist(index, c.digest); emit(c, index)",
    input: "정렬된 부모와 last_committed, GC 경계와 현재 합의 인덱스를 확인한다.",
    output: "인증서가 중복되지 않는 순서와 재시작에 필요한 확정 상태가 남는다.",
    guard: "인증서를 출력한 뒤에도 원문 회수 여부와 애플리케이션 실행 결과는 따로 확인해야 한다.",
  },
] as const;

const DECISION_NOTES = DECISION_STATES.map((state) => `${state.title} ${state.output} ${state.guard}`);

export function BullsharkDecisionPseudocodeViz() {
  const scenes = useAnimatedScenes(DECISION_LABELS.length, 6200, { loop: false });
  const state = DECISION_STATES[scenes.active];

  return (
    <VizFrame
      eyebrow="결정 절차 · 의사코드와 상태를 함께 읽기"
      title="인증서를 받으면 조건을 채운 앵커만 확인해 순서에 넣는다"
      description="DAG를 저장하고 지지를 계산한 뒤 이전 앵커를 찾아 인덱스를 저장할 때까지 코드 한 줄씩 입력과 결과를 연결한다."
      note="MystenLabs/narwhal의 커밋 e67f915에 담긴 부분 동기식 독립 실행 구현을 의사코드로 줄였다. 비동기식 Bullshark 전체를 구현한 코드는 아니다."
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="Bullshark 인증서 처리 의사코드의 여섯 단계" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div data-viz-scene-stage className="min-h-[580px] sm:min-h-[430px]">
          <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {DECISION_LABELS[scenes.active]}</p>
          <h4 className="mt-2 min-h-14 break-keep text-base font-bold leading-7">{state.title}</h4>
          <code className="mt-3 block whitespace-pre-wrap break-words border border-border bg-muted/40 p-3 text-xs font-bold leading-6">{state.code}</code>
          <div className="mt-3 grid gap-px border border-border bg-border p-px sm:grid-cols-3">
            <div className="bg-background p-3"><p className="text-[10px] font-semibold text-muted-foreground">확인하는 입력</p><p className="mt-1 break-keep text-xs font-semibold leading-5">{state.input}</p></div>
            <div className="bg-background p-3"><p className="text-[10px] font-semibold text-muted-foreground">새로 생긴 상태</p><p className="mt-1 break-keep text-xs font-semibold leading-5">{state.output}</p></div>
            <div className="bg-background p-3"><p className="text-[10px] font-semibold text-muted-foreground">넘지 않는 경계</p><p className="mt-1 break-keep text-xs font-semibold leading-5">{state.guard}</p></div>
          </div>
          <div className="mt-4 grid grid-cols-6 gap-1" aria-hidden="true">{DECISION_LABELS.map((label, index) => <span key={label} className={`h-1.5 ${index <= scenes.active ? "bg-primary" : "bg-border"}`} />)}</div>
        </div>
        <AnimatedSceneControls {...scenes} labels={DECISION_LABELS} controlLabels={DECISION_LABELS} playLabel="Bullshark 결정 의사코드 재생" />
      </div>
      <StaticSceneList labels={DECISION_LABELS} notes={DECISION_NOTES} />
    </VizFrame>
  );
}

const ORDER_ROWS = [
  ["부모 탐색", "Certificate.header.parents", "BTreeSet의 요약값 순서", "로컬 수신 순서"],
  ["중복 제외", "already_ordered + last_committed[author]", "이미 방문했거나 같은 작성자와 라운드가 확정됐으면 제외", "인증서를 두 번 출력"],
  ["GC 경계", "round + gc_depth ≥ last_committed_round", "복구 가능한 범위 안의 인증서만 유지", "삭제된 과거를 추측"],
  ["최종 배열", "stable sort_by_key(round)", "라운드가 오래된 인증서부터 출력", "작성자 정렬이 코드에 있다고 가정"],
] as const;

export function BullsharkOrderingViz() {
  return (
    <VizFrame
      eyebrow="고정 구현의 하위 DAG 평탄화"
      title="정렬 규칙은 논문과 함께 구현의 자료구조까지 살펴야 알 수 있다"
      description="e67f915의 order_dag가 어떤 값을 참조하고 무엇을 쓰지 않는지 구분했다."
      documentFlow
      canvasClassName="p-0"
    >
      <ResponsiveVizTable
        columns={["단계", "입력 상태", "결정 규칙", "사용하면 안 되는 값"]}
        rows={ORDER_ROWS}
        desktopMinWidthClassName="min-w-[880px]"
      />
    </VizFrame>
  );
}

const VARIANT_ROWS = [
  ["부분 동기식 설명 v1", "짝수 라운드 앵커", "다음 홀수 라운드에 앵커를 가리킨 간선 f+1개", "GST 뒤 더는 시간 초과가 발생하지 않는 구간"],
  ["보관된 e67f915 코드", "committee.leader(even round)", "validity_threshold stake + linked()", "위 설명에 따른 당시의 독립 실행 구현"],
  ["비동기 Bullshark v3", "4라운드 묶음의 정상 및 대체 경로 리더", "투표 유형과 2f+1 판정, 공통 동전 이용", "비동기 진행과 동기 구간의 빠른 경로"],
] as const;

export function BullsharkVariantViz() {
  return (
    <VizFrame
      eyebrow="변형 경계"
      title="Bullshark의 변형에 따라 리더와 라운드, 진행 조건이 다르다"
      description="앞에서 살펴본 동작은 가운데 표시한 구현에 한정한다. 비동기식 논문의 4라운드 묶음 규칙을 이 코드에 적용하지 않는다."
      documentFlow
      canvasClassName="p-0"
    >
      <ResponsiveVizTable
        columns={["근거", "리더 위치", "커밋 근거", "진행 조건"]}
        rows={VARIANT_ROWS}
        desktopMinWidthClassName="min-w-[900px]"
      />
    </VizFrame>
  );
}
