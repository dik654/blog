import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import ResponsiveVizTable from "@/components/viz/ResponsiveVizTable";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const ROUND_LABELS = ["제안", "1차 투표", "잠금과 2차 투표", "결정", "실패한 라운드"] as const;

const ROUND_STATES = [
  {
    question: "이번 높이에 어떤 블록을 넣을까?",
    action: "0라운드 제안자가 블록 X에 대한 제안과 서명을 보낸다.",
    evidence: "height 120 · round 0 · block X · POLRound -1",
    votes: ["V0 40: X 수신", "V1 30: X 수신", "V2 20: X 수신", "V3 10: 지연"],
    result: "X의 자리는 아직 정해지지 않았다. 각 검증자가 X의 유효성과 자신의 잠금을 살핀다.",
  },
  {
    question: "제안과 내 잠금을 확인한 뒤 어디에 1차 투표할까?",
    action: "잠금이 없는 V0·V1·V2는 X가 유효하다고 판단해 X에 1차 투표를 한다.",
    evidence: "X에 1차 투표한 검증자들의 투표권 합 = 40+30+20 = 90",
    votes: ["V0 40: prevote X", "V1 30: prevote X", "V2 20: prevote X", "V3 10: 미도착"],
    result: "90은 전체 100의 2/3를 넘는다. 이 표 묶음이 X의 잠금 근거(PoLC)가 된다.",
  },
  {
    question: "같은 라운드에서 1차 투표가 2/3를 넘었을까?",
    action: "X의 PoLC를 확인한 검증자는 X에 잠기고 2차 투표를 X에 보낸다.",
    evidence: "PoLC(X, round 0) · lockedBlock=X · lockedRound=0",
    votes: ["V0 40: precommit X", "V1 30: precommit X", "V2 20: precommit X", "V3 10: 지연"],
    result: "각 노드는 아직 2차 투표를 모으고 있다. 기다리는 시간이 끝나도 잠금은 남는다.",
  },
  {
    question: "같은 블록에 보낸 2차 투표가 전체 투표권의 2/3를 넘었을까?",
    action: "X에 2차 투표를 보낸 V0·V1·V2의 투표권 합은 90이다.",
    evidence: "3 × 90 > 2 × 100",
    votes: ["V0 40: X 결정", "V1 30: X 결정", "V2 20: X 결정", "V3 10: 뒤따라감"],
    result: "검증자들은 높이 120의 블록을 X로 확정하고 다음 높이로 넘어간다.",
  },
  {
    question: "반대로 2차 투표가 끝내 2/3를 넘지 못했다면?",
    action: "2차 투표를 기다릴 시간이 끝나면 다음 제안자와 1라운드를 시작한다.",
    evidence: "새 라운드에서도 기존 잠금 블록(lockedBlock)과 라운드(lockedRound) 유지",
    votes: ["V0: round 1", "V1: round 1", "V2: 아직 round 0", "V3: 연결 복구"],
    result: "결정을 못 내렸으므로 다음 라운드에서 다시 시도한다. 이전 잠금을 지우거나 빈 블록을 결정하지 않는다.",
  },
] as const;

const ROUND_NOTES = ROUND_STATES.map((state) => `${state.question} ${state.action} ${state.result}`);

export function TendermintRoundViz() {
  const scenes = useAnimatedScenes(ROUND_LABELS.length, 6200, { loop: false });
  const state = ROUND_STATES[scenes.active];

  return (
    <VizFrame
      eyebrow="블록 한 칸 · 전체 투표권 100"
      title="두 번의 투표로 높이 120의 블록을 X로 정한다"
      description="검증자들은 제안을 받고 1차 투표(prevote)와 잠금, 2차 투표(precommit)를 거쳐 결정을 내린다. 마지막 장면은 2차 투표가 모자랐을 때의 경우다."
      note="이 예에서 투표권은 V0=40, V1=30, V2=20, V3=10이다. 키의 개수만 세면 이런 차이를 놓치므로 서명한 검증자의 투표권을 더한다."
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="Tendermint의 한 라운드와 실패 시 전환을 보여 주는 다섯 장면" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div data-viz-scene-stage className="min-h-[38rem] border-y border-border py-4 sm:min-h-[24rem]">
          <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {ROUND_LABELS[scenes.active]}</p>
          <h4 className="mt-2 break-keep text-base font-bold leading-7">{state.question}</h4>
          <p className="mt-2 break-keep text-sm leading-6">{state.action}</p>
          <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {state.votes.map((vote) => <div key={vote} className="min-w-0 border border-border bg-background p-3 text-xs font-bold leading-5">{vote}</div>)}
          </div>
          <div className="mt-3 grid gap-px bg-border p-px sm:grid-cols-[8rem_minmax(0,1fr)]">
            <strong className="bg-background p-3 text-[10px] text-muted-foreground">지금 가진 근거</strong>
            <p className="min-w-0 break-keep [overflow-wrap:anywhere] bg-background p-3 text-xs font-bold leading-5">{state.evidence}</p>
            <strong className="bg-background p-3 text-[10px] text-muted-foreground">다음 상태</strong>
            <p className="min-w-0 break-keep [overflow-wrap:anywhere] bg-background p-3 text-xs font-bold leading-5">{state.result}</p>
          </div>
        </div>
        <AnimatedSceneControls {...scenes} labels={ROUND_LABELS} controlLabels={ROUND_LABELS} playLabel="Tendermint 정상 경로 재생" />
      </div>
      <StaticSceneList labels={ROUND_LABELS} notes={ROUND_NOTES} />
    </VizFrame>
  );
}

const LOCK_LABELS = ["A에 잠김", "B 근거를 놓침", "과거 근거 전달", "B로 이동"] as const;

const LOCK_STATES = [
  {
    round: "round 0",
    proposal: "블록 A",
    seen: "A의 1차 투표는 2/3를 넘었지만 2차 투표는 그만큼 확인하지 못함",
    local: "A에 잠김 · lockedRound=0 · 결정 전",
    reason: "잠금은 걸렸지만 이 높이에 A가 들어간다고 결정할 근거는 아직 부족하다.",
  },
  {
    round: "round 1",
    proposal: "블록 B",
    seen: "B의 1차 투표가 정족수를 채웠는지 확인하기 전에 시간 초과",
    local: "A에 1차 투표 · nil에 2차 투표 · A 잠금 유지",
    reason: "다른 검증자들은 1라운드에 B의 1차 투표가 2/3를 넘는 것을 봤을 수 있다. 나는 그 표를 보지 못했으므로 잠금을 지킨다.",
  },
  {
    round: "round 2",
    proposal: "블록 B · POLRound=1",
    seen: "제안에 딸려 온 1라운드의 표로 B의 1차 투표가 2/3를 넘었음을 확인",
    local: "0 < POLRound 1 < 현재 라운드 2이므로 A 잠금 해제",
    reason: "B의 근거는 1라운드에 나왔다. 이때는 A에 잠긴 0라운드보다 늦고 현재 라운드인 2라운드보다 이르다.",
  },
  {
    round: "round 2",
    proposal: "블록 B",
    seen: "2라운드에서도 B의 1차 투표가 2/3를 넘었음을 새로 확인",
    local: "B에 다시 잠김 · B에 2차 투표",
    reason: "더 높은 라운드에서 B가 얻은 유효한 표를 확인했으므로 B로 옮긴다. 시간 초과만으로는 잠금이 바뀌지 않는다.",
  },
] as const;

const LOCK_NOTES = LOCK_STATES.map((state) => `${state.round}: ${state.local}. ${state.reason}`);

export function TendermintLockTraceViz() {
  const scenes = useAnimatedScenes(LOCK_LABELS.length, 7000, { loop: false });
  const state = LOCK_STATES[scenes.active];

  return (
    <VizFrame
      eyebrow="라운드를 건너는 잠금"
      title="늦게 도착한 표가 이전 잠금을 바꿀 근거가 된다"
      description="A에 잠긴 검증자 한 명을 따라가 보자. 1라운드에서 B에 모인 표를 늦게 받은 이 검증자는 2라운드에 B로 옮긴다."
      note="A의 1차 투표만 2/3를 넘기고 2차 투표는 그만큼 모이지 않았다고 가정한다. 이미 A를 확정했다면 A와 충돌하는 B는 정상적으로 정족수를 채울 수 없다."
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="Tendermint 잠금 변경 네 단계" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div data-viz-scene-stage className="min-h-[31rem] border-y border-border py-4 sm:min-h-[20rem]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {LOCK_LABELS[scenes.active]}</p>
            <p className="font-mono text-xs font-black">{state.round}</p>
          </div>
          <h4 className="mt-3 break-keep text-base font-bold leading-7">제안: {state.proposal}</h4>
          <div className="mt-3 grid gap-px bg-border p-px sm:grid-cols-[8rem_minmax(0,1fr)]">
            <strong className="bg-background p-3 text-[10px] text-muted-foreground">실제로 본 근거</strong>
            <p className="min-w-0 break-keep [overflow-wrap:anywhere] bg-background p-3 text-xs font-bold leading-5">{state.seen}</p>
            <strong className="bg-background p-3 text-[10px] text-muted-foreground">로컬 상태 변화</strong>
            <p className="min-w-0 break-keep [overflow-wrap:anywhere] bg-background p-3 text-xs font-bold leading-5">{state.local}</p>
            <strong className="bg-background p-3 text-[10px] text-muted-foreground">왜 안전한가</strong>
            <p className="min-w-0 break-keep [overflow-wrap:anywhere] bg-background p-3 text-xs font-bold leading-5">{state.reason}</p>
          </div>
        </div>
        <AnimatedSceneControls {...scenes} labels={LOCK_LABELS} controlLabels={LOCK_LABELS} playLabel="Tendermint 잠금 변경 재생" />
      </div>
      <StaticSceneList labels={LOCK_LABELS} notes={LOCK_NOTES} />
    </VizFrame>
  );
}

const TENDERMINT_TEST_ROWS = [
  ["제안자 오프라인", "제안 없음·타임아웃", "잠금이 없으면 nil에 투표 · 기존 잠금은 다음 라운드에도 유지"],
  ["낡은 충돌 제안", "잠금보다 낮은 POLRound", "잠긴 블록에 1차 투표 · 충돌 제안 거절"],
  ["소수 검증자 고립", "고립된 쪽의 투표권 ≤ 1/3", "고립된 쪽만으로 결정 불가"],
  ["1/3 이상 오프라인", "2/3 초과 득표 불가", "일시 정지 가능 · 충돌 결정 금지"],
] as const;

export function TendermintFailureTable() {
  return <ResponsiveVizTable columns={["가정한 상황", "관찰할 입력", "반드시 지켜야 할 결과"]} rows={TENDERMINT_TEST_ROWS} desktopMinWidthClassName="min-w-[760px]" />;
}
