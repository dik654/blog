import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "역할 경계",
  "실행 요청",
  "규칙 확인",
  "상태 계산",
  "정본 반영",
  "영속 저장",
  "일관된 조회",
] as const;

const NOTES = [
  "합의 클라이언트는 체인의 끝(head)과 안전하다고 보는 지점(safe), 확정한 지점(finalized)을 고른다. Reth는 실행할 자료를 검증하고 EVM 실행 결과와 상태 루트를 구한다.",
  "체인 끝에 가까운 블록의 실행 자료는 Engine API로 온다. 과거 구간의 블록은 P2P로 받는다. 두 경로에 같은 검증과 실행 규칙을 적용한다.",
  "부모 블록과 그 상태를 찾는다. 받은 바이트에서 읽은 머리글, 본문과 거래가 현재 적용하는 규칙에 맞는지도 확인한다.",
  "부모 상태 S₀에서 거래를 순서대로 실행한다. 계정과 저장 공간의 변화, 영수증 R₁과 새 상태 S₁의 루트를 얻는다. 아직 이 분기가 채택되지 않을 수도 있다.",
  "합의 쪽에서 forkchoiceUpdated로 새 head를 알린다. Reth가 이를 반영해 정본을 조회하는 기준을 바꾼다. safe와 finalized는 따로 관리한다.",
  "채택한 블록의 상태, 영수증과 조회용 색인을 저장한다. 과거 구간을 동기화할 때는 단계마다 중단 뒤 이어 갈 지점을 기록한다.",
  "JSON-RPC로 잔액을 읽을 때는 블록 해시와 상태 루트를 한 시점에 맞춘다. 도중에 분기가 바뀌어도 같은 블록의 머리글과 상태를 읽는다.",
] as const;

const STAGES = [
  ["입력", "Engine API · P2P"],
  ["검증", "머리글 · 본문 · 거래"],
  ["실행", "EVM · 영수증 · 루트"],
  ["정본", "head · safe · finalized"],
  ["저장", "상태 · 과거 기록 · 색인"],
  ["조회", "조회 계층 · JSON-RPC"],
] as const;

const RECEIPTS = [
  ["요청", "아직 없음"],
  ["요청", "newPayload · 0x6a…"],
  ["검증", "부모 상태 S₀ · 규칙 통과"],
  ["실행", "상태 S₀ → S₁ · 영수증 R₁"],
  ["정본", "head = 0x6a… · safe/finalized 별도"],
  ["저장", "블록 0x6a… · 상태 S₁"],
  ["응답", "eth_getBalance @ 0x6a…"],
] as const;

function activeStage(scene: number) {
  if (scene <= 1) return 0;
  return Math.min(scene - 1, STAGES.length - 1);
}

export default function RethArchitectureViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4600, { loop: false });
  const active = scenes.active;
  const currentStage = activeStage(active);

  return (
    <VizFrame
      eyebrow="한 블록 · 합의 선택 → 실행 → 조회"
      title="블록 0x6a…를 실행한 뒤 잔액을 읽기까지"
      description="페이로드를 받은 Reth가 블록을 실행해 상태 S₁을 만든다. JSON-RPC로 그 상태를 조회하기까지 따라간다. 재생 버튼을 누르면 시작해서 마지막 장면에서 멈춘다."
      note="0x6a…와 S₀, S₁, R₁은 설명을 위해 정한 기호다. 실제 네트워크에서 가져온 수치나 블록 번호로 해석하지 않는다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Reth에서 한 실행 데이터 묶음이 검증, 실행, 정본 반영, 저장, 조회되는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid gap-3 px-1 py-2 lg:grid-cols-[11.5rem_minmax(0,1fr)]">
          <aside className="min-w-0 border border-border bg-background p-3" aria-label="이더리움의 두 클라이언트가 맡은 일">
            <p className="text-[10px] font-black text-primary">합의 클라이언트</p>
            <p className="mt-1 break-keep text-xs font-bold leading-5">정본 선택 · 최종 확정</p>
            <div className="my-3 border-t border-dashed border-border" />
            <p className="text-[10px] font-black text-primary">Reth · 실행 클라이언트</p>
            <p className="mt-1 break-keep text-xs font-bold leading-5">검증 · EVM · 상태 · 조회</p>
            <p className="mt-3 break-keep text-[10px] leading-4 text-muted-foreground">둘을 잇는 Engine API</p>
          </aside>

          <div className="min-w-0">
            <div className="grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-3 lg:grid-cols-6" aria-label="Reth 블록 처리 단계">
              {STAGES.map(([label, detail], index) => {
                const passed = active > 0 && index < currentStage;
                const current = active > 0 && index === currentStage;
                return (
                  <div key={label} className={`min-w-0 bg-background px-2 py-3 ${current ? "text-foreground" : "text-muted-foreground"}`}>
                    <span className={`mb-2 block h-1 w-8 ${current ? "bg-primary" : passed ? "bg-primary/35" : "bg-border"}`} />
                    <strong className="block break-keep text-xs">{label}</strong>
                    <span className="mt-1 block break-keep text-[9px] leading-4 sm:text-[10px]">{detail}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 grid gap-px bg-border p-px sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
              <div className="min-w-0 bg-background px-3 py-3">
                <p className="text-[10px] font-bold text-muted-foreground">현재 장면</p>
                <p className="mt-1 break-keep text-sm font-black">{String(active + 1).padStart(2, "0")} · {SCENES[active]}</p>
              </div>
              <div className="min-w-0 bg-background px-3 py-3">
                <p className="text-[10px] font-bold text-muted-foreground">이 블록에서 확인한 것</p>
                <p className="mt-1 break-words font-mono text-xs font-bold leading-5">{RECEIPTS[active][0]} · {RECEIPTS[active][1]}</p>
              </div>
            </div>
          </div>
        </div>

        <p data-scene-note className="mx-1 mt-2 min-h-28 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-16 sm:pl-4 sm:text-sm sm:leading-6">
          {NOTES[active]}
        </p>

        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["경계", "요청", "검증", "실행", "정본", "저장", "조회"]}
          playLabel="블록 처리 재생"
          className="mt-0 sm:mt-4"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}

export function RethTwoPathViz() {
  const paths = [
    ["과거 동기화", "이웃 노드에서 긴 블록 구간을 받는다", "단계별 진행을 기록하고 필요하면 되돌린다", "검증·EVM·저장"],
    ["실시간 처리", "Engine API로 head 부근의 실행 자료를 받는다", "newPayload · forkchoiceUpdated", "검증·EVM·저장"],
  ] as const;

  return (
    <VizFrame
      eyebrow="두 입력 · 한 실행 규칙"
      title="두 경로에서 같은 블록을 실행한다"
      description="자료를 받는 곳도 다르고 중단 뒤 이어 가는 방식도 다르다. 블록의 바이트와 부모 상태, 적용할 규칙이 같으면 실행 결과와 상태 루트가 같아야 한다."
    >
      <div className="grid gap-px bg-border p-px lg:grid-cols-2" aria-label="Reth 과거 동기화와 실시간 Engine 경로 비교">
        {paths.map(([title, input, control, common], index) => (
          <section key={title} className="min-w-0 bg-background p-4 sm:p-5">
            <p className="font-mono text-[10px] font-black text-primary">경로 {String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 break-keep text-base font-bold">{title}</h3>
            <dl className="mt-4 grid gap-3 text-xs leading-5">
              <div><dt className="font-bold text-muted-foreground">시작</dt><dd className="mt-1 break-keep">{input}</dd></div>
              <div><dt className="font-bold text-muted-foreground">진행과 복구</dt><dd className="mt-1 break-keep">{control}</dd></div>
              <div><dt className="font-bold text-muted-foreground">공통 작업</dt><dd className="mt-1 break-keep font-semibold">{common}</dd></div>
            </dl>
          </section>
        ))}
      </div>
    </VizFrame>
  );
}

export function RethReorgViz() {
  const rows = [
    ["이전 정본", "공통 조상 B", "C의 변경분", "이전 끝 C", "이전 분기에서 생긴 변경을 역순으로 되돌린다"],
    ["새 정본", "공통 조상 B", "새 블록 D", "새 끝 E", "새 분기를 실행하고 조회 시점을 바꾼다"],
  ] as const;

  return (
    <VizFrame
      eyebrow="시스템 자체의 변화 · 분기 재편"
      title="정본이 바뀌면 이전 분기의 변경을 되돌린다"
      description="두 분기가 공유하는 마지막 블록 B까지 돌아간다. 새 분기를 실행하며 상태와 영수증, 트라이와 색인을 다시 맞춘다."
    >
      <div className="grid gap-3" aria-label="Reth 분기 재편에서 이전 분기를 되돌리고 새 분기를 실행하는 과정">
        {rows.map(([label, base, middle, head, action], rowIndex) => (
          <section key={label} className="grid min-w-0 gap-2 border-y border-border py-3 sm:grid-cols-[5.5rem_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] sm:items-center">
            <strong className="text-xs text-primary">{label}</strong>
            {[base, middle, head].map((item, index) => (
              <div key={item} className={`min-w-0 border px-3 py-2 text-center text-xs font-semibold ${rowIndex === 0 && index > 0 ? "border-border text-muted-foreground line-through decoration-destructive/60" : "border-primary/35 bg-primary/[0.035]"}`}>
                {item}
              </div>
            ))}
            <p className="break-keep text-[11px] leading-5 text-muted-foreground sm:col-start-2 sm:col-span-3">{rowIndex === 0 ? "① " : "② "}{action}</p>
          </section>
        ))}
      </div>
    </VizFrame>
  );
}
