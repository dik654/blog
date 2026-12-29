import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import ResponsiveVizTable from "@/components/viz/ResponsiveVizTable";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const TRACE_LABELS = ["묶음 생성", "바이트 저장", "헤더 생성", "헤더 투표", "인증서 생성", "누락 복구"] as const;

const TRACE_STATES = [
  {
    title: "A의 작업자가 거래 T1을 묶음 d7에 넣고 해시를 구한다.",
    action: "A의 작업자 저장소에 원문의 바이트와 요약값 d7이 생긴다.",
    evidence: "지금은 A가 d7을 받았다는 기록만 남아 있다.",
    pending: "다른 검증자도 d7을 보관한다는 증거는 아직 없다.",
  },
  {
    title: "A의 작업자는 같은 번호를 쓰는 동료 작업자들에게 d7의 바이트를 보낸다.",
    action: "저장을 확인한 A·B·C의 투표권이 정족수를 채우면 A의 대표에게 (d7, worker 0)을 알린다.",
    evidence: "묶음을 퍼뜨리고 저장을 확인했다.",
    pending: "대표의 헤더와 가용성 인증서는 아직 없다.",
  },
  {
    title: "A의 대표가 d7의 위치와 직전 라운드의 인증서를 헤더 H8에 넣는다.",
    action: "H8은 시기와 라운드, 작성자, 원문 위치 {(d7, w0)}, 부모를 한 요약값으로 묶는다.",
    evidence: "A가 서명한 헤더가 생겼다.",
    pending: "작성자의 서명 하나로는 정족수를 채운 인증서를 만들 수 없다.",
  },
  {
    title: "다른 대표들이 부모 인증서와 d7이 각자의 저장소에 있는지 확인한다.",
    action: "검증을 마친 B와 C는 같은 H8의 요약값을 가리키는 표에 서명해 A에게 보낸다.",
    evidence: "A·B·C가 보낸 서로 다른 유효한 표가 모였다.",
    pending: "같은 작성자가 같은 라운드에 보낸 다른 헤더에 두 번째 표를 보내서는 안 된다.",
  },
  {
    title: "A의 대표는 정족수를 채운 표를 집계해 Cert(H8)을 만든다.",
    action: "인증서에는 H8과 서명자 비트맵, 집계 서명이 담긴다. DAG에서는 이 인증서를 작은 꼭짓점 하나로 참조한다.",
    evidence: "정상 검증자 f+1명 이상이 H8과 d7을 확인했으므로 나중에 원문을 되찾을 근거가 생긴다.",
    pending: "인증서만으로는 d7의 실행 순서를 정하거나 실행 성공을 확인할 수 없다.",
  },
  {
    title: "검증자 D는 Cert(H8)을 받았지만 d7의 바이트가 없다고 하자.",
    action: "D는 인증서와 부모를 검증하고 (d7, worker 0)을 따라 바이트를 받아 해시를 다시 계산한다.",
    evidence: "요약값이 일치하면 순서를 정하는 계층에 d7을 넘길 수 있다.",
    pending: "끝내 바이트를 찾지 못하면 실행 결과를 추측하지 않고 여기서 멈춘다.",
  },
] as const;

const TRACE_NOTES = TRACE_STATES.map((state) => `${state.title} ${state.action} ${state.evidence} ${state.pending}`);

function activeClass(active: boolean, complete = false) {
  if (active) return "border-primary bg-primary text-primary-foreground";
  if (complete) return "border-primary/45 bg-primary/10 text-foreground";
  return "border-border bg-background text-muted-foreground";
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

function ValidatorLane({ name, active, scene }: { name: "A" | "B" | "C" | "D"; active: boolean; scene: number }) {
  const index = ["A", "B", "C", "D"].indexOf(name);
  const workerHasBytes = scene === 0 ? name === "A" : scene >= 1 && (name !== "D" || scene >= 5);
  const primaryVoted = scene >= 3 && index <= 2;

  return (
    <div className={`min-w-0 border p-2 transition-colors duration-200 ${activeClass(active)}`}>
      <div className="flex items-center justify-between gap-1">
        <span className="text-[10px] font-black">검증자 {name}</span>
        <span className={`h-2 w-2 rounded-full ${active ? "bg-primary-foreground" : workerHasBytes ? "bg-primary" : "bg-border"}`} />
      </div>
      <div className={`mt-2 border px-1.5 py-2 text-center text-[9px] font-bold leading-4 ${workerHasBytes ? "border-current/40" : "border-border/50 opacity-40"}`}>
        Worker {name}0<br />{workerHasBytes ? "d7 저장" : "d7 없음"}
      </div>
      <div className={`mt-1 border px-1.5 py-2 text-center text-[9px] font-bold leading-4 ${primaryVoted ? "border-current/40" : "border-border/50"}`}>
        Primary {name}<br />{primaryVoted ? "H8 vote" : name === "A" && scene >= 2 ? "H8 작성" : "대기"}
      </div>
    </div>
  );
}

export function NarwhalBatchTraceViz() {
  const scenes = useAnimatedScenes(TRACE_LABELS.length, 6000, { loop: false });
  const state = TRACE_STATES[scenes.active];

  return (
    <VizFrame
      eyebrow="거래 묶음 하나 · n=4, f=1"
      title="d7을 보관한 뒤 H8을 인증하고 D가 원문을 되찾는다"
      note="Narwhal v4와 보관된 커밋 e67f915를 근거로 삼았다. 현재 Sui의 합의 구현을 설명하는 그림은 아니다."
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        tabIndex={0}
        role="group"
        aria-label="Narwhal에서 묶음 d7을 저장하고 헤더를 인증하는 여섯 단계"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage className="min-h-[715px] sm:min-h-[520px]">
          <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {TRACE_LABELS[scenes.active]}</p>
          <h4 className="mt-2 min-h-14 break-keep text-base font-bold leading-7">{state.title}</h4>

          <div className="mt-3 grid grid-cols-4 gap-1.5">
            {(["A", "B", "C", "D"] as const).map((name, index) => (
              <ValidatorLane
                key={name}
                name={name}
                scene={scenes.active}
                active={
                  (scenes.active === 0 && name === "A") ||
                  (scenes.active === 1 && index <= 2) ||
                  (scenes.active === 2 && name === "A") ||
                  (scenes.active === 3 && index <= 2) ||
                  (scenes.active === 5 && (name === "B" || name === "D"))
                }
              />
            ))}
          </div>

          <div className="mt-2 grid grid-cols-3 gap-1.5 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-stretch sm:gap-2">
            <div className={activeClass(scenes.active <= 1, scenes.active > 1) + " border p-2.5"}>
              <p className="text-[9px] font-black">DATA PLANE</p>
              <p className="mt-1 break-keep text-[9px] font-bold leading-4 sm:text-[11px] sm:leading-5">d7 원문 · 해시 · 작업자 0</p>
            </div>
            <span className="hidden self-center text-center text-xs font-black text-muted-foreground sm:block">→</span>
            <div className={activeClass(scenes.active === 2 || scenes.active === 3, scenes.active > 3) + " border p-2.5"}>
              <p className="text-[9px] font-black">HEADER H8</p>
              <p className="mt-1 break-keep text-[9px] font-bold leading-4 sm:text-[11px] sm:leading-5">e7 · r8 · A · d7→w0 · parents</p>
            </div>
            <span className="hidden self-center text-center text-xs font-black text-muted-foreground sm:block">→</span>
            <div className={activeClass(scenes.active === 4, scenes.active > 4) + " border p-2.5"}>
              <p className="text-[9px] font-black">CERT(H8)</p>
              <p className="mt-1 break-keep text-[9px] font-bold leading-4 sm:text-[11px] sm:leading-5">H8 · 서명자 A/B/C · 집계 서명</p>
            </div>
          </div>

          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            <div className="min-w-0 border border-border bg-background p-3">
              <p className="text-[10px] font-semibold text-muted-foreground">지금 일어나는 일</p>
              <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs font-semibold leading-5">{state.action}</p>
            </div>
            <div className="min-w-0 border border-border bg-background p-3">
              <p className="text-[10px] font-semibold text-muted-foreground">새로 생긴 증거</p>
              <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs font-semibold leading-5">{state.evidence}</p>
            </div>
            <div className="min-w-0 border border-border bg-background p-3">
              <p className="text-[10px] font-semibold text-muted-foreground">아직 확정되지 않음</p>
              <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs font-semibold leading-5">{state.pending}</p>
            </div>
          </div>
          <Progress active={scenes.active} />
        </div>
        <AnimatedSceneControls {...scenes} labels={TRACE_LABELS} controlLabels={TRACE_LABELS} playLabel="d7 처리 과정 재생" />
      </div>
      <StaticSceneList labels={TRACE_LABELS} notes={TRACE_NOTES} />
    </VizFrame>
  );
}

const VERIFY_LABELS = ["원문 저장", "저장 정족수", "헤더 작성", "누락 회수", "이중 투표 차단"] as const;

const VERIFY_STATES = [
  {
    title: "작업자는 거래 묶음을 저장하고 원문의 내용으로 묶음을 식별할 요약값을 만든다.",
    code: "digest = hash(batch); store[(digest, worker_id)] = batch",
    input: "T1이 든 d7 원문과 저장 위치인 작업자 0을 확인한다.",
    output: "(d7, worker 0)으로 바이트를 찾아 다시 검증할 수 있다.",
    guard: "한 곳에 저장했다고 다른 곳에서도 받을 수 있거나 헤더가 인증된 것은 아니다.",
  },
  {
    title: "동료 작업자들의 저장 확인을 받아 투표권이 정족수를 채울 때까지 기다린다.",
    code: "if ack_power >= quorum: notify_primary(digest, worker_id)",
    input: "A·B·C처럼 서로 다른 검증자들의 저장 확인과 투표권을 읽는다.",
    output: "대표가 헤더의 원문 위치에 d7의 정보를 넣을 수 있다.",
    guard: "작업자들의 저장 확인과 대표들의 헤더 투표는 각 단계에서 정족수를 채워야 한다.",
  },
  {
    title: "대표는 원문의 위치와 직전 라운드의 부모를 한 요약값으로 묶는다.",
    code: "header = sign(epoch, round, author, payload, parents)",
    input: "시기와 라운드, 작성자와 (d7, w0), 직전 라운드의 인증서를 확인한다.",
    output: "H8에 서명이 붙으면 다른 대표들도 같은 내용을 검증할 수 있다.",
    guard: "작성자 한 명의 서명만으로는 가용성 인증서를 만들지 못한다.",
  },
  {
    title: "부모 인증서나 원문이 없으면 투표를 멈추고 먼저 가져온다.",
    code: "if missing_parents(H8) or missing_payload(H8): suspend_and_fetch(H8)",
    input: "로컬 인증서 저장소와 payload_store[(d7, worker 0)]를 조회한 결과다.",
    output: "가져온 부모와 d7의 요약값을 확인하고 같은 H8을 다시 처리한다.",
    guard: "요약값만 보고 원문이 있다고 간주해 투표하지 않는다.",
  },
  {
    title: "같은 작성자가 같은 라운드에 보낸 다른 요약값에 이미 투표했다면 두 번째 투표는 거부한다.",
    code: "if voted_other(author, round): reject(); else: vote(H8)",
    input: "저장된 이전 표의 작성자와 라운드, 헤더 요약값을 새 H8과 대조한다.",
    output: "검증을 통과한 헤더 하나에만 이 대표의 표가 남는다.",
    guard: "같은 서명자의 중복 표나 충돌하는 두 헤더에 대한 표를 정족수에 함께 세지 않는다.",
  },
] as const;

const VERIFY_NOTES = VERIFY_STATES.map((state) => `${state.title} ${state.output} ${state.guard}`);

export function NarwhalVerificationPseudocodeViz() {
  const scenes = useAnimatedScenes(VERIFY_LABELS.length, 6200, { loop: false });
  const state = VERIFY_STATES[scenes.active];

  return (
    <VizFrame
      eyebrow="검증 절차 · 의사코드와 상태를 함께 읽기"
      title="저장 확인과 헤더 투표에는 각각 정족수가 필요하다"
      description="다섯 장면에서 의사코드가 저장소의 어떤 상태를 읽고 다음에 어떤 동작을 허용하는지 확인한다."
      note="보관된 MystenLabs/narwhal 커밋 e67f915에서 작업자와 대표가 맡은 부분을 의사코드로 줄였다. 현재 Sui의 구현과 같다고 볼 수는 없다."
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="Narwhal에서 저장과 헤더 투표를 검증하는 다섯 단계" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div data-viz-scene-stage className="min-h-[560px] sm:min-h-[410px]">
          <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {VERIFY_LABELS[scenes.active]}</p>
          <h4 className="mt-2 min-h-14 break-keep text-base font-bold leading-7">{state.title}</h4>
          <code className="mt-3 block whitespace-pre-wrap break-words border border-border bg-muted/40 p-3 text-xs font-bold leading-6">{state.code}</code>
          <div className="mt-3 grid gap-px border border-border bg-border p-px sm:grid-cols-3">
            <div className="bg-background p-3"><p className="text-[10px] font-semibold text-muted-foreground">확인하는 입력</p><p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs font-semibold leading-5">{state.input}</p></div>
            <div className="bg-background p-3"><p className="text-[10px] font-semibold text-muted-foreground">새로 생긴 상태</p><p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs font-semibold leading-5">{state.output}</p></div>
            <div className="bg-background p-3"><p className="text-[10px] font-semibold text-muted-foreground">넘지 않는 경계</p><p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs font-semibold leading-5">{state.guard}</p></div>
          </div>
          <div className="mt-4 grid grid-cols-5 gap-1" aria-hidden="true">{VERIFY_LABELS.map((label, index) => <span key={label} className={`h-1.5 ${index <= scenes.active ? "bg-primary" : "bg-border"}`} />)}</div>
        </div>
        <AnimatedSceneControls {...scenes} labels={VERIFY_LABELS} controlLabels={VERIFY_LABELS} playLabel="Narwhal 검증 의사코드 재생" />
      </div>
      <StaticSceneList labels={VERIFY_LABELS} notes={VERIFY_NOTES} />
    </VizFrame>
  );
}

const FAILURE_ROWS = [
  ["부모 인증서 누락", "로컬 저장소에 header.parents가 없음", "인증서를 가져온 뒤 같은 헤더를 다시 처리", "부모가 없는데도 투표"],
  ["묶음 원문 누락", "payload_store[(d7, worker 0)]가 없음", "작업자 0에서 d7을 받아 해시 확인", "요약값만 보고 투표"],
  ["같은 작성자와 라운드의 다른 헤더", "저장한 표와 새 표의 요약값이 다름", "두 번째 투표 거부", "서로 다른 두 헤더에 서명"],
] as const;

export function NarwhalFailureViz() {
  return (
    <VizFrame
      eyebrow="실패 경로"
      title="자료가 빠지면 투표를 보류하고 자료를 받은 뒤 같은 헤더를 다시 처리한다"
      description="보관된 구현의 Core와 Synchronizer에서 헤더 처리를 멈추는 세 가지 대표 조건을 살핀다."
      documentFlow
      canvasClassName="p-0"
    >
      <ResponsiveVizTable
        columns={["멈추는 이유", "확인한 상태", "다음 동작", "금지되는 지름길"]}
        rows={FAILURE_ROWS}
        desktopMinWidthClassName="min-w-[880px]"
      />
    </VizFrame>
  );
}

const STATE_ROWS = [
  ["Received", "작업자 한 곳에서 d7 원문 보관", "로컬 수신", "원격 저장·인증"],
  ["Stored quorum", "저장을 확인한 작업자들의 투표권이 정족수 도달", "대표에게 (d7, w0) 전달", "헤더 인증서"],
  ["Certified", "같은 H8에 보낸 대표들의 표가 정족수 충족", "H8과 d7의 회수 근거", "전체 순서·실행"],
  ["Ordered", "별도 합의가 DAG를 결정적으로 펼침", "d7의 실행 위치", "상태 전이 성공"],
  ["Executed", "중복 제거·검증·상태 전이", "새 상태 루트와 실행 결과", "외부 백업·영구 보존"],
] as const;

export function NarwhalStateViz() {
  return (
    <VizFrame
      eyebrow="상태 경계"
      title="d7의 저장과 인증, 정렬과 실행은 단계마다 끝나는 때가 다르다"
      description="한 단계를 마쳤다는 증거만으로 그다음 단계까지 성공했다고 기록하지 않는다."
      documentFlow
      canvasClassName="p-0"
    >
      <ResponsiveVizTable
        columns={["상태", "근거", "여기까지 보장", "아직 보장하지 않음"]}
        rows={STATE_ROWS}
        desktopMinWidthClassName="min-w-[820px]"
      />
    </VizFrame>
  );
}
