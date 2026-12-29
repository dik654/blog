import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import ResponsiveVizTable from "@/components/viz/ResponsiveVizTable";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const TRACE_LABELS = ["거래 도착", "블록 인증", "DAG 연결", "앵커 결정", "한 줄로 정렬", "실행"] as const;

const TRACE_STATES = [
  {
    title: "Alice의 거래 T1이 A의 작업자에게 도착한다.",
    now: "A의 작업자는 T1을 묶음에 넣어 다른 검증자들의 작업자에게 보낸다.",
    evidence: "T1의 원문과 묶음의 해시는 있지만 인증서는 아직 없다.",
    pending: "원문을 가져올 수 있는지, 어느 차례에 실행할지, 실행을 마쳤는지 모두 확인 전이다.",
  },
  {
    title: "서로 다른 검증자 2f+1=3명이 A1에 서명한다.",
    now: "T1이 든 묶음의 해시와 이전 라운드 인증서 참조를 담은 A1이 인증된 블록이 된다.",
    evidence: "Cert(A1)은 정상 검증자 f+1명 이상이 A1의 데이터를 보유한다는 근거다.",
    pending: "Cert(A1)만으로는 전체 거래 중 T1을 언제 실행할지 정할 수 없다.",
  },
  {
    title: "다음 라운드의 각 블록은 이전 라운드의 인증서 2f+1개를 가리킨다.",
    now: "A2·B2·C2·D2가 부모를 서로 다르게 골라도 정족수끼리 겹치는 부분이 있어 DAG가 이어진다.",
    evidence: "A1이 A2의 인과적 과거에 들어가므로 A2에서 T1까지 거슬러 갈 길이 생긴다.",
    pending: "이렇게 이어진 DAG에서도 독립 블록을 여러 순서로 위상 정렬할 수 있다.",
  },
  {
    title: "Bullshark에서 짝수 라운드의 앵커 A2가 f+1=2표를 받는다.",
    now: "3라운드의 B3와 C3이 A2를 가리키면 두 간선을 A2에 대한 표로 센다.",
    evidence: "부분 동기식 Bullshark에서 A2를 확정할 조건을 채웠다.",
    pending: "앵커를 결정해도 그 과거 기록의 실제 원문은 아직 도착하지 않았을 수 있다.",
  },
  {
    title: "모든 검증자가 A2에 앞선 블록 중 아직 처리하지 않은 것들을 같은 규칙으로 정렬한다.",
    now: "가령 A1·B1·C1 다음에 A2를 놓는다. 정확한 순서는 프로토콜과 구현이 공통으로 정한 규칙을 따른다.",
    evidence: "도착 순서가 달라도 앞에서부터 똑같은 순서로 확정된다.",
    pending: "현재 노드에 A1의 묶음 원문이 없다면 T1을 실행하기 전에 가져와야 한다.",
  },
  {
    title: "빠진 묶음을 받은 뒤 정해진 위치에서 T1을 한 번만 실행한다.",
    now: "검증자는 중복을 제거하고 애플리케이션의 규칙에 맞는지 검증한 뒤 상태를 같은 방식으로 바꾼다.",
    evidence: "실행 영수증과 새 상태 루트가 생기면 비로소 T1의 결과를 확인할 수 있다.",
    pending: "인증서를 받은 시각을 고객 요청이 최종 완료된 시각으로 기록해서는 안 된다.",
  },
] as const;

const TRACE_NOTES = TRACE_STATES.map((state) => `${state.title} ${state.now} ${state.evidence} ${state.pending}`);

const ROUNDS = [
  { label: "r3 · 투표", nodes: ["A3", "B3→★", "C3→★", "D3"] },
  { label: "r2 · 앵커", nodes: ["A2 ★", "B2", "C2", "D2"] },
  { label: "r1 · 데이터", nodes: ["A1 · T1", "B1 · T2", "C1", "D1"] },
] as const;

function nodeVisible(roundIndex: number, scene: number) {
  if (roundIndex === 2) return scene >= 1;
  if (roundIndex === 1) return scene >= 2;
  return scene >= 3;
}

function nodeHighlighted(roundIndex: number, nodeIndex: number, scene: number) {
  if (scene === 1) return roundIndex === 2 && nodeIndex === 0;
  if (scene === 2) return (roundIndex === 2 && nodeIndex === 0) || (roundIndex === 1 && nodeIndex === 0);
  if (scene === 3) return (roundIndex === 0 && (nodeIndex === 1 || nodeIndex === 2)) || (roundIndex === 1 && nodeIndex === 0);
  if (scene >= 4) return (roundIndex === 2 && nodeIndex <= 2) || (roundIndex === 1 && nodeIndex === 0);
  return false;
}

function SceneProgress({ active }: { active: number }) {
  return (
    <div className="mt-4 grid grid-cols-6 gap-1" aria-hidden="true">
      {TRACE_LABELS.map((label, index) => (
        <span key={label} className={`h-1.5 ${index <= active ? "bg-primary" : "bg-border"}`} />
      ))}
    </div>
  );
}

export function DAGTransactionTraceViz() {
  const scenes = useAnimatedScenes(TRACE_LABELS.length, 6200, { loop: false });
  const state = TRACE_STATES[scenes.active];

  return (
    <VizFrame
      eyebrow="한 거래 추적 · n=4, f=1"
      title="거래 묶음에 들어간 T1이 실행되기까지"
      description="Narwhal이 데이터를 인증하고 Bullshark가 앵커를 결정하면 모두 같은 규칙으로 블록을 한 줄로 정렬해 실행 순서를 만든다."
      note="n=4, f=1인 설명용 DAG에 Narwhal v4와 부분 동기식 Bullshark v1의 규칙을 적용했다. 비동기식 Bullshark는 라운드를 묶고 리더를 고르는 규칙이 더 복잡하다."
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        tabIndex={0}
        role="group"
        aria-label="DAG 합의에서 거래 T1이 처리되는 여섯 단계"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage className="min-h-[665px] lg:min-h-[600px] xl:min-h-[440px]">
          <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {TRACE_LABELS[scenes.active]}</p>
          <h4 className="mt-2 min-h-14 break-keep text-base font-bold leading-7">{state.title}</h4>

          <div className="mt-3 grid gap-3 xl:grid-cols-[1.2fr_.8fr]">
            <div className="border border-border bg-background p-3">
              <div className="mb-2 grid grid-cols-[4.25rem_repeat(4,minmax(0,1fr))] gap-1 text-center text-[9px] font-semibold text-muted-foreground">
                <span />
                <span>A</span><span>B</span><span>C</span><span>D</span>
              </div>
              <div className="space-y-2">
                {ROUNDS.map((round, roundIndex) => (
                  <div key={round.label} className="grid grid-cols-[4.25rem_repeat(4,minmax(0,1fr))] items-center gap-1">
                    <span className="text-[9px] font-semibold text-muted-foreground">{round.label}</span>
                    {round.nodes.map((node, nodeIndex) => {
                      const visible = nodeVisible(roundIndex, scenes.active);
                      const highlighted = nodeHighlighted(roundIndex, nodeIndex, scenes.active);
                      return (
                        <span
                          key={node}
                          className={`min-w-0 border px-1 py-2 text-center text-[10px] font-bold leading-4 transition-colors duration-200 ${
                            highlighted
                              ? "border-primary bg-primary text-primary-foreground"
                              : visible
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
              <div className={`mt-3 border p-2 text-center text-[10px] font-semibold transition-colors duration-200 ${scenes.active === 0 ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground"}`}>
                Client · Alice의 T1
              </div>
            </div>

            <div className="grid gap-px border border-border bg-border p-px">
              <div className="min-w-0 bg-background p-3">
                <p className="text-[10px] font-semibold text-muted-foreground">지금 일어나는 일</p>
                <p className="mt-1 break-keep text-xs font-semibold leading-5">{state.now}</p>
              </div>
              <div className="min-w-0 bg-background p-3">
                <p className="text-[10px] font-semibold text-muted-foreground">새로 생긴 증거</p>
                <p className="mt-1 break-keep text-xs font-semibold leading-5">{state.evidence}</p>
              </div>
              <div className="min-w-0 bg-background p-3">
                <p className="text-[10px] font-semibold text-muted-foreground">아직 확정되지 않음</p>
                <p className="mt-1 break-keep text-xs font-semibold leading-5">{state.pending}</p>
              </div>
            </div>
          </div>

          <SceneProgress active={scenes.active} />
        </div>
        <AnimatedSceneControls {...scenes} labels={TRACE_LABELS} controlLabels={TRACE_LABELS} playLabel="T1 처리 과정 재생" />
      </div>
      <StaticSceneList labels={TRACE_LABELS} notes={TRACE_NOTES} />
    </VizFrame>
  );
}

const ORDER_LABELS = ["앵커 지지 확인", "과거 수집", "결정적 정렬", "회수·실행"] as const;

const ORDER_STATES = [
  {
    title: "다음 라운드에서 서로 다른 작성자 f+1명이 앵커를 가리키는지 센다.",
    code: "if support(anchor) < f+1: wait",
    input: "n=4, f=1이면 B3와 C3에서 A2로 이어지는 간선처럼 두 간선이 필요하다.",
    output: "조건을 채우면 A2를 결정할 수 있다.",
    pending: "간선 하나나 노드가 받은 순서만으로는 앵커를 결정하지 않는다.",
  },
  {
    title: "결정된 앵커의 인과적 과거에서 아직 처리하지 않은 블록을 모은다.",
    code: "history = uncommitted_ancestors(anchor)",
    input: "A2가 가리키는 A1·B1·C1과 아직 실행하지 않은 조상을 따라간다.",
    output: "이번에 확정한 순서에 들어갈 블록 집합을 얻는다.",
    pending: "집합만으로는 서로 독립인 블록의 차례를 하나로 정할 수 없다.",
  },
  {
    title: "검증자들이 공유하는 값으로만 순서를 정한다.",
    code: "ordered = sort(history, by=(round, author, digest))",
    input: "받은 시각에 의존하지 않고 라운드와 작성자, 요약값처럼 누구나 검증할 수 있는 값을 쓴다.",
    output: "어느 검증자에게서든 앞에서부터 같은 순서를 얻는다.",
    pending: "순위가 같을 때의 처리 규칙은 실제 프로토콜과 구현의 자료구조에 맞춰 고정해야 한다.",
  },
  {
    title: "빠진 묶음을 받아 검증한 뒤 거래를 한 번씩 실행한다.",
    code: "execute(fetch_missing(ordered))",
    input: "Cert(A1)에 서명한 정상 검증자에게 빠진 원문을 요청해 요약값을 확인한다.",
    output: "T1의 실행 영수증과 새 상태 루트가 생긴다.",
    pending: "앵커를 정한 시각과 원문을 받은 시각, 거래를 실행한 시각과 고객에게 답을 보낸 시각은 구분한다.",
  },
] as const;

const ORDER_NOTES = ORDER_STATES.map((state) => `${state.title} ${state.output} ${state.pending}`);

export function DAGOrderingPseudocodeViz() {
  const scenes = useAnimatedScenes(ORDER_LABELS.length, 6200, { loop: false });
  const state = ORDER_STATES[scenes.active];

  return (
    <VizFrame
      eyebrow="결정 절차 · 의사코드와 상태를 함께 읽기"
      title="앵커의 과거를 모아 정렬한 뒤 실행한다"
      description="의사코드 한 줄씩 어떤 증거를 받아 무엇을 새로 확정하는지 보여 준다."
      note="부분 동기식 Bullshark에서 결정할 조건을 설명하는 의사코드다. 프로토콜 전체를 구현한 것은 아니다."
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="DAG 앵커를 실행 순서로 바꾸는 네 단계" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div data-viz-scene-stage className="min-h-[520px] sm:min-h-[390px]">
          <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {ORDER_LABELS[scenes.active]}</p>
          <h4 className="mt-2 min-h-14 break-keep text-base font-bold leading-7">{state.title}</h4>
          <code className="mt-3 block whitespace-pre-wrap break-words border border-border bg-muted/40 p-3 text-xs font-bold leading-6">{state.code}</code>
          <div className="mt-3 grid gap-px border border-border bg-border p-px sm:grid-cols-3">
            <div className="bg-background p-3"><p className="text-[10px] font-semibold text-muted-foreground">입력·판단</p><p className="mt-1 break-keep text-xs font-semibold leading-5">{state.input}</p></div>
            <div className="bg-background p-3"><p className="text-[10px] font-semibold text-muted-foreground">새로 생긴 결과</p><p className="mt-1 break-keep text-xs font-semibold leading-5">{state.output}</p></div>
            <div className="bg-background p-3"><p className="text-[10px] font-semibold text-muted-foreground">아직 남은 일</p><p className="mt-1 break-keep text-xs font-semibold leading-5">{state.pending}</p></div>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-1" aria-hidden="true">{ORDER_LABELS.map((label, index) => <span key={label} className={`h-1.5 ${index <= scenes.active ? "bg-primary" : "bg-border"}`} />)}</div>
        </div>
        <AnimatedSceneControls {...scenes} labels={ORDER_LABELS} controlLabels={ORDER_LABELS} playLabel="DAG 정렬 의사코드 재생" />
      </div>
      <StaticSceneList labels={ORDER_LABELS} notes={ORDER_NOTES} />
    </VizFrame>
  );
}

const STATE_ROWS = [
  ["Certified", "Cert(A1) · 2f+1 서명", "A1 데이터의 사후 회수 근거", "전역 순서·애플리케이션 유효성"],
  ["Committed", "f+1표를 얻은 앵커 A2", "A2와 이전 앵커의 결정", "현재 노드가 원문을 모두 받았는지"],
  ["Ordered", "같은 규칙으로 인과적 과거 탐색", "독립 블록까지 포함한 한 줄의 순서", "상태 기계 적용 성공"],
  ["Executed", "중복 제거·검증·상태 전이", "새 상태 루트와 실행 영수증", "다른 노드의 응답 완료 시각"],
] as const;

export function DAGStateBoundaryViz() {
  return (
    <VizFrame
      eyebrow="상태 경계"
      title="인증과 확정, 정렬과 실행은 서로 다른 시점에 끝난다"
      description="단계마다 어떤 근거로 어디까지 보장할 수 있고 어떤 일이 더 남는지 비교한다."
      documentFlow
      canvasClassName="p-0"
    >
      <ResponsiveVizTable
        columns={["상태", "증거", "여기까지 보장", "아직 보장하지 않음"]}
        rows={STATE_ROWS}
        desktopMinWidthClassName="min-w-[820px]"
      />
    </VizFrame>
  );
}

export function DAGArrivalOrderCounterexampleViz() {
  return (
    <VizFrame
      eyebrow="도착 순서 반례"
      title="같은 두 거래를 도착한 순서로 실행하면 결과가 달라질 수 있다"
      description="잔액을 0에서 시작하고 x는 +10, y는 ×2라고 가정한다."
      documentFlow
      canvasClassName="p-3 sm:p-5"
    >
      <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-center">
        <div className="border border-border bg-background p-4">
          <p className="text-[10px] font-semibold text-muted-foreground">검증자 A의 도착 순서</p>
          <p className="mt-3 text-lg font-black">0 → x(+10) → y(×2)</p>
          <p className="mt-2 text-sm font-semibold text-primary">결과 20</p>
        </div>
        <span className="text-center text-xs font-black text-destructive">≠</span>
        <div className="border border-border bg-background p-4">
          <p className="text-[10px] font-semibold text-muted-foreground">검증자 B의 도착 순서</p>
          <p className="mt-3 text-lg font-black">0 → y(×2) → x(+10)</p>
          <p className="mt-2 text-sm font-semibold text-destructive">결과 10</p>
        </div>
      </div>
      <div className="mt-3 border border-primary bg-primary/5 p-3 text-xs font-semibold leading-5">
        확정한 앵커의 인과적 과거는 모든 검증자가 같은 결과를 얻도록 고정된 규칙으로 정렬한다. 동률을 어떻게 푸는지 확인하려면 실제 구현의 자료구조까지 봐야 한다.
      </div>
    </VizFrame>
  );
}
