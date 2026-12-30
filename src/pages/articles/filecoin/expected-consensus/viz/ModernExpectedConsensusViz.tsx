import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

import { StableSceneStack } from "@/components/viz/StableSceneStack";

const TRACE_LABELS = ["접수", "선출", "제안", "묶음", "검증", "실행", "선택", "확정"] as const;
const TRACE_SCENES = [
  {
    owner: "Lotus 메시지 풀",
    title: "노드가 5 FIL 송금 메시지를 받는다",
    detail: "서명과 거래 순서 번호(nonce), 수수료 조건을 확인해 보관한다. 블록과 체인 상태는 그대로다.",
    request: "Alice → Bob · 5 FIL", block: "없음", evidence: "메시지 CID",
  },
  {
    owner: "저장 제공자",
    title: "이번 추첨에서 한 번 당첨됐다",
    detail: "기여도 10%, 전체 기대 당첨 수 5이면 평균은 0.5회다. VRF 결과에 따라 0회나 여러 번도 가능하다.",
    request: "메시지 풀에서 대기", block: "WinCount · j=1", evidence: "선출 VRF 증명과 기여도의 기준 상태",
  },
  {
    owner: "저장 제공자 A",
    title: "부모 T100을 잇는 블록 A에 M5를 넣는다",
    detail: "A에는 선출 증명과 저장 증명(WinningPoSt), 부모 상태를 확인할 값도 담긴다. 블록의 유효성은 아직 확인 전이다.",
    request: "M5 포함", block: "A · 에포크 101 · 부모 T100", evidence: "블록 A의 CID",
  },
  {
    owner: "Lotus · NewTipSet",
    title: "부모가 같은 A와 B를 묶는다",
    detail: "A와 B의 높이와 부모를 확인하고 티켓 순서로 정렬한다. 같은 에포크여도 부모가 다른 C는 다른 갈래로 둔다.",
    request: "A에만 M5가 있다.", block: "T101 = {A, B} · C는 분리", evidence: "후보 팁셋 키",
  },
  {
    owner: "Lotus · FilecoinEC.ValidateBlock",
    title: "두 갈래의 블록을 모두 검증한다",
    detail: "높이와 시각, 부모 무게를 먼저 확인한다. 채굴 자격과 선출 결과, 서명과 비컨, 티켓과 WinningPoSt, 메시지를 병렬로 검사한다.",
    request: "M5가 포함된 메시지 루트 확인", block: "A와 B, 또 다른 갈래의 C 모두 유효", evidence: "블록별 검증 결과",
  },
  {
    owner: "Lotus · StateManager와 가상 머신",
    title: "부모 상태에서 T101을 실행한다",
    detail: "묶음에서 중복 메시지를 걸러 내고 순서대로 실행한다. A와 B를 모두 반영해야 한다. 송금에 성공했다고 가정하고 수수료는 생략한다.",
    request: "Alice −5 FIL · Bob +5 FIL", block: "T101 상태와 실행 영수증", evidence: "상태 루트와 영수증 루트",
  },
  {
    owner: "Lotus · ChainStore",
    title: "유효한 갈래 중 더 무거운 쪽을 고른다",
    detail: "부모 무게와 전체 QAP, 팁셋의 당첨 횟수로 무게를 구한다. 정수 연산을 쓰며 더 무거운 유효 갈래를 받으면 선택이 바뀔 수 있다.",
    request: "M5가 현재 체인에 포함됐다.", block: "T101 선택", evidence: "T101 적용 기록(apply)",
  },
  {
    owner: "F3",
    title: "인증서가 T101까지 확정한다",
    detail: "EC가 고른 끝은 T104까지 나아갔다. 앞으로도 T101까지 확정된 구간을 잇는 갈래만 고를 수 있다.",
    request: "M5가 확정 구간에 포함됐다.", block: "T101 인증서 확인", evidence: "F3 확정 인증서",
  },
] as const;

const TRACE_NOTES = TRACE_SCENES.map((scene) => `${scene.title}. ${scene.detail} 확인할 기록 · ${scene.evidence}`);

function Positions({ step }: { step: number }) {
  const head = step === 7 ? 3 : step === 6 ? 2 : 1;
  const fixed = step === 7 ? 2 : 0;
  const ids = ["T96", "T100", "T101", "T104"];
  return (
    <svg className="mx-auto h-auto w-full max-w-md" viewBox="0 0 304 132" role="img"
      aria-label={`현재 선택은 ${ids[head]}, 확정 지점은 ${ids[fixed]}이다.`}>
      <path d="M38 66H266" fill="none" stroke="currentColor" strokeDasharray="3 3" />
      <path d={`M38 66 H${38 + head * 76}`} fill="none" stroke="currentColor" />
      {ids.map((label, i) => (
        <g key={label} transform={`translate(${38 + i * 76} 66)`}>
          <rect x="-28" y="-16" width="56" height="32" fill="var(--background)" stroke="currentColor" strokeDasharray={i > head ? "3 3" : undefined} rx="6" />
          <text y="5" textAnchor="middle" fill="currentColor" fontSize="14">{label}</text>
          {i === head && <g className="text-primary">
            <path d="M0 -16V-31" stroke="currentColor" />
            <text y="-39" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700">현재 선택</text>
          </g>}
          {i === fixed && <g>
            <path d="M0 16V31" stroke="currentColor" />
            <text y="49" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700">F3 확정</text>
          </g>}
        </g>
      ))}
    </svg>
  );
}

export function ExpectedConsensusTraceViz() {
  const scenes = useAnimatedScenes(TRACE_SCENES.length, 8200, { loop: false });
  return (
    <VizFrame
      eyebrow="Alice → Bob · 5 FIL (가정)"
      title="송금 M5가 든 T101을 언제 확정할까?"
      description="실선은 현재 체인이고 점선은 아직 선택하지 않은 구간이다. 위아래 표시가 언제 움직이는지 비교한다."
      note="T96·T100·T101·T104는 설명용 팁셋 이름이다. 처리 시간이나 성공률을 나타내지 않는다."
      canvasClassName="p-3 sm:p-5"
    >
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} onKeyDown={scenes.onKeyDown} role="group"
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="송금 접수부터 F3 확정까지 여덟 장면">
        <StableSceneStack active={scenes.active} scenes={TRACE_SCENES.map((scene, step) => (
          <div key={scene.title} data-viz-scene-stage className="min-w-0 space-y-3 pb-4 wrap-anywhere">
            <p className="text-xs font-semibold text-primary">{step + 1} / 8 · {TRACE_LABELS[step]} · {scene.owner}</p>
            <Positions step={step} />
            <h4 className="break-keep text-base font-bold">{scene.title}</h4>
            <p className="text-sm leading-6">{scene.detail}</p>
            <dl className="grid grid-cols-1 gap-3 border-t pt-3 sm:grid-cols-3">
              {[["송금", scene.request], ["블록과 묶음", scene.block], ["확인할 기록", scene.evidence]].map(([label, value]) => (
                <div key={label}><dt className="text-xs text-muted-foreground">{label}</dt><dd className="mt-1 text-sm font-medium">{value}</dd></div>
              ))}
            </dl>
          </div>
        ))} />
        <AnimatedSceneControls {...scenes} labels={TRACE_LABELS} controlLabels={TRACE_LABELS} playLabel="송금 경로 재생" />
      </div>
      <StaticSceneList labels={TRACE_LABELS} notes={TRACE_NOTES} />
    </VizFrame>
  );
}

const DISTRIBUTION = [
  { wins: "0회", probability: 60.65, meaning: "이번 에포크에는 블록을 만들지 못한다." },
  { wins: "1회", probability: 30.33, meaning: "당첨 횟수가 1인 블록을 제안할 수 있다." },
  { wins: "2회", probability: 7.58, meaning: "블록 하나에 당첨 횟수 2를 적는다." },
  { wins: "3회 이상", probability: 1.44, meaning: "세 번 이상 당첨될 가능성도 남는다." },
] as const;

export function SortitionDistributionViz() {
  return (
    <VizFrame
      eyebrow="전체 5회 × 기여도 10% = 평균 0.5회 (가정)"
      title="한 번도 당첨되지 않을 확률이 약 60.65%다"
      description="막대 길이는 에포크마다 이 제공자가 해당 횟수만큼 당첨될 확률을 나타낸다."
      note="백분율은 실수 근삿값을 반올림했다. Lotus에서는 VRF 해시값과 Q.256 고정소수점 역누적분포를 쓴다. MaxWinCount는 BlocksPerEpoch의 3배다."
      documentFlow
      canvasClassName="p-3 sm:p-5"
    >
      <svg viewBox="0 0 300 184" role="img" aria-label="0회 60.65%, 1회 30.33%, 2회 7.58%, 3회 이상 1.44%" className="mx-auto h-auto w-full max-w-md">
        {DISTRIBUTION.map((row, i) => (
          <g key={row.wins} transform={`translate(0 ${29 + i * 42})`}>
            <text x="70" y="5" textAnchor="end" fontSize="14" fill="currentColor">{row.wins}</text>
            <rect x="82" y="-8" width="138" height="16" className="fill-muted" />
            <rect x="82" y="-8" width={138 * row.probability / 100} height="16" className="fill-primary" />
            <text x="288" y="5" textAnchor="end" fontSize="14" fill="currentColor">{row.probability.toFixed(2)}%</text>
          </g>
        ))}
      </svg>
      <ul className="space-y-2 border-t pt-3 text-sm">
        {DISTRIBUTION.map((row) => <li key={row.wins}><strong>{row.wins}</strong> · {row.meaning}</li>)}
      </ul>
    </VizFrame>
  );
}

export function TipsetCompatibilityViz() {
  return (
    <VizFrame
      eyebrow="에포크 101 · 블록 A, B, C (가정)"
      title="부모 T100이 같은 A와 B를 묶고 C는 따로 둔다"
      description="높이가 101로 같아도 C는 다른 부모 T100′을 잇는다."
      note="Lotus v1.38.3에서 묶음을 만든 뒤에도 블록마다 부모의 무게와 상태 루트, 영수증 루트를 대조하고 증명과 메시지를 검사한다."
      documentFlow
      canvasClassName="p-3 sm:p-5"
    >
      <svg viewBox="0 0 300 198" role="img" aria-label="T100을 잇는 A와 B가 한 묶음 T101을 이룬다. T100′을 잇는 C는 다른 갈래다." className="mx-auto h-auto w-full max-w-md">
        <path d="M91 57H128V34H163 M128 57V80H163 M91 159H163" fill="none" stroke="currentColor" />
        {["T100", "T100′"].map((label, i) => (
          <g key={label} transform={`translate(52 ${57 + i * 102})`}>
            <rect x="-39" y="-18" width="78" height="36" rx="7" fill="none" stroke="currentColor" />
            <text y="5" fontSize="15" textAnchor="middle" fill="currentColor">{label}</text>
          </g>
        ))}
        <rect x="145" y="9" width="142" height="96" rx="8" className="stroke-primary" fill="none" strokeDasharray="4 4" />
        <rect x="145" y="131" width="142" height="56" rx="8" fill="none" stroke="currentColor" strokeDasharray="4 4" />
        {["A", "B", "C"].map((label, i) => (
          <g key={label} transform={`translate(180 ${[34, 80, 159][i]})`}>
            <circle r="17" fill="none" stroke="currentColor" />
            <text textAnchor="middle" y="5" fontWeight="600" fontSize="14" fill="currentColor">{label}</text>
          </g>
        ))}
        <text x="243" y="62" textAnchor="middle" fontSize="15" fill="currentColor">T101</text>
        <text x="243" y="164" textAnchor="middle" fontSize="14" fill="currentColor">다른 갈래</text>
      </svg>
      <p className="mt-3 border-t pt-3 text-sm leading-6">NewTipSet은 블록과 티켓이 있는지, 높이와 부모가 같은지 확인한다. 티켓과 CID로 순서를 정한다.</p>
    </VizFrame>
  );
}

const CHECKS = [
  ["부모 상태", "부모 팁셋과 과거 기준 상태를 읽고 높이, 시각, 부모 무게를 대조한다."],
  ["채굴 자격", "유효한 기여도와 자격 박탈 여부"],
  ["당첨 확인", "선출 VRF와 다시 계산한 WinCount"],
  ["서명", "작업자 주소와 블록 서명"],
  ["난수", "비컨 값과 티켓 VRF"],
  ["저장 증명", "WinningPoSt"],
  ["공통 검사", "메시지 루트와 메시지 유효성"],
] as const;

export function BlockValidationViz() {
  return <VizFrame
    eyebrow="Lotus v1.38.3 · FilecoinEC.ValidateBlock"
    title="부모 상태를 먼저 대조하고 나머지 검사 결과를 모은다"
    description="노드는 병렬로 실행한 검사가 모두 끝날 때까지 기다린다. 전부 통과한 블록만 후보로 인정한다."
    documentFlow
    canvasClassName="p-3 sm:p-6"
  >
    <div className="grid gap-5 lg:grid-cols-[9rem_minmax(0,1fr)_9rem] lg:items-center">
      <div className="border border-foreground/40 bg-background p-4 text-center"><span className="mx-auto flex size-10 items-center justify-center rounded-full bg-foreground font-mono text-xs font-black text-background">A</span><p className="mt-2 text-xs font-bold">받은 블록</p></div>
      <div className="space-y-3">
        <div className="border border-primary/60 bg-primary/5 p-3"><p className="text-xs font-bold text-primary">먼저 확인할 조건</p><p className="mt-1 break-keep text-xs font-semibold">{CHECKS[0][1]}</p></div>
        <div className="relative grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          <div className="absolute left-4 right-4 top-0 hidden h-px bg-border sm:block" aria-hidden="true" />
          {CHECKS.slice(1).map(([label, detail]) => <div key={label} className="relative min-w-0 wrap-anywhere border border-border bg-background p-3"><span className="absolute -top-1 left-3 size-2 bg-primary" /><p className="text-xs font-black text-primary">{label}</p><p className="mt-1 break-keep text-xs font-semibold leading-5">{detail}</p></div>)}
        </div>
      </div>
      <div className="grid gap-2">
        <div className="border border-primary bg-primary p-3 text-center text-primary-foreground"><p className="text-xs font-bold">모두 성공</p><strong className="mt-1 block text-xs">후보로 인정</strong></div>
        <div className="border border-destructive/50 bg-background p-3 text-center"><p className="text-xs font-bold text-destructive">하나라도 실패</p><strong className="mt-1 block text-xs">거절</strong></div>
      </div>
    </div>
  </VizFrame>;
}

const HEAD_LABELS = ["기존 선택", "무게 역전", "재구성", "빈 에포크", "F3 확정"] as const;
const HEAD_SCENES = [
  { title: "X의 T101이 현재 체인의 끝이다", detail: "송금 M5의 실행 영수증이 보인다. F3가 확정한 구간은 T98에서 끝난다.", x: "현재 선택", y: "후보", f3: "T98", epoch: "101", action: "X 적용" },
  { title: "유효한 Y가 T102′까지 이어져 더 무거워졌다", detail: "Y의 블록도 모두 검증한다. 유효하지 않으면 무게가 더 커도 후보에서 뺀다.", x: "기존 선택", y: "무게 우세", f3: "T98", epoch: "102", action: "무게 비교" },
  { title: "공통 조상 뒤의 X를 취소하고 Y를 적용한다", detail: "Y에 M5가 없어 그 송금이 바꾼 잔액과 영수증은 현재 체인에서 사라진다. EC에서 일어날 수 있는 정상적인 재구성이다.", x: "취소", y: "현재 선택", f3: "T98", epoch: "102", action: "X 취소 → Y 적용" },
  { title: "에포크 103에는 블록이 없다", detail: "빈 팁셋은 만들지 않는다. 다음 블록의 높이와 시각, 주기 작업과 상태 변화에 건너뛴 에포크를 반영한다.", x: "취소", y: "선택 유지", f3: "T98", epoch: "103", action: "빈 에포크" },
  { title: "F3가 T102′까지 확정한다", detail: "이제 T102′를 이어야 한다. F3가 멈춰도 EC는 진행할 수 있지만 새 인증서 없이 확정 지점을 옮길 수는 없다.", x: "선택 제외", y: "확정 구간", f3: "T102′", epoch: "104", action: "확정 지점 이동" },
] as const;
const HEAD_NOTES = HEAD_SCENES.map((scene) => `${scene.title}. ${scene.detail}`);

export function HeadChangeTraceViz() {
  const scenes = useAnimatedScenes(HEAD_SCENES.length, 8600, { loop: false });
  return (
    <VizFrame
      eyebrow="송금 확정 전 갈래가 바뀌는 경우 (가정)"
      title="X에만 있던 송금 M5가 현재 체인에서 빠진다"
      description="처음에는 T98까지 확정됐다. 두 갈래가 T100 뒤로 갈라진 경우를 살핀다."
      note="go-f3 v0.8.15 README에 따르면 메인넷에서 F3가 활성화된 시점은 2025-04-29 에포크 4920480이다. 확정에 걸리는 시간은 달라질 수 있다."
      canvasClassName="p-3 sm:p-5"
    >
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="두 갈래의 선택과 F3 확정 지점"
        onKeyDown={scenes.onKeyDown} className="flex min-h-full min-w-0 flex-col outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <StableSceneStack active={scenes.active} scenes={HEAD_SCENES.map((scene, step) => (
          <div key={scene.title} data-viz-scene-stage className="space-y-3 pb-4">
            <p className="text-xs font-semibold text-primary">에포크 {scene.epoch} · {scene.action}</p>
            <svg viewBox="0 0 304 210" className="mx-auto h-auto w-full max-w-sm" role="img"
              aria-label={`X는 ${scene.x}, Y는 ${scene.y}, F3 확정 지점은 ${scene.f3}이다.`}>
              <text x="152" y="23" textAnchor="middle" fontSize="14" fill="currentColor">F3 확정 · {scene.f3}</text>
              <text x="152" y="55" textAnchor="middle" fontSize="14" fill="currentColor">공통 구간 T98 … T100</text>
              <path d="M152 65 V80 H78 V98 M152 80 H226 V98" stroke="currentColor" fill="none" />
              {[scene.x, scene.y].map((label, i) => (
                <g key={i} transform={`translate(${78 + i * 148} 98)`}>
                  <rect x="-63" y="0" width="126" height="99" rx="8" stroke="currentColor" fill="none"
                    strokeDasharray={i === (step < 2 ? 0 : 1) ? undefined : "4 4"} />
                  <text y="24" textAnchor="middle" fontSize="14" fill="currentColor">{i ? "갈래 Y" : "갈래 X"}</text>
                  <text y="50" textAnchor="middle" fontSize="13" fill="currentColor">{i ? step ? "T101′ → T102′" : "T101′" : "T101 · M5"}</text>
                  <text y="80" textAnchor="middle" fontSize="14" fill="currentColor" fontWeight="700">{label}</text>
                </g>
              ))}
            </svg>
            <h4 className="text-base font-semibold">{scene.title}</h4>
            <p className="text-sm leading-6">{scene.detail}</p>
          </div>
        ))} />
        <AnimatedSceneControls {...scenes} labels={HEAD_LABELS} controlLabels={HEAD_LABELS} playLabel="선택 변경 재생" />
      </div>
      <StaticSceneList labels={HEAD_LABELS} notes={HEAD_NOTES} />
    </VizFrame>
  );
}

export default ExpectedConsensusTraceViz;
