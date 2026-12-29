import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import ResponsiveVizTable from "@/components/viz/ResponsiveVizTable";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const COMMIT_LABELS = ["제안", "첫 참조", "지지 정족수", "인증", "인증서 정족수", "직접 확정"] as const;

const COMMIT_SCENES = [
  { title: "r라운드에서 리더가 거래를 담은 블록 L을 제안한다", detail: "L은 작성자 서명과 부모 정족수 검증을 통과했다. 아직 다른 검증자의 지지는 없다.", proposal: "L · 제안됨", support: "0/3", certificates: "0/3", result: "미결정" },
  { title: "r+1의 A 블록이 이 자리에서 L을 처음 지지한다", detail: "이 부모 참조 하나가 한 작성자의 표다. A가 만든 블록을 더 받아도 A의 투표권은 한 번만 센다.", proposal: "L · 제안됨", support: "A = 1/3", certificates: "0/3", result: "미결정" },
  { title: "r+1에서 A·B·C가 처음 지지한 블록이 L이므로 첫 정족수가 된다", detail: "네 명의 투표권이 같은 예에서 n=4, f=1이므로 2f+1=3명이 필요하다.", proposal: "L · 제안됨", support: "A·B·C = 3/3", certificates: "0/3", result: "L 인증 가능" },
  { title: "지지표 3개로 L을 인증해도 아직 직접 확정할 수 없다", detail: "첫 번째 정족수는 같은 자리에서 충돌하는 블록까지 인증되는 일을 막는다. 다음 라운드의 확인이 더 필요하다.", proposal: "L · 인증됨", support: "3/3 · 통과", certificates: "0/3", result: "첫 문턱 통과" },
  { title: "r+2의 A·B·C가 각각 L의 지지 정족수를 인과적 과거에 담는다", detail: "서로 다른 작성자가 만든 이 세 블록 자체가 L에 대한 인증서 역할을 한다.", proposal: "L · 인증됨", support: "3/3", certificates: "A·B·C = 3/3", result: "직접 확정 가능" },
  { title: "인증서 블록 3개를 확인하고 L을 직접 확정한다", detail: "제안, 지지와 인증, 인증서 확인에 이르는 동안 메시지 지연 세 번을 거쳤다. 이제 L의 자리를 확정(commit)으로 표시한다.", proposal: "L · 직접 확정", support: "3/3", certificates: "3/3 · 통과", result: "commit L" },
] as const;

const COMMIT_NOTES = COMMIT_LABELS.map((label, index) => `${label}. ${COMMIT_SCENES[index].title} ${COMMIT_SCENES[index].detail}`);

function EvidenceNode({ label, value, active, complete }: { label: string; value: string; active?: boolean; complete?: boolean }) {
  return (
    <div className={`min-w-0 border p-3 ${active ? "border-primary bg-primary text-primary-foreground" : complete ? "border-primary bg-primary/10" : "border-border bg-background"}`}>
      <p className={`text-[9px] font-black ${active ? "text-primary-foreground/75" : "text-muted-foreground"}`}>{label}</p>
      <p className="mt-1 break-keep text-xs font-black leading-5">{value}</p>
    </div>
  );
}

function FlowArrow() {
  return (
    <div aria-hidden="true" className="flex h-7 items-center justify-center text-lg font-black text-primary sm:h-auto sm:w-8 sm:shrink-0">
      <span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span>
    </div>
  );
}

export function MysticetiCommitTraceViz() {
  const scenes = useAnimatedScenes(COMMIT_SCENES.length, 6500, { loop: false });
  const scene = COMMIT_SCENES[scenes.active];
  const supportCount = Math.min(3, scenes.active === 0 ? 0 : scenes.active === 1 ? 1 : 3);
  const certificateCount = scenes.active >= 4 ? 3 : 0;

  return (
    <VizFrame
      eyebrow="설명용 동일 투표권 · n=4 · f=1 · Q=3"
      title="한 블록을 확정하려면 지지 정족수와 인증서 정족수가 모두 필요하다"
      description="제안 L을 직접 확정하기까지 두 정족수가 어떻게 모이는지 여섯 장면으로 살펴본다."
      note="블록이 이미 검증을 통과했다고 가정한다. 실제 구현은 서로 다른 작성자들의 투표권을 합산한다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="Mysticeti 제안 블록이 두 정족수를 거쳐 직접 확정되는 여섯 단계" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <div data-viz-scene-stage className="min-h-[45rem] sm:min-h-[22rem]">
          <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {COMMIT_LABELS[scenes.active]}</p>
          <h4 className="mt-2 min-h-14 break-keep text-base font-black leading-7">{scene.title}</h4>
          <p className="mt-1 min-h-16 text-xs font-semibold leading-6 text-muted-foreground sm:min-h-12">{scene.detail}</p>

          <div className="mt-4 flex flex-col sm:flex-row sm:items-stretch">
            <div className={`flex-1 border-2 p-4 ${scenes.active === 0 ? "border-primary bg-primary text-primary-foreground" : "border-primary bg-primary/10"}`}>
              <p className="text-[9px] font-black opacity-70">라운드 r · 제안</p>
              <p className="mt-2 text-lg font-black">L</p>
              <p className="mt-1 text-[10px] font-semibold">서명 블록 · 거래 포함</p>
            </div>
            <FlowArrow />
            <div className={`flex-[1.35] border-2 p-4 ${scenes.active >= 1 && scenes.active <= 3 ? "border-primary bg-primary/10" : supportCount === 3 ? "border-primary bg-primary/5" : "border-border bg-background"}`}>
              <p className="text-[9px] font-black text-muted-foreground">라운드 r+1 · 첫 지지</p>
              <div className="mt-3 grid grid-cols-4 gap-1">
                {["A", "B", "C", "D"].map((author, index) => <span key={author} className={`border py-2 text-center text-[10px] font-black ${index < supportCount ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`}>{author}</span>)}
              </div>
              <p className="mt-2 text-[10px] font-semibold">{supportCount}/3 · {supportCount === 3 ? "L 인증" : "정족수 대기"}</p>
            </div>
            <FlowArrow />
            <div className={`flex-[1.35] border-2 p-4 ${scenes.active >= 4 ? "border-primary bg-primary/10" : "border-border bg-background"}`}>
              <p className="text-[9px] font-black text-muted-foreground">라운드 r+2 · 인증서 블록</p>
              <div className="mt-3 grid grid-cols-4 gap-1">
                {["A", "B", "C", "D"].map((author, index) => <span key={author} className={`border py-2 text-center text-[10px] font-black ${index < certificateCount ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`}>{author}</span>)}
              </div>
              <p className="mt-2 text-[10px] font-semibold">{certificateCount}/3 · {certificateCount === 3 ? "직접 확정 가능" : "아직 없음"}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <EvidenceNode label="제안 상태" value={scene.proposal} complete={scenes.active > 0} />
            <EvidenceNode label="첫 지지" value={scene.support} complete={supportCount === 3} />
            <EvidenceNode label="인증서 블록" value={scene.certificates} complete={certificateCount === 3} />
            <EvidenceNode label="현재 결론" value={scene.result} active={scenes.active === 5} />
          </div>
        </div>
        <AnimatedSceneControls {...scenes} labels={COMMIT_LABELS} controlLabels={COMMIT_LABELS} playLabel="Mysticeti 직접 확정 과정 재생" />
      </div>
      <StaticSceneList labels={COMMIT_LABELS} notes={COMMIT_NOTES} />
    </VizFrame>
  );
}

const DECISION_LABELS = ["L3 미결정", "L4 확정", "앞에서 검사", "출력 중지", "L3 간접 결정", "출력 재개"] as const;

const DECISION_SCENES = [
  { code: "status[L3] = try_direct_decide(L3)", heading: "L3은 확정과 건너뛰기에 모두 증거가 부족해 미결정으로 남는다", detail: "증거가 부족하더라도 임의로 건너뛰지 않는다.", statuses: ["commit L1", "skip L2", "undecided L3", "대기 L4"], output: "L1 · L2" },
  { code: "status[L4] = try_direct_decide(L4)", heading: "뒤에 온 L4는 인증서 정족수를 채워 직접 확정된다", detail: "계산을 마쳐 L4를 결정했어도 앞선 L3은 여전히 미결정이다.", statuses: ["commit L1", "skip L2", "undecided L3", "commit L4"], output: "L1 · L2" },
  { code: "for status in oldest_first(statuses):", heading: "가장 오래된 L1부터 결정 결과를 차례로 확인한다", detail: "최근 자리부터 계산한 결과를 외부로 내보낼 때는 오래된 자리부터 다시 읽는다.", statuses: ["commit L1", "skip L2", "undecided L3", "commit L4"], output: "L1 · L2" },
  { code: "if status == UNDECIDED: break", heading: "L3에서 멈추므로 뒤에 확정한 L4도 아직 외부로 내보내지 않는다", detail: "나중에 L3에 관한 결정을 이미 공개한 순서 앞에 끼워 넣어야 하는 상황을 막는다.", statuses: ["commit L1", "skip L2", "undecided L3", "commit L4 · 보류"], output: "L1 · L2 · 여기서 정지" },
  { code: "status[L3] = decide_from_anchor(L4, L3)", heading: "확정된 앵커 L4에 L3의 인증 경로가 있어 L3을 간접 확정한다", detail: "규칙상 인증 경로가 없다는 증거를 얻었다면 L3을 간접적으로 건너뛴다.", statuses: ["commit L1", "skip L2", "commit L3", "commit L4"], output: "L1 · L2 · L3 · L4" },
  { code: "emit(linearize_unseen_ancestors(L1..L4))", heading: "연속된 결정 구간에서는 아직 출력하지 않은 인과적 조상만 차례로 내보낸다", detail: "건너뛴 L2는 비워 두고 확정한 L1·L3·L4의 하위 DAG를 안정된 순서로 한 번씩 내보낸다.", statuses: ["commit L1", "skip L2", "commit L3", "commit L4"], output: "L1 과거→L1→L3 과거→L3→L4 나머지→L4" },
] as const;

const DECISION_NOTES = DECISION_LABELS.map((label, index) => `${label}. ${DECISION_SCENES[index].heading} ${DECISION_SCENES[index].detail}`);

export function MysticetiDecisionPseudocodeViz() {
  const scenes = useAnimatedScenes(DECISION_SCENES.length, 6800, { loop: false });
  const scene = DECISION_SCENES[scenes.active];
  return (
    <VizFrame
      eyebrow="UniversalCommitter 의사코드 · 상태와 함께 읽기"
      title="뒤에 확정한 블록이 있어도 앞선 미결정 자리에서 출력을 멈춘다"
      description="L3이 미결정이고 L4가 직접 확정됐을 때 어떻게 L3의 결정을 얻어 다시 출력하는지 살펴본다."
      note="의사코드의 함수 이름은 논문과 고정한 구현에서 맡은 역할을 설명하기 위해 붙였다. 실제 구현은 여러 결정 처리기(committer)와 투표권, ProtocolConfig를 함께 쓴다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="Mysticeti 미결정 장벽과 간접 결정을 실행하는 의사코드 여섯 단계" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <div data-viz-scene-stage className="min-h-[36rem] space-y-4 sm:min-h-[26rem]">
          <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
            {DECISION_LABELS.map((label, index) => <div key={label} className={`border px-1 py-2 text-center text-[9px] font-black ${index === scenes.active ? "border-primary bg-primary/10" : index < scenes.active ? "border-foreground/30 bg-background" : "border-border bg-background text-muted-foreground"}`}>{index + 1}. {label}</div>)}
          </div>
          <div className="border border-border bg-foreground p-4 text-background">
            <p className="text-[10px] font-black text-primary-foreground/70">실행 중인 의사코드 · {scenes.active + 1}/{DECISION_SCENES.length}</p>
            <code className="mt-2 block break-words font-mono text-[11px] font-bold leading-6 sm:text-sm">{scene.code}</code>
          </div>
          <div className="border border-border bg-background p-4">
            <h4 className="break-keep text-base font-black leading-7">{scene.heading}</h4>
            <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">{scene.detail}</p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {scene.statuses.map((status, index) => {
              const blocked = status.includes("undecided") || status.includes("보류");
              const committed = status.includes("commit") && !status.includes("보류");
              return <div key={`${index}-${status}`} className={`min-w-0 border p-3 ${blocked ? "border-destructive bg-destructive/10" : committed ? "border-primary bg-primary/10" : "border-border bg-background"}`}><p className="text-[9px] font-bold text-muted-foreground">L{index + 1}</p><p className="mt-1 break-keep text-xs font-black leading-5">{status.replace(` L${index + 1}`, "")}</p></div>;
            })}
          </div>
          <div className="border border-primary bg-primary/10 p-4">
            <p className="text-[9px] font-black text-primary">지금 외부에 알릴 수 있는 순서</p>
            <p className="mt-1 break-keep text-xs font-black leading-6">{scene.output}</p>
          </div>
        </div>
        <AnimatedSceneControls {...scenes} labels={DECISION_LABELS} controlLabels={DECISION_LABELS} playLabel="Mysticeti 결정 절차 재생" compact />
      </div>
      <StaticSceneList labels={DECISION_LABELS} notes={DECISION_NOTES} />
    </VizFrame>
  );
}

const EVIDENCE_ROWS = [
  ["서명 블록 수신", "서명과 시기, 라운드와 부모 정족수", "이 블록을 DAG 입력으로 받아도 됨", "리더 확정"],
  ["리더 자리 결정", "확정 또는 건너뛰기를 뒷받침하는 정족수 증거", "연속 결정 구간 안에서 순서를 정할 수 있음", "거래 실행 성공"],
  ["하위 DAG 출력", "확정한 리더와 아직 출력하지 않은 인과적 조상", "다음 처리 단계에서 사용할 안정된 블록 순서", "애플리케이션 상태 반영"],
  ["빠른 실행 결과", "거래 표·충돌 배제·실행 결과", "해당 빠른 경로의 실행 응답", "합의 체크포인트 인증"],
  ["체크포인트 인증", "정족수가 확인한 실행 효과와 체크포인트", "문서가 정의한 정산 최종성의 근거", "모든 외부 시스템의 부수 효과"],
] as const;

export function MysticetiEvidenceBoundaryViz() {
  return (
    <VizFrame eyebrow="같은 거래도 단계마다 완료 여부를 확인한다" title="어느 증거를 확인했는지에 따라 내릴 수 있는 결론이 다르다" description="블록 수신과 합의 순서, 실행과 체크포인트의 증거를 따로 살핀다." documentFlow canvasClassName="p-0">
      <ResponsiveVizTable columns={["관찰한 상태", "필요한 증거", "여기까지 말할 수 있음", "아직 말할 수 없음"]} rows={EVIDENCE_ROWS} desktopMinWidthClassName="min-w-[960px]" />
    </VizFrame>
  );
}
