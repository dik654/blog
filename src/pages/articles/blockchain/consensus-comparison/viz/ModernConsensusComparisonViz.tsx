import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import ResponsiveVizTable from "@/components/viz/ResponsiveVizTable";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const FAMILY_ROWS = [
  ["전통적 BFT", "고정 명부의 검증자와 투표권", "제안과 정족수 인증서", "정해진 전제에서 충돌하는 결정을 금지한다."],
  ["DAG-BFT", "고정 명부 또는 에포크별 검증자", "자료 인증서와 앵커의 순서", "순서 인증서가 있으면 순서를 번복하지 않는 방식도 있다."],
  ["나카모토 PoW", "누구나 참여하며 계산 능력에 따라 영향력이 달라진다.", "유효한 체인의 누적 작업량", "확인 깊이가 커질수록 기록이 바뀔 가능성이 줄어든다."],
  ["표본 조사", "방식에 따라 정해진 노드 집단과 표본", "반복한 응답에서 확인한 선호와 신뢰도", "설정과 표본에 관한 가정에 따라 오류 확률이 달라진다."],
] as const;

export function ConsensusFamilyMatrixViz() {
  return <VizFrame
    eyebrow="비교 전에 맞출 네 질문"
    title="누가 참여하고 무엇을 근거로 완료라고 할까?"
    description="네 방식에서 참가 자격과 영향력, 결정의 근거와 완료의 의미를 나눠 본다."
    note="각 행은 해당 방식에서 공통으로 확인할 항목이다. 검증자 교체, 별도 확정 절차, 리더를 정하는 규칙과 복구 절차는 각 프로토콜을 다룬 글에서 다시 확인한다."
    documentFlow
    canvasClassName="p-0"
  >
    <ResponsiveVizTable columns={["합의 방식", "누가 결정에 영향을 미칠까?", "결정의 근거는 무엇일까?", "완료의 의미"]} rows={FAMILY_ROWS} desktopMinWidthClassName="min-w-0 table-fixed wrap-anywhere" />
  </VizFrame>;
}

const TRACE_LABELS = ["요청", "참가", "전파", "증거", "판정", "서비스"] as const;
const TRACE_HEADINGS = [
  "잔액에서 10을 보내 달라고 요청한다",
  "누가 결정에 얼마나 영향을 미치는지 확인한다",
  "요청과 표가 어떻게 전달되는지 본다",
  "네 방식이 같은 요청에 대해 남긴 근거를 찾는다",
  "어디까지 합의했는지 판정한다",
  "거래 실행과 사용자 통지를 따로 확인한다",
] as const;
const TRACE_DETAILS = [
  "아직 어느 노드도 이 요청의 순서나 결과를 확정하지 않았다.",
  "검증자 수와 지분, 계산 능력, 조사한 노드 수를 한 숫자로 합치지 않는다.",
  "요청을 받은 뒤에도 각 방식에 따라 검증, 정족수 확인, 체인 선택, 표본 조사가 남는다.",
  "정족수 인증서(QC), DAG의 앵커, 누적 작업량과 표본 조사의 신뢰도는 서로 다른 사실을 뒷받침한다.",
  "번복을 금지하는 인증서와 확인 깊이, 표본을 조사한 노드의 결정이 각각 무엇을 의미하는지 기록한다.",
  "합의한 뒤 각 노드가 같은 규칙으로 거래를 실행한다. 상태 루트와 사용자가 받은 영수증도 따로 확인한다.",
] as const;

type TraceFamily = {
  name: string;
  influence: string;
  states: readonly string[];
  evidence: readonly string[];
};

const TRACE_FAMILIES: readonly TraceFamily[] = [
  {
    name: "전통적 BFT",
    influence: "고정된 검증자 3f+1명 또는 가중치를 둔 위원회",
    states: ["대기 목록에 접수", "위원회 확인", "제안과 투표", "정족수 인증서와 잠금", "결정 확정", "상태에 반영"],
    evidence: ["이 노드의 접수 기록", "해당 시점의 명부", "서명한 표", "정족수 인증서", "확정 인증서", "상태 루트와 응답"],
  },
  {
    name: "DAG-BFT",
    influence: "에포크별 검증자가 자료 전달과 순서 결정을 나눠 맡는다.",
    states: ["작업 노드가 접수", "에포크 확인", "거래 묶음과 꼭짓점", "자료 인증서와 앵커", "하나의 순서 결정", "거래 자료 반영"],
    evidence: ["이 노드의 접수 기록", "에포크별 명부", "묶음 요약값과 부모", "자료를 구할 수 있다는 증거와 앵커 기록", "순서가 정해진 앞 구간", "자료와 상태 영수증"],
  },
  {
    name: "나카모토 PoW",
    influence: "참여가 열려 있고 계산 능력이 영향을 미친다.",
    states: ["대기 목록에 접수", "작업량 경쟁", "블록 전파", "체인 누적 작업량", "k회 확인", "지갑에 반영"],
    evidence: ["이 노드의 접수 기록", "유효한 작업 증명", "유효한 블록", "가장 큰 누적 작업량", "확인 깊이와 체인 재구성 모형", "채택한 체인의 상태와 확인 정책"],
  },
  {
    name: "표본 조사",
    influence: "여러 차례 표본으로 뽑힌 노드",
    states: ["후보 접수", "표본 선택", "반복 조사", "선호와 신뢰도 갱신", "각 노드가 결정", "상태에 반영"],
    evidence: ["이 노드의 접수 기록", "표본 선정 규칙", "조사 응답", "연속 또는 누적 신뢰도", "설정에 따른 결정 기록", "상태 루트와 응답"],
  },
] as const;

const TRACE_NOTES = TRACE_LABELS.map((label, index) => `${label} 단계다. ${TRACE_HEADINGS[index]}. ${TRACE_DETAILS[index]}`);

export function ConsensusRequestTraceViz() {
  const scenes = useAnimatedScenes(TRACE_LABELS.length, 7200, { loop: false });

  return <VizFrame
    eyebrow="같은 요청 · 서로 다른 합의 기록"
    title="10을 보내는 요청은 네 방식에서 언제 완료될까?"
    description="요청을 받은 순간부터 사용자가 응답을 받을 때까지 네 방식의 진행 상황과 근거를 대조한다."
    note="같은 요청을 예로 들었다. 참가자 명부를 바꾸는 방법, 제안자를 고르는 규칙, 거래 검증과 상태 실행 절차는 프로토콜마다 다르다."
    documentFlow
    canvasClassName="min-w-0 wrap-anywhere p-3 sm:p-6"
  >
    <div id={scenes.playbackId} tabIndex={0} onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:ring-2 focus-visible:ring-primary" aria-label="합의 계열별 요청 처리 장면 탐색기">
      <div data-viz-live-only className="space-y-4">
        <div data-viz-scene-stage>
          <StableSceneStack
            active={scenes.active}
            scenes={TRACE_LABELS.map((heading, active) => (
              <div key={heading} className="space-y-4">
                <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
                  {TRACE_LABELS.map((label, index) => <div key={label} className={`border px-1 py-2 text-center text-xs font-black transition-colors duration-300 ${index === active ? "border-primary bg-primary/10" : index < active ? "border-foreground/30 bg-background" : "border-border bg-background text-muted-foreground"}`}>{index + 1}. {label}</div>)}
                </div>
                <div className="border border-border bg-background p-4">
                  <p className="text-xs font-black text-primary">장면 {active + 1} / {TRACE_LABELS.length}</p>
                  <h4 className="mt-2 break-keep text-base font-black leading-6">{TRACE_HEADINGS[active]}</h4>
                  <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">{TRACE_DETAILS[active]}</p>
                </div>
                <div className="space-y-3">
                  {TRACE_FAMILIES.map((family) => <div key={family.name} className="border border-border bg-background p-4">
                    <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:items-start">
                      <div>
                        <h5 className="text-xs font-black">{family.name}</h5>
                        <p className="mt-1 break-keep text-xs leading-4 text-muted-foreground">{family.influence}</p>
                      </div>
                      <div className="min-w-0">
                        <div className="relative h-1.5 bg-border/60" aria-label={`${family.name} 진행 ${active + 1}/${TRACE_LABELS.length}`}>
                          <span className="absolute inset-y-0 left-0 bg-primary transition-[width] duration-500" style={{ width: `${((active + 1) / TRACE_LABELS.length) * 100}%` }} />
                          <span className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 border border-primary bg-background transition-[left] duration-500" style={{ left: `${((active + 0.5) / TRACE_LABELS.length) * 100}%` }} />
                        </div>
                        <div className="mt-3 grid min-w-0 grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-2">
                          <div className="border-l-2 border-primary pl-2"><p className="text-xs font-bold text-muted-foreground">현재 상태</p><p className="mt-1 break-keep text-xs font-black">{family.states[active]}</p></div>
                          <div className="border-l border-border pl-2"><p className="text-xs font-bold text-muted-foreground">확인할 증거</p><p className="mt-1 break-keep text-xs font-semibold">{family.evidence[active]}</p></div>
                        </div>
                      </div>
                    </div>
                  </div>)}
                </div>
              </div>
            ))}
          />
        </div>
        <AnimatedSceneControls {...scenes} labels={TRACE_LABELS} controlLabels={TRACE_LABELS} playLabel="네 경로 재생" compact />
      </div>
      <StaticSceneList labels={TRACE_LABELS} notes={TRACE_NOTES} />
    </div>
  </VizFrame>;
}

const FAULT_LABELS = ["정상", "분리", "분리 중", "연결 복구", "다시 완료"] as const;
const FAULT_HEADINGS = [
  "모든 참가자가 같은 네트워크 상태를 본다",
  "통신이 끊겨 두 집단으로 나뉜다",
  "같은 통신 단절에도 네 방식의 진행 상태가 다르다",
  "다시 연결돼도 곧바로 같은 기록을 보지는 않는다",
  "복구 여부를 각 방식의 기록으로 확인한다",
] as const;

const FAULT_STATES = [
  { classical: ["표를 전달할 수 있음", "정상적으로 정족수 인증서 생성"], dag: ["거래 묶음과 꼭짓점 전달", "자료 전달과 순서 결정 모두 진행"], pow: ["한 체인의 끝을 공유", "같은 갈래에서 누적 작업량 증가"], sampling: ["표본이 전체 상태를 반영", "선호에 대한 신뢰도 증가"] },
  { classical: ["양쪽의 quorum power를 계산", "quorum 없는 쪽은 정지"], dag: ["각 side에서 vertex가 생길 수 있음", "anchor quorum은 별도"], pow: ["양쪽에서 block을 만들 수 있음", "두 branch가 동시에 자람"], sampling: ["표본 pool이 편향될 수 있음", "독립성·adversary 전제 점검"] },
  { classical: ["정족수 미달로 결정 보류", "멈춰도 안전성 실패로 단정할 수 없음"], dag: ["자료 인증서와 순서 결정이 갈릴 수 있음", "자료 인증서만으로 확정 판정 불가"], pow: ["양쪽에서 보는 체인의 끝이 다름", "확인 깊이가 얕은 기록은 바뀔 수 있음"], sampling: ["노드마다 다른 신뢰도", "오류 한계는 설정에 따라 다름"] },
  { classical: ["시간 초과 뒤 새 리더와 상태 동기화", "오래된 표 거부"], dag: ["빠진 꼭짓점과 거래 자료 요청", "앵커와 순서 재계산"], pow: ["두 갈래의 누적 작업량 비교", "작업량이 적은 갈래를 되돌림"], sampling: ["반복 조사로 선호가 다시 모임", "구현별 충돌 처리 확인"] },
  { classical: ["새 확정 인증서", "상태 루트와 사용자 응답 확인"], dag: ["같은 순서로 정해진 앞 구간", "거래 자료를 반영한 영수증 확인"], pow: ["선택한 체인과 새 확인 깊이", "재구성으로 빠진 요청 재확인"], sampling: ["개별 노드의 결정과 네트워크 상태", "설정값과 실제로 관측한 오류 구분"] },
] as const;

const FAULT_NOTES = FAULT_LABELS.map((label, index) => `${label}. ${FAULT_HEADINGS[index]}. 전통적 BFT, DAG-BFT, 나카모토 PoW, 표본 조사 방식의 중간 상태와 복구 기록을 따로 확인한다.`);
const FAULT_FAMILIES = [["classical", "전통적 BFT"], ["dag", "DAG-BFT"], ["pow", "나카모토 PoW"], ["sampling", "표본 조사"]] as const;

export function ConsensusFaultTraceViz() {
  const scenes = useAnimatedScenes(FAULT_LABELS.length, 7600, { loop: false });

  return <VizFrame
    eyebrow="같은 통신 단절 · 서로 다른 복구 기록"
    title="결정이 멈춘 경우와 갈래가 나뉘거나 표본이 치우친 경우를 구분한다"
    description="통신이 끊긴 동안 어떤 기록이 남았는지 보고, 다시 연결되면 어느 기록을 대조할지 찾는다."
    note="네 방식에 공통으로 물을 질문을 보여 준다. 정족수, 채굴·표본 조사 설정과 되돌리기 규칙은 각 프로토콜에서 따로 확인한다."
    documentFlow
    canvasClassName="min-w-0 wrap-anywhere p-3 sm:p-6"
  >
    <div id={scenes.playbackId} tabIndex={0} onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:ring-2 focus-visible:ring-primary" aria-label="합의 계열별 통신 단절과 복구 장면 탐색기">
      <div data-viz-live-only className="space-y-4">
        <div data-viz-scene-stage>
          <StableSceneStack
            active={scenes.active}
            scenes={FAULT_LABELS.map((heading, active) => (
              <div key={heading} className="space-y-4">
                <div className="grid grid-cols-2 gap-1.5 min-[440px]:grid-cols-5">
                  {FAULT_LABELS.map((label, index) => <div key={label} className={`border px-1 py-2 text-center text-xs font-black ${index === active ? "border-primary bg-primary/10" : index < active ? "border-foreground/30 bg-background" : "border-border bg-background text-muted-foreground"}`}>{index + 1}. {label}</div>)}
                </div>
                <div className="border border-border bg-background p-4">
                  <p className="text-xs font-black text-primary">장면 {active + 1} / {FAULT_LABELS.length}</p>
                  <h4 className="mt-2 break-keep text-base font-black leading-6">{FAULT_HEADINGS[active]}</h4>
                  <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center text-xs font-black">
                    <div className="border border-border py-3">구역 A</div>
                    <div className={`h-px w-8 ${active === 0 || active >= 3 ? "bg-primary" : "border-t border-dashed border-destructive"}`} />
                    <div className="border border-border py-3">구역 B</div>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {FAULT_FAMILIES.map(([key, label]) => {
                    const lines = FAULT_STATES[active][key];
                    return <div key={key} className="border border-border bg-background p-4">
                      <h5 className="text-xs font-black">{label}</h5>
                      <p className="mt-3 border-l-2 border-primary pl-3 text-xs font-semibold leading-5">{lines[0]}</p>
                      <p className="mt-2 break-keep pl-3 text-xs leading-5 text-muted-foreground">{lines[1]}</p>
                    </div>;
                  })}
                </div>
              </div>
            ))}
          />
        </div>
        <AnimatedSceneControls {...scenes} labels={FAULT_LABELS} controlLabels={FAULT_LABELS} playLabel="분리와 복구 재생" compact />
      </div>
      <StaticSceneList labels={FAULT_LABELS} notes={FAULT_NOTES} />
    </div>
  </VizFrame>;
}

const LATENCY_CASES = [
  { name: "후보 A", values: [10, 120, 80, 30], labels: ["묶음 대기 10", "자료 전달 120", "순서 결정 80", "실행 30"], note: "자료 전달이 가장 오래 걸린다." },
  { name: "후보 B", values: [60, 50, 120, 10], labels: ["묶음 대기 60", "자료 전달 50", "순서 결정 120", "실행 10"], note: "묶음 대기와 순서 결정이 길다." },
] as const;
const LATENCY_COLORS = ["bg-primary", "bg-foreground/75", "bg-primary/45", "bg-muted-foreground/45"] as const;

export function ConsensusLatencyPathViz() {
  return <VizFrame
    eyebrow="같은 240ms · 다른 병목"
    title="같은 240ms를 기다려도 오래 걸리는 구간은 다르다"
    description="사용자 위치와 전송할 자료가 같다고 가정한 예시다. 네 구간을 하나씩 순서대로 처리할 때의 시간을 비교한다."
    note="자료 전달과 순서 결정이 겹치면 실제로 기다린 시간만 센다. 대기열과 확정 정책에 따른 대기, 오래 걸린 요청들의 백분위수도 따로 기록한다."
    documentFlow
    canvasClassName="p-4 sm:p-6"
  >
    <div className="space-y-6">
      {LATENCY_CASES.map((candidate) => {
        const total = candidate.values.reduce((sum, value) => sum + value, 0);
        return <div key={candidate.name} className="border border-border bg-background p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div><h4 className="text-xs font-black">{candidate.name}</h4><p className="mt-1 text-xs text-muted-foreground">{candidate.note}</p></div>
            <strong className="font-mono text-sm">{total}ms</strong>
          </div>
          <div className="mt-4 flex h-5 w-full border border-border" aria-hidden="true">
            {candidate.values.map((value, index) => <div key={candidate.labels[index]} className={LATENCY_COLORS[index]} style={{ width: `${(value / total) * 100}%` }} />)}
          </div>
              <ol className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                {candidate.labels.map((label, index) => (
                  <li key={label} className="flex min-w-0 items-center gap-2">
                    <span aria-hidden="true" className={`size-3 shrink-0 ${LATENCY_COLORS[index]}`} />
                    <span>{label}ms</span>
                  </li>
                ))}
              </ol>
        </div>;
      })}
      <div className="grid grid-cols-1 gap-px bg-border p-px text-center text-xs sm:grid-cols-2">
        <div className="bg-background p-3"><p className="text-xs text-muted-foreground">A에서 먼저 볼 곳</p><strong className="mt-1 block">자료 전파와 저장, 한 번에 보낼 노드 수</strong></div>
        <div className="bg-background p-3"><p className="text-xs text-muted-foreground">B에서 먼저 볼 곳</p><strong className="mt-1 block">묶음 대기와 통신 단계, 응답 제한 시간</strong></div>
      </div>
    </div>
  </VizFrame>;
}

const SELECTION_STEPS = [
  ["1", "영향력", "누가 표와 작업량, 표본 응답을 내고 여러 신원으로 얻는 영향력을 어떻게 제한할까?"],
  ["2", "장애", "노드 종료, 비잔틴 장애, 통신 단절 중 무엇을 견뎌야 할까?"],
  ["3", "완료", "인증서와 확인 깊이, 개별 노드의 결정 중 무엇을 사용자에게 약속할까?"],
  ["4", "실험", "같은 자료·부하·장애에서 충돌하는 결정이 0건이어야 지연 시간, 비용과 복구 시간을 잰다."],
] as const;

export function ConsensusSelectionFlowViz() {
  return <VizFrame
    eyebrow="선택 순서"
    title="성능을 비교하려면 먼저 네 가지를 정한다"
    description="앞 질문의 답에 따라 뒤에서 비교할 후보와 측정 지표가 달라진다."
    documentFlow
    canvasClassName="p-4 sm:p-6"
  >
    <div className="grid grid-cols-1 gap-3">
      {SELECTION_STEPS.map(([n, title, detail], index) => <div key={n} className="grid min-w-0 grid-cols-[2.5rem_minmax(0,1fr)] border border-border bg-background">
        <div className={`flex items-center justify-center font-mono text-xs font-black ${index === 3 ? "bg-primary text-primary-foreground" : "border-r border-border text-primary"}`}>{n.padStart(2, "0")}</div>
        <div className="min-w-0 p-3 sm:grid sm:grid-cols-[5rem_minmax(0,1fr)] sm:items-center sm:gap-3">
          <strong className="text-xs">{title}</strong>
          <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground sm:mt-0">{detail}</p>
        </div>
      </div>)}
    </div>
  </VizFrame>;
}
