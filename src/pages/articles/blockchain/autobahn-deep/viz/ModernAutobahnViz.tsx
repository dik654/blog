import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import ResponsiveVizTable from "@/components/viz/ResponsiveVizTable";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const TRACE_LABELS = ["거래 묶음 전파", "PoA 인증", "통신 중단 중 축적", "끝점 목록 확정", "빠진 구간 수신", "한 줄로 실행"] as const;

const TRACE_STATES = [
  {
    title: "Alice가 Bob에게 보내는 거래를 묶어 A 차선의 새 칸 A2에 싣는다.",
    now: "복제본 A는 거래 묶음과 차선 위치 2, 앞 칸 A1의 참조를 한 제안에 담아 모든 복제본에 보낸다.",
    evidence: "A2가 A1 다음에 온다는 정보가 거래 원문과 함께 전달되기 시작했다.",
    pending: "아직 제안만 보냈다. 다른 노드가 데이터를 받았다는 증거도 없고 전체 순서도 정해지지 않았다.",
  },
  {
    title: "같은 A2에 서로 다른 노드 f+1곳이 표를 보내면 PoA가 생긴다.",
    now: "n=4, f=1이면 같은 요약값에 서로 다른 두 노드가 투표할 때 자동차 A2가 인증을 받는다.",
    evidence: "투표한 노드 중 적어도 한 곳은 정상이며 A2와 그 앞의 차선 기록을 갖고 있다.",
    pending: "PoA는 데이터를 다시 받을 곳이 있다는 증거다. A2의 전체 순서나 비잔틴 장애로 갈라진 차선에서 어느 쪽을 선택할지는 아직 알 수 없다.",
  },
  {
    title: "합의가 잠시 멈춰도 네 차선은 저마다 가능한 속도로 계속 자란다.",
    now: "A·B·C는 2번 칸까지, D는 3번 칸까지 인증받았다. 주 노드가 합의를 멈춰도 데이터 전파는 별개로 이어진다.",
    evidence: "잠깐 통신이 불안한 동안에도 각 차선에 인증을 마친 거래가 쌓였다.",
    pending: "차선별로 기록이 쌓인 상태다. 각 차선의 어느 끝점까지 한 번에 확정할지는 정하지 않았다.",
  },
  {
    title: "주 노드는 거래를 다시 싣지 않고 네 차선의 끝점 [2,2,2,3]만 제안한다.",
    now: "A2·B2·C2·D3의 요약값과 인증 근거를 담은 짧은 목록(cut) 하나에 합의한다.",
    evidence: "이전 목록 뒤에 쌓인 거래를 어디까지 포함할지 한 번에 정했다.",
    pending: "느린 노드에는 목록이 가리키는 거래 원문 중 일부가 없을 수 있다.",
  },
  {
    title: "각 노드는 갖고 있지 않은 차선의 뒷부분만 병렬로 받는다.",
    now: "이전 목록 [1,1,1,1]과 비교해 A2·B2·C2·D2·D3을 찾고 요약값과 부모 연결을 확인한다.",
    evidence: "이제 각 노드에 확정한 목록과 실제 거래 묶음을 연결하는 뒷부분이 모두 있다.",
    pending: "거래 원문을 모은 뒤 모든 노드가 같은 순서로 실행할 수 있게 정렬해야 한다.",
  },
  {
    title: "모든 노드가 같은 규칙(zipper)으로 새로 받은 뒷부분을 한 줄로 엮어 실행 순서를 정한다.",
    now: "차선과 위치에 따른 규칙을 똑같이 적용한다. 각 차선에서 마지막으로 실행한 위치(watermark)까지는 다시 출력하지 않는다.",
    evidence: "모든 노드에서 A2의 Alice→Bob 거래가 전체 거래 중 같은 자리를 차지한다. 실행 단계에는 딱 한 번만 넘어간다.",
    pending: "합의에 성공한 뒤에도 애플리케이션에서 실행한 결과를 확인해야 한다. 상태 변경 영수증까지 받아야 요청 처리가 끝난다.",
  },
] as const;

const TRACE_NOTES = TRACE_STATES.map((state) => `${state.title} ${state.evidence} ${state.pending}`);

const LANES = [
  { name: "A", cars: ["A0", "A1", "A2"], tip: 2 },
  { name: "B", cars: ["B0", "B1", "B2"], tip: 2 },
  { name: "C", cars: ["C0", "C1", "C2"], tip: 2 },
  { name: "D", cars: ["D0", "D1", "D2", "D3"], tip: 3 },
] as const;

function carVisible(laneIndex: number, carIndex: number, scene: number) {
  if (scene <= 1) return laneIndex === 0 && carIndex <= 2;
  return true;
}

function carActive(laneIndex: number, carIndex: number, scene: number) {
  if (scene <= 1) return laneIndex === 0 && carIndex === 2;
  if (scene === 2 || scene === 3) return carIndex === LANES[laneIndex].tip;
  return carIndex > 1;
}

function LaneTrack({ laneIndex, scene }: { laneIndex: number; scene: number }) {
  const lane = LANES[laneIndex];
  return (
    <div className="grid min-w-0 grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-2">
      <span className="text-center text-xs font-black text-muted-foreground">{lane.name}</span>
      <div className="flex min-w-0 items-center gap-1" aria-label={`${lane.name} 차선`}>
        {lane.cars.map((car, carIndex) => {
          const visible = carVisible(laneIndex, carIndex, scene);
          const active = carActive(laneIndex, carIndex, scene);
          return (
            <div key={car} className="contents">
              {carIndex > 0 ? <span className={`shrink-0 text-[10px] font-black ${visible ? "text-primary" : "text-border"}`} aria-hidden="true">→</span> : null}
              <span
                className={`min-w-0 flex-1 border px-1 py-2 text-center text-[10px] font-bold transition-colors duration-200 ${
                  active && visible
                    ? "border-primary bg-primary text-primary-foreground"
                    : visible
                      ? "border-border bg-background text-foreground"
                      : "border-border/40 bg-muted/20 text-muted-foreground/25"
                }`}
              >
                {car}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function AutobahnLaneCutViz() {
  const scenes = useAnimatedScenes(TRACE_LABELS.length, 6200, { loop: false });
  const state = TRACE_STATES[scenes.active];

  return (
    <VizFrame
      eyebrow="한 거래 묶음 추적 · n=4, f=1"
      title="A2에 실린 거래의 순서를 정하기까지"
      description="합의가 멈춰도 각 차선에서 데이터를 계속 보내면 쌓인 거래를 끝점 목록 하나로 가리킬 수 있다."
      note="화살표는 각 차선 안의 부모 참조를 가리킨다. 이 구조는 차선끼리 직접 참조하는 DAG와 다르다."
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        tabIndex={0}
        role="group"
        aria-label="Autobahn에서 A2 거래 묶음의 전체 순서를 정하는 여섯 단계"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage className="min-h-[772px] sm:min-h-[704px] xl:min-h-[470px]">
          <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {TRACE_LABELS[scenes.active]}</p>
          <h4 className="mt-2 min-h-14 break-keep text-base font-bold leading-7">{state.title}</h4>

          <div className="mt-3 grid gap-3 xl:grid-cols-[1.1fr_.9fr]">
            <div className="min-w-0 border border-border bg-card p-3">
              <div className="space-y-2.5">
                {LANES.map((lane, laneIndex) => <LaneTrack key={lane.name} laneIndex={laneIndex} scene={scenes.active} />)}
              </div>

              <div className={`mt-4 border p-3 transition-colors duration-200 ${scenes.active >= 3 ? "border-primary bg-primary/5" : "border-border bg-muted/20"}`}>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[10px] font-semibold text-muted-foreground">합의로 정한 끝점 목록</p>
                  <p className="text-[10px] font-bold text-primary">이전 목록 [1,1,1,1]</p>
                </div>
                <div className="mt-2 grid grid-cols-4 gap-1">
                  {[2, 2, 2, 3].map((position, index) => (
                    <span key={`${LANES[index].name}-${position}`} className={`border px-1 py-2 text-center text-xs font-black ${scenes.active >= 3 ? "border-primary bg-background text-primary" : "border-border bg-background text-muted-foreground/30"}`}>
                      {LANES[index].name}{position}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-px border border-border bg-border p-px">
              <div className="min-w-0 bg-background p-3"><p className="text-[10px] font-semibold text-muted-foreground">지금 일어나는 일</p><p className="mt-1 break-keep text-xs font-semibold leading-5">{state.now}</p></div>
              <div className="min-w-0 bg-background p-3"><p className="text-[10px] font-semibold text-muted-foreground">새로 확정된 것</p><p className="mt-1 break-keep text-xs font-semibold leading-5">{state.evidence}</p></div>
              <div className="min-w-0 bg-background p-3"><p className="text-[10px] font-semibold text-muted-foreground">아직 확정되지 않은 것</p><p className="mt-1 break-keep text-xs font-semibold leading-5">{state.pending}</p></div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-6 gap-1" aria-hidden="true">
            {TRACE_LABELS.map((label, index) => <span key={label} className={`h-1.5 ${index <= scenes.active ? "bg-primary" : "bg-border"}`} />)}
          </div>
        </div>
        <AnimatedSceneControls {...scenes} labels={TRACE_LABELS} controlLabels={TRACE_LABELS} playLabel="Autobahn 거래 처리 과정 재생" />
      </div>
      <StaticSceneList labels={TRACE_LABELS} notes={TRACE_NOTES} />
    </VizFrame>
  );
}

export function AutobahnCommitViz() {
  const rows = [
    ["car PoA", "f+1", "정상 보유자 최소 한 명", "전체 순서·분기 없음"],
    ["PrepareQC", "2f+1 Prep-Vote", "한 뷰에서 한 목록만 준비", "느린 경로의 확정 전"],
    ["slow CommitQC", "2f+1 Confirm-Ack", "다음 view가 복구할 durable 증거", "거래 원문 실행 완료"],
    ["fast CommitQC", "n Prep-Vote", "통신이 좋은 구간에서 Confirm 생략", "일부 표만 받은 상태"],
    ["Timeout Certificate", "2f+1 Timeout", "다음 view를 여는 ticket", "임의로 새 목록 선택"],
  ] as const;

  return (
    <VizFrame
      eyebrow="증거의 이름이 다른 이유"
      title="각 인증서는 다음 단계에 필요한 사실을 하나씩 증명한다"
      description="PoA, PrepareQC, CommitQC와 TC를 모두 ready 하나로 기록하면 복구할 때 무엇까지 확정했는지 알 수 없다."
      documentFlow
      canvasClassName="p-0"
    >
      <ResponsiveVizTable columns={["증거", "필요한 표", "여기까지 보장", "아직 보장하지 않음"]} rows={rows} desktopMinWidthClassName="min-w-[860px]" />
    </VizFrame>
  );
}
