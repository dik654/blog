import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import ResponsiveVizTable from "@/components/viz/ResponsiveVizTable";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const TRACE_LABELS = [
  "시작",
  "A 4표",
  "B 3표",
  "B 4표",
  "표본 실패",
  "B 연속 1",
  "B 연속 2",
  "B 결정",
] as const;

type Vote = "A" | "B" | "응답 없음" | "아직 안 뽑음";

type TraceState = {
  sample: readonly Vote[];
  sampleResult: string;
  snowflakePreference: "A" | "B";
  confidence: number;
  snowballPreference: "A" | "B";
  strengthA: number;
  strengthB: number;
  finalized: boolean;
  change: string;
  boundary: string;
};

const TRACE_STATES: readonly TraceState[] = [
  {
    sample: ["아직 안 뽑음", "아직 안 뽑음", "아직 안 뽑음", "아직 안 뽑음", "아직 안 뽑음"],
    sampleResult: "처음에는 A를 선호한다",
    snowflakePreference: "A",
    confidence: 0,
    snowballPreference: "A",
    strengthA: 0,
    strengthB: 0,
    finalized: false,
    change: "노드는 A를 선호하지만 아직 누구에게도 묻지 않았다. 연속 횟수는 0이다.",
    boundary: "초기 선호만으로는 결정할 수 없다.",
  },
  {
    sample: ["A", "A", "A", "A", "응답 없음"],
    sampleResult: "A 4표로 두 기준을 모두 채웠다",
    snowflakePreference: "A",
    confidence: 1,
    snowballPreference: "A",
    strengthA: 1,
    strengthB: 0,
    finalized: false,
    change: "A가 선호 기준 3표와 연속 성공 기준 4표를 모두 채워 횟수가 1이 된다.",
    boundary: "결정하려면 같은 후보가 두 번 더 연속으로 4표 이상을 받아야 한다.",
  },
  {
    sample: ["B", "B", "B", "A", "응답 없음"],
    sampleResult: "B 3표로 선호 기준만 채웠다",
    snowflakePreference: "B",
    confidence: 0,
    snowballPreference: "A",
    strengthA: 1,
    strengthB: 1,
    finalized: false,
    change: "Snowflake는 B를 선호한다. B가 4표에 못 미쳐 연속 횟수는 0이 된다.",
    boundary: "Snowball에서는 누적 횟수가 1 대 1로 같아 기존 선호인 A를 유지한다.",
  },
  {
    sample: ["B", "B", "B", "B", "A"],
    sampleResult: "B 4표로 두 기준을 모두 채웠다",
    snowflakePreference: "B",
    confidence: 1,
    snowballPreference: "B",
    strengthA: 1,
    strengthB: 2,
    finalized: false,
    change: "B가 연속 성공 1회와 누적 2회를 기록했다. Snowball도 이제 B를 선호한다.",
    boundary: "두 방식 모두 B를 선호하지만 아직 결정은 내리지 않았다.",
  },
  {
    sample: ["B", "B", "A", "응답 없음", "응답 없음"],
    sampleResult: "가장 많은 B도 2표에 그쳤다",
    snowflakePreference: "B",
    confidence: 0,
    snowballPreference: "B",
    strengthA: 1,
    strengthB: 2,
    finalized: false,
    change: "어느 후보도 3표를 얻지 못해 연속 횟수만 0으로 돌아간다.",
    boundary: "선호와 누적 횟수는 그대로 남는다.",
  },
  {
    sample: ["B", "B", "B", "B", "A"],
    sampleResult: "B 4표로 연속 기록을 다시 시작한다",
    snowflakePreference: "B",
    confidence: 1,
    snowballPreference: "B",
    strengthA: 1,
    strengthB: 3,
    finalized: false,
    change: "조사에 실패한 뒤 B가 처음으로 4표를 채웠다. 연속 횟수는 다시 1이다.",
    boundary: "앞선 성공은 누적 횟수에만 남는다.",
  },
  {
    sample: ["B", "B", "B", "B", "응답 없음"],
    sampleResult: "B 4표로 두 번 연속 성공했다",
    snowflakePreference: "B",
    confidence: 2,
    snowballPreference: "B",
    strengthA: 1,
    strengthB: 4,
    finalized: false,
    change: "같은 후보 B가 다시 4표를 얻어 연속 횟수가 2가 된다.",
    boundary: "결정 기준은 3회다. 한 번 더 성공해야 한다.",
  },
  {
    sample: ["B", "B", "B", "B", "B"],
    sampleResult: "B 5표로 세 번 연속 성공했다",
    snowflakePreference: "B",
    confidence: 3,
    snowballPreference: "B",
    strengthA: 1,
    strengthB: 5,
    finalized: true,
    change: "연속 횟수가 결정 기준인 3에 닿아 이 노드의 Snowflake는 B로 결정한다.",
    boundary: "한 노드의 결정만으로는 전체 네트워크가 상충하는 결정을 피할 확률을 알 수 없다.",
  },
] as const;

const TRACE_NOTES = TRACE_STATES.map(
  (state) => `${state.sampleResult}. ${state.change} ${state.boundary}`,
);

function Ballots({ state }: { state: TraceState }) {
  return (
    <svg role="img" aria-label={state.sample.join(", ")} viewBox="0 0 280 68" className="mx-auto h-auto w-full max-w-sm">
      {state.sample.map((vote, i) => {
        const empty = vote === "응답 없음" || vote === "아직 안 뽑음";
        return (
          <g key={i} transform={`translate(${32 + 54 * i} 25)`} className={vote === "B" ? "text-primary" : "text-foreground"}>
            <circle r="17" stroke="currentColor" strokeDasharray={empty ? "3 3" : undefined} fill="currentColor" fillOpacity={empty ? 0 : 0.08} />
            <text textAnchor="middle" y="5" fontSize="15" fontWeight="700" fill="currentColor">{empty ? "–" : vote}</text>
            <text textAnchor="middle" y="36" fontSize="12" fill="currentColor">{empty ? vote === "응답 없음" ? "무응답" : "조사 전" : `${i + 1}번`}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function AvalancheThresholdViz() {
  return (
    <VizFrame
      eyebrow="응답 다섯 자리 (가정)"
      title="B를 선호하기까지 3표, 연속 기록을 올리기까지 4표"
      description="B가 세 표를 얻을 때는 다섯 번째 자리가 비었다. 다음 조사에서 B가 한 표 더 얻자 연속 성공을 세기 시작한다."
      canvasClassName="p-3 sm:p-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {[TRACE_STATES[2], TRACE_STATES[3]].map((state) => (
          <div key={state.sampleResult} className="min-w-0">
            <p className="text-sm font-semibold">{state.sampleResult}</p>
            <Ballots state={state} />
            <div className="mt-2 grid grid-cols-2 border-t pt-2 text-center text-sm">
              <span>선호 {state.snowflakePreference}</span>
              <strong>연속 {state.confidence}회</strong>
            </div>
          </div>
        ))}
      </div>
    </VizFrame>
  );
}

function CounterBar({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs font-semibold">
        <span>{label}</span>
        <span>{value}/{max}</span>
      </div>
      <div className="mt-1 grid gap-1" style={{ gridTemplateColumns: `repeat(${max}, minmax(0, 1fr))` }} aria-hidden="true">
        {Array.from({ length: max }, (_, index) => (
          <span key={index} className={`h-2 ${index < value ? "bg-primary" : "bg-border"}`} />
        ))}
      </div>
    </div>
  );
}

export function AvalanchePollTraceViz() {
  const scenes = useAnimatedScenes(TRACE_LABELS.length, 7000, { loop: false });

  return (
    <VizFrame
      eyebrow="다섯 명의 응답 (가정)"
      title="세 표로 선호를 정하고 네 표부터 연속 성공으로 센다"
      description="A를 선호하던 한 노드가 언제 B로 결정하는지 여덟 장면으로 따라간다."
      note="표본 크기와 두 기준, 결정 횟수는 5·3·4·3으로 가정했다. AvalancheGo v1.14.2의 기본값은 20·15·15·20이다."
      canvasClassName="p-2.5 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        tabIndex={0}
        role="group"
        aria-label="A와 B의 표 수에 따른 연속 횟수와 누적 횟수의 변화"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={TRACE_STATES.map((state, step) => (
            <div key={step} data-viz-scene-stage className="min-w-0 pb-4">
              <p className="text-xs font-black text-primary">{String(step + 1).padStart(2, "0")} · {TRACE_LABELS[step]}</p>
              <h4 className="mt-2 min-h-14 break-keep text-base font-bold leading-7">{state.sampleResult}</h4>

              <div className="mt-3 grid gap-3 xl:grid-cols-[.82fr_1.18fr]">
                <section className="border border-border bg-background p-3" aria-label="현재 표본">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-black">표본 5명</p>
                    <p className="text-xs font-semibold text-muted-foreground">중복 없이 뽑음</p>
                  </div>
                  <Ballots state={state} />
                  <div className="mt-4 grid grid-cols-2 gap-px bg-border text-center text-xs font-bold">
                    <div className="bg-card p-2">선호 3표 이상</div>
                    <div className="bg-card p-2">연속 4표 이상</div>
                  </div>
                  <p className="mt-3 text-xs font-semibold leading-5">{state.change}</p>
                </section>

                <section className="grid gap-px bg-border sm:grid-cols-2" aria-label="Snowflake와 Snowball 상태">
                  <div className="bg-background p-3">
                    <p className="text-xs font-black">Snowflake · 연속 성공</p>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-center">
                      <div className="border border-border p-2"><p className="break-keep text-xs text-muted-foreground">내부 선호</p><p className="mt-1 text-lg font-black">{state.snowflakePreference}</p></div>
                      <div className="border border-border p-2"><p className="break-keep text-xs text-muted-foreground">연속 횟수</p><p className="mt-1 text-lg font-black">{state.confidence}</p></div>
                    </div>
                    <div className="mt-3"><CounterBar value={state.confidence} max={3} label="결정까지" /></div>
                  </div>
                  <div className="bg-background p-3">
                    <p className="text-xs font-black">Snowball · 누적 성공</p>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                      <div className="border border-border p-2"><p className="break-keep text-xs text-muted-foreground">A 누적</p><p className="mt-1 text-lg font-black">{state.strengthA}</p></div>
                      <div className="border border-border p-2"><p className="break-keep text-xs text-muted-foreground">B 누적</p><p className="mt-1 text-lg font-black">{state.strengthB}</p></div>
                      <div className="border border-border p-2"><p className="break-keep text-xs text-muted-foreground">외부 선호</p><p className="mt-1 text-lg font-black">{state.snowballPreference}</p></div>
                    </div>
                    <p className="mt-3 text-xs font-semibold leading-5 text-muted-foreground">누적 횟수가 같으면 기존 선호를 유지한다. 다른 후보가 앞설 때만 바꾼다.</p>
                  </div>
                </section>
              </div>

              <div className={`mt-3 border p-3 ${state.finalized ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}>
                <p className="text-xs font-black">{state.finalized ? "이 노드의 결정" : "결정 전"}</p>
                <p className="mt-1 text-xs font-semibold leading-5">{state.boundary}</p>
              </div>
              <div className="mt-4 grid grid-cols-8 gap-1" aria-hidden="true">
                {TRACE_LABELS.map((label, index) => <span key={label} className={`h-1.5 ${index <= step ? "bg-primary" : "bg-border"}`} />)}
              </div>
            </div>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={TRACE_LABELS} controlLabels={TRACE_LABELS} playLabel="표본 투표 상태 전이 재생" />
      </div>
      <StaticSceneList labels={TRACE_LABELS} notes={TRACE_NOTES} />
    </VizFrame>
  );
}

const UPDATE_LABELS = ["표 수신", "누적 우세", "외부 선호", "실패 분기", "내부 선호", "연속 성공", "결정 잠금"] as const;

const UPDATE_STATES = [
  {
    title: "가장 많은 표를 얻은 후보와 그 표 수를 읽는다.",
    code: "choice, count = poll.mode()",
    input: "[B, B, B, B, A]에서 choice=B, count=4",
    update: "두 기준에 대조할 입력을 준비한다. 아직 상태는 그대로다.",
    guard: "답하지 않은 노드는 어느 쪽에도 더하지 않는다.",
  },
  {
    title: "선호 기준을 채운 후보의 누적 횟수를 올린다.",
    code: "if count >= alphaPreference: strength[choice] += 1",
    input: "count=4, alphaPreference=3",
    update: "B의 누적 횟수가 2에서 3으로 늘어난다.",
    guard: "연속 횟수와 결정 여부는 따로 본다.",
  },
  {
    title: "기존 최고 기록을 넘을 때만 선호를 바꾼다.",
    code: "if strength[choice] > maxStrength: preference = choice",
    input: "B의 누적 횟수 3, 기존 최댓값 2",
    update: "Snowball이 밖으로 알리는 선호는 B다.",
    guard: "누적 횟수가 같으면 이전 선호를 유지한다.",
  },
  {
    title: "두 후보가 모두 선호 기준에 못 미치면 연속 기록만 지운다.",
    code: "if count < alphaPreference: confidence = 0; return",
    input: "B 2표, alphaPreference=3인 경우",
    update: "연속 기록이 끊기고 횟수는 0이 된다.",
    guard: "기존 선호와 후보별 누적 횟수는 남는다.",
  },
  {
    title: "선호를 바꿀 때는 앞선 후보의 연속 기록을 지운다.",
    code: "if choice != innerPreference: confidence = 0; innerPreference = choice",
    input: "기존 내부 선호 A, 이번 후보 B",
    update: "Snowflake의 내부 선호는 B로 바뀐다. 연속 횟수는 아직 0이다.",
    guard: "새 후보의 표를 이전 후보의 연속 기록에 보태지 않는다.",
  },
  {
    title: "이번 표 수로 새 연속 기록을 정한다.",
    code: "if count < alphaConfidence: confidence = 0; return; else confidence += 1",
    input: "count=4, alphaConfidence=4, 내부 선호 B",
    update: "B의 연속 횟수가 1 늘어난다.",
    guard: "3표는 선호 기준만 채우므로 연속 기록은 0이 된다.",
  },
  {
    title: "연속 횟수가 beta에 닿으면 결정을 내린다.",
    code: "if confidence >= beta: finalized = true",
    input: "confidence=3, beta=3",
    update: "이 노드의 Snowflake는 B로 결정한다.",
    guard: "전체 네트워크에서 결정이 어긋날 확률은 이 기록만으로 알 수 없다.",
  },
] as const;

const UPDATE_NOTES = UPDATE_STATES.map((state) => `${state.title} ${state.update} ${state.guard}`);

export function AvalanchePollUpdatePseudocodeViz() {
  const scenes = useAnimatedScenes(UPDATE_LABELS.length, 6200, { loop: false });

  return (
    <VizFrame
      eyebrow="의사코드를 상태 변화로 읽기"
      title="한 번의 조사에서 연속 횟수와 누적 횟수를 갱신하는 순서"
      description="B가 4표를 얻은 경우와 2표에 그친 경우에 어떤 줄을 실행하는지 비교한다."
      note="두 후보를 두고 Snowball과 Snowflake의 규칙을 함께 살핀다. 엔진이 표본을 뽑고 블록과 조상을 검사하는 과정은 생략했다."
      canvasClassName="p-2.5 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        tabIndex={0}
        role="group"
        aria-label="조사 결과를 반영하는 일곱 단계"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={UPDATE_STATES.map((state, step) => (
            <div key={step} data-viz-scene-stage className="min-w-0 pb-4">
              <p className="text-xs font-black text-primary">{String(step + 1).padStart(2, "0")} · {UPDATE_LABELS[step]}</p>
              <h4 className="mt-2 min-h-14 break-keep text-base font-bold leading-7">{state.title}</h4>
              <code className="mt-3 block whitespace-pre-wrap wrap-anywhere border border-border bg-muted/40 p-3 text-xs font-bold leading-6">{state.code}</code>
              <div className="mt-3 grid gap-px border border-border bg-border p-px sm:grid-cols-3">
                <div className="min-w-0 bg-background p-3"><p className="text-xs font-semibold text-muted-foreground">이번 줄이 읽는 값</p><p className="mt-1 break-keep wrap-anywhere text-xs font-semibold leading-5">{state.input}</p></div>
                <div className="min-w-0 bg-background p-3"><p className="text-xs font-semibold text-muted-foreground">바뀌는 상태</p><p className="mt-1 break-keep wrap-anywhere text-xs font-semibold leading-5">{state.update}</p></div>
                <div className="min-w-0 bg-background p-3"><p className="text-xs font-semibold text-muted-foreground">주의할 점</p><p className="mt-1 break-keep wrap-anywhere text-xs font-semibold leading-5">{state.guard}</p></div>
              </div>
              <div className="mt-4 grid grid-cols-7 gap-1" aria-hidden="true">
                {UPDATE_LABELS.map((label, index) => <span key={label} className={`h-1.5 ${index <= step ? "bg-primary" : "bg-border"}`} />)}
              </div>
            </div>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={UPDATE_LABELS} controlLabels={UPDATE_LABELS} playLabel="표본 갱신 의사코드 재생" />
      </div>
      <StaticSceneList labels={UPDATE_LABELS} notes={UPDATE_NOTES} />
    </VizFrame>
  );
}

const IMPLEMENTATION_ROWS = [
  ["논문", "Slush → Snowflake → Snowball → Avalanche", "합의 방식의 계보", "현재 주 네트워크의 구성"],
  ["설정", "K·AlphaPreference·AlphaConfidence·Beta", "표 수와 횟수가 유효한지 검사", "표본의 공정성과 네트워크 안전성"],
  ["Snowflake", "선호와 연속 횟수", "조사 실패나 선호 변경 때 앞선 기록을 지운다.", "네트워크 전체의 결정"],
  ["Snowball", "후보별 preferenceStrength", "누적 횟수가 같으면 선호를 유지한다.", "실제 관리자가 고른 구현"],
  ["AvalancheGo v1.14.2", "Topological{Factory: SnowflakeFactory}", "관리자가 Snowman을 구성하는 코드", "다른 버전의 구현"],
] as const;

export function AvalancheImplementationBoundaryViz() {
  return (
    <VizFrame
      eyebrow="같은 일곱 번의 조사 (가정)"
      title="연속 기록은 끊겨도 누적 기록은 남는다"
      description="윗줄은 Snowflake가 센 같은 후보의 연속 성공 횟수다. 아랫줄은 Snowball이 B에 누적한 횟수다."
      documentFlow
      canvasClassName="p-3 sm:p-5"
    >
      <svg className="mx-auto h-auto w-full max-w-lg" viewBox="0 0 320 146" role="img" aria-label="네 번째 조사에서 연속 횟수는 0, B의 누적 횟수는 2다. 마지막에는 각각 3과 5가 된다.">
        {["표", "연속", "B 누적"].map((label, i) => (
          <text key={label} x="52" y={25 + i * 48} fill="currentColor" textAnchor="end" fontSize="13">{label}</text>
        ))}
        {TRACE_STATES.slice(1).map((state, i) => (
          <g key={i} transform={`translate(${77 + i * 36} 0)`}>
            {i === 3 && <rect x="-17" y="6" width="34" height="128" rx="6" fill="none" stroke="currentColor" strokeDasharray="3 3" />}
            <text y="25" textAnchor="middle" fontSize="13" fill="currentColor">{["A4", "B3", "B4", "실패", "B4", "B4", "B5"][i]}</text>
            {[state.confidence, state.strengthB].map((n, row) => (
              <g key={row} transform={`translate(0 ${68 + row * 48})`}>
                <circle r="13" className={row ? "text-foreground" : "text-primary"} stroke="currentColor" fill="currentColor" fillOpacity={n / 16} />
                <text y="5" textAnchor="middle" fontSize="15" fontWeight="600" fill="currentColor">{n}</text>
              </g>
            ))}
          </g>
        ))}
      </svg>
      <p className="mt-3 text-xs leading-5">A4는 A가 4표를 받았다는 뜻이다. 네 번째 조사에서는 B가 2표만 받아 연속 기록이 끊겼다.</p>
    </VizFrame>
  );
}

export function AvalancheSourceTable() {
  return (
    <VizFrame
      eyebrow="논문과 구현"
      title="관리자가 Snowman을 구성할 때 고른 구현"
      description="패키지에 들어 있는 구현과 관리자가 실제로 선택한 구현을 구분한다."
      documentFlow
      canvasClassName="p-0 wrap-anywhere"
    >
      <ResponsiveVizTable columns={["대상", "확인할 내용", "알 수 있는 것", "따로 확인할 것"]} rows={IMPLEMENTATION_ROWS} desktopMinWidthClassName="table-fixed wrap-anywhere" />
    </VizFrame>
  );
}

const DECISION_ROWS = [
  ["한 번의 조사", "표본에서 얻은 응답 수", "선호와 연속 기록의 변화"],
  ["한 노드의 결정", "연속 횟수가 beta에 도달", "이 노드는 선택을 유지한다."],
  ["안전성", "정직한 노드끼리 결정이 어긋날 확률", "비잔틴 지분과 표본 추출 방식, 응답 시간을 어떻게 가정했는지 확인한다."],
  ["진행성", "정직한 노드가 결국 결정하는가?", "응답이 도착하고 통신이 회복되는 조건을 확인한다."],
  ["체인 수락", "Snowman의 조상 관계와 블록 검증, 가상 머신 실행", "한 노드의 연속 기록 외에 이 절차도 필요하다."],
] as const;

export function AvalancheDecisionBoundaryViz() {
  return (
    <VizFrame
      eyebrow="응답에서 결정까지"
      title="5표가 모여 세 번째 성공을 기록하면 누가 결정할까?"
      description="한 노드가 남긴 기록은 실선으로 잇고, 별도로 확인할 조건은 점선으로 구분했다."
      documentFlow
      canvasClassName="p-0"
    >
      <svg className="mx-auto my-4 h-auto w-full max-w-sm" viewBox="0 0 300 142" role="img" aria-label="B 5표로 세 번 연속 성공해 이 노드가 B로 결정한다. 다른 노드의 상태는 별도로 확인한다.">
        <path d="M94 37H112 M188 37H206" stroke="currentColor" />
        {["B 5표", "연속 3회", "B 결정"].map((label, i) => (
          <g key={label} transform={`translate(${56 + i * 94} 37)`}>
            <rect x="-38" y="-18" width="76" height="36" rx="7" fill="var(--background)" stroke="currentColor" />
            <text textAnchor="middle" y="5" fontSize="14" fill="currentColor">{label}</text>
          </g>
        ))}
        <path d="M18 77H282" stroke="currentColor" strokeDasharray="4 4" />
        <text x="150" y="112" textAnchor="middle" fill="currentColor" fontSize="15">다른 노드의 결정은 아직 모른다</text>
      </svg>
      <ResponsiveVizTable columns={["관찰 대상", "판단 근거", "확인할 내용"]} rows={DECISION_ROWS} desktopMinWidthClassName="table-fixed wrap-anywhere" />
    </VizFrame>
  );
}
