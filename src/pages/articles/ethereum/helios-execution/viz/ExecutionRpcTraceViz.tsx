import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = [
  "전체 경로",
  "입력 고정",
  "상태 미리 채우기",
  "첫 실행",
  "증명으로 보충",
  "같은 입력 재실행",
  "반환 경계",
] as const;

const NOTES = [
  "eth_call 한 건을 위해 블록 H를 고정한다. ProofDB에 필요한 상태를 채우고 같은 호출을 revm에서 실행해 결과를 얻는다.",
  "블록 태그를 헤더 해시 H로 바꾼다. H의 블록 번호와 시각, 기본 수수료, 포크 f와 호출 T, 대체 상태 O를 입력으로 고정한다.",
  "원격 createAccessList가 필요한 주소와 슬롯을 예상한다. 헬리오스는 H에서 계정과 저장소 증명을 확인해 ProofDB를 미리 채운다. 여기서는 첫 실행에 필요한 계정과 슬롯을 미리 받지 못했다고 가정한다.",
  "revm이 아직 없는 계정이나 슬롯, 과거 블록 해시를 읽으면 ProofDB에 빠진 항목을 남기고 StateMissing을 알린다. 실행은 여기서 잠시 끝난다.",
  "EVM이 데이터베이스에 대한 가변 참조를 놓으면 비동기로 같은 H의 증명을 가져온다. 검증한 계정과 슬롯만 ProofDB에 넣는다. 증명이 맞지 않거나 보충 중 제공자 오류가 나면 종료한다.",
  "호출 T와 H, 포크와 대체 상태를 유지한 채 revm을 처음부터 다시 실행한다. 이번 예에서는 슬롯 5를 한 번 더 보충한 뒤 다음 시도에서 실행이 끝난다.",
  "Success는 출력 바이트를 돌려준다. Revert는 되돌린 데이터를 담은 오류이고 Halt도 오류다. 가스 추정은 이 실행에서 쓴 gas_used를 돌려준다. 거래 포함이나 미래 상태를 보장하지 않는다.",
] as const;

type PhaseState = "waiting" | "active" | "done";

function phaseState(active: number, phase: number): PhaseState {
  if (active < phase) return "waiting";
  if (active === phase) return "active";
  return "done";
}

const PHASES = [
  ["PIN", "블록 H와 환경, 포크 고정", "latest를 다시 해석하지 않음"],
  ["HINT", "계정과 슬롯 예상", "예상한 값도 증명으로 확인"],
  ["RUN", "revm 첫 실행", "빠진 키는 StateMissing"],
  ["FILL", "같은 H에서 증명 보충", "검증된 값만 저장"],
  ["REPLAY", "같은 입력으로 다시 실행", "다른 키가 빠지면 보충"],
  ["RETURN", "출력과 사용 가스 또는 오류", "모의실행 범위 표시"],
] as const;

function Phase({
  index,
  active,
  code,
  title,
  detail,
}: {
  index: number;
  active: number;
  code: string;
  title: string;
  detail: string;
}) {
  const state = phaseState(active, index);
  return (
    <div
      className={`min-w-0 border-l-2 px-3 py-2.5 ${
        state === "active"
          ? "border-primary bg-primary/[0.055]"
          : state === "done"
            ? "border-foreground/35 bg-background"
            : "border-border bg-background"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-black text-muted-foreground">
          {String(index).padStart(2, "0")} · {code}
        </span>
        <span
          className={`font-mono text-xs font-bold ${
            state === "active"
              ? "text-primary"
              : state === "done"
                ? "text-foreground"
                : "text-muted-foreground/55"
          }`}
        >
          {state === "active" ? "진행" : state === "done" ? "완료" : "대기"}
        </span>
      </div>
      <strong className="mt-1 block break-keep [overflow-wrap:anywhere] text-[11px] leading-4">{title}</strong>
      <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground">
        {detail}
      </p>
    </div>
  );
}

function StateCell({
  label,
  value,
  ready,
}: {
  label: string;
  value: string;
  ready: boolean;
}) {
  return (
    <div className="min-w-0 bg-background px-2 py-2.5">
      <p className="font-mono text-xs font-black text-muted-foreground">{label}</p>
      <p className={`mt-1 break-keep [overflow-wrap:anywhere] text-xs font-bold ${ready ? "text-foreground" : "text-muted-foreground/55"}`}>
        {ready ? value : "아직 없음"}
      </p>
    </div>
  );
}

function CompactScene({ active }: { active: number }) {
  const compact = [
    ["한 요청", "T @ block H → ProofDB → revm → output", "검증한 상태로 로컬에서 직접 실행한다."],
    ["입력 고정", "H · T · block env · fork f · override O", "증명을 받거나 다시 실행할 때 같은 입력을 쓴다."],
    ["상태 미리 채우기", "createAccessList hint → verified account·slot", "실행 횟수를 줄일 수 있다. 값은 H의 증명으로 확인한다."],
    ["첫 실행", "revm read → StateMissing(Basic A)", "Database는 빠진 항목을 기록한 뒤 실행을 중단한다."],
    ["증명으로 보충", "get_account(A, H) → 검증 → 캐시", "EVM을 내려놓고 비동기 요청을 보낸다."],
    ["같은 입력 재실행", "재실행(T, H, f, O) → 슬롯 보충 또는 완료", "같은 입력으로 처음부터 계산해야 한 시점의 상태를 쓴다."],
    ["반환 경계", "Success(output) · Revert(bytes) · Halt(error)", "gas_used는 모의실행 결과다. 포함과 확정은 따로 확인한다."],
  ] as const;
  const [label, title, detail] = compact[active];

  return (
    <div className="grid gap-3">
      <div className="border-l-2 border-primary bg-primary/[0.055] px-3 py-3">
        <p className="font-mono text-xs font-black text-muted-foreground">
          {String(active + 1).padStart(2, "0")} / {LABELS.length} · {label}
        </p>
        <strong className="mt-1.5 block break-keep [overflow-wrap:anywhere] text-sm leading-5">{title}</strong>
        <p className="mt-2 break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground">{detail}</p>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 border-y border-border px-2 py-3 text-center">
        <div>
          <p className="font-mono text-xs font-black text-muted-foreground">REMOTE</p>
          <p className="mt-1 text-xs font-bold">Block · proof · hint</p>
        </div>
        <span aria-hidden className="text-primary">→</span>
        <div>
          <p className="font-mono text-xs font-black text-muted-foreground">LOCAL</p>
          <p className="mt-1 text-xs font-bold">Verify · replay · result</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-px bg-border p-px text-center">
        <StateCell label="ACCOUNT A" value="증명 통과" ready={active >= 4} />
        <StateCell label="SLOT 5" value="value 7" ready={active >= 5} />
        <StateCell label="OUTPUT" value="0x…07" ready={active >= 6} />
      </div>
    </div>
  );
}

export default function ExecutionRpcTraceViz() {
  const scenes = useAnimatedScenes(LABELS.length, 8200, { loop: false });
  const active = scenes.active;
  const progress = active === 0 ? 0 : ((active - 1) / (PHASES.length - 1)) * 100;

  return (
    <VizFrame
      eyebrow="Execution RPC · eth_call 한 건"
      title="빠진 값을 증명으로 채우고 같은 호출을 다시 실행한다"
      description="검증한 블록 H에서 계약 A의 저장 슬롯 5를 읽는 호출이다. 장면을 고르거나 그림에 초점을 두고 방향키로 이동할 수 있다."
      note="H·T·A, 저장 슬롯 5와 값 7, 출력 0x…07은 예시다. 실제 네트워크 주소나 측정값을 쓰지 않았다."
      canvasClassName="px-2 py-2 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-execution-rpc-scene={active}
        tabIndex={0}
        role="group"
        aria-label="헬리오스가 검증한 상태로 eth_call을 실행하는 일곱 장면"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="flex min-h-8 items-center justify-between border-b border-border px-1">
          <strong className="text-xs">
            {String(active + 1).padStart(2, "0")} · {LABELS[active]}
          </strong>
          <span className="font-mono text-xs text-muted-foreground">
            H / T · {active + 1}/{LABELS.length}
          </span>
        </div>

        <div className="mt-3 xl:hidden">
          <CompactScene active={active} />
        </div>

        <div className="mt-3 hidden gap-4 xl:grid xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.25fr)_minmax(0,0.72fr)]">
          <div className="grid content-start gap-2">
            <div className="border-l-2 border-foreground/40 px-3 py-3">
              <p className="font-mono text-xs font-black text-muted-foreground">CALL RECEIPT</p>
              <p className="mt-1 text-xs font-bold">T · to A · read slot 5</p>
              <p className="mt-1 text-xs leading-4 text-muted-foreground">block H · override O · chain schedule</p>
            </div>
            <div className={`border-l-2 px-3 py-3 ${active >= 1 ? "border-primary bg-primary/[0.055]" : "border-border"}`}>
              <p className="font-mono text-xs font-black text-muted-foreground">PINNED SNAPSHOT</p>
              <p className="mt-1 text-xs font-bold">header hash H · state root R</p>
              <p className="mt-1 text-xs leading-4 text-muted-foreground">number · timestamp · base fee · prevrandao</p>
            </div>
            <div className="mt-1 border-y border-border px-2 py-3">
              <div className="relative h-1 bg-border">
                <span
                  aria-hidden
                  className="absolute -top-1 h-3 w-3 -translate-x-1/2 rounded-full bg-primary motion-safe:transition-[left] motion-safe:duration-700"
                  style={{ left: `${progress}%` }}
                />
              </div>
              <p className="mt-3 font-mono text-xs text-muted-foreground">PIN → HINT → RUN → FILL → REPLAY → RETURN</p>
            </div>
          </div>

          <div className="grid gap-px bg-border p-px sm:grid-cols-2">
            {PHASES.map(([code, title, detail], index) => (
              <Phase
                key={code}
                index={index + 1}
                active={active}
                code={code}
                title={title}
                detail={detail}
              />
            ))}
          </div>

          <div className="grid content-start gap-3">
            <div className="grid gap-px bg-border p-px">
              <StateCell label="PROOFDB · ACCOUNT A" value="nonce·balance·code" ready={active >= 4} />
              <StateCell label="PROOFDB · STORAGE" value="slot 5 = 7" ready={active >= 5} />
              <StateCell label="REVM RESULT" value="output 0x…07" ready={active >= 6} />
            </div>
            <div className="border-t border-border pt-3">
              <p className="font-mono text-xs font-black text-muted-foreground">BOUNDARY</p>
              <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs font-bold leading-4">
                호출 결과는 H에서 모의실행한 결과다.
              </p>
              <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground">
                거래 대기열의 수락과 블록 포함, 확정은 따로 확인한다.
              </p>
            </div>
          </div>
        </div>

        <AnimatedSceneControls
          labels={LABELS}
          active={active}
          playing={scenes.playing}
          reducedMotion={scenes.reducedMotion}
          setActive={scenes.setActive}
          setPlaying={scenes.setPlaying}
          playLabel="과정 재생"
        />
      </div>

      <StaticSceneList labels={LABELS} notes={NOTES} />
    </VizFrame>
  );
}
