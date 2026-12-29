import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = [
  "전체 경로",
  "블록 고정",
  "계정 증명",
  "슬롯 증명",
  "코드 확인",
  "검증 후 저장",
  "반환·거절",
] as const;

const NOTES = [
  "블록 H의 상태 루트 R에서 주소 A와 저장 슬롯 5를 확인한다. 서버가 값과 증명을 보내면 헬리오스가 직접 검증한다.",
  "조회할 블록 H의 헤더에서 상태 루트 R을 읽는다. eth_getProof에도 같은 H를 쓴다.",
  "응답의 nonce, balance, storageHash, codeHash로 기대하는 계정을 구성한다. R 아래 주소 A에 그 값이 있는지 accountProof로 확인한다.",
  "계정 증명에서 확인한 저장소 루트 S를 기준으로 슬롯 5의 기대값과 storageProof를 대조한다.",
  "코드가 필요하면 받은 바이트코드의 Keccak 해시를 계정 증명의 codeHash와 비교한다.",
  "검증이 끝나면 계정은 (A,H), 저장값은 (S,slot), 코드는 codeHash를 키로 삼아 저장한다.",
  "모든 단계가 맞아야 Account를 돌려준다. 루트나 증명, 코드 해시 중 하나라도 맞지 않으면 그 값을 반환하거나 캐시에 넣지 않는다.",
] as const;

type StepState = "idle" | "active" | "done";

function stepState(active: number, index: number): StepState {
  if (active < index) return "idle";
  if (active === index) return "active";
  return "done";
}

function Step({
  index,
  active,
  label,
  title,
  detail,
}: {
  index: number;
  active: number;
  label: string;
  title: string;
  detail: string;
}) {
  const status = stepState(active, index);
  return (
    <div
      className={`min-w-0 border-l-2 px-3 py-3 ${
        status === "active"
          ? "border-primary bg-primary/[0.055]"
          : status === "done"
            ? "border-foreground/35 bg-background"
            : "border-border bg-background"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-black text-muted-foreground">
          {String(index).padStart(2, "0")} · {label}
        </span>
        <span
          className={`font-mono text-xs font-bold ${
            status === "active"
              ? "text-primary"
              : status === "done"
                ? "text-foreground"
                : "text-muted-foreground/55"
          }`}
        >
          {status === "active" ? "확인 중" : status === "done" ? "통과" : "대기"}
        </span>
      </div>
      <strong className="mt-1.5 block break-keep [overflow-wrap:anywhere] text-xs leading-5">{title}</strong>
      <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground">
        {detail}
      </p>
    </div>
  );
}

function CompactScene({ active }: { active: number }) {
  const scenes = [
    {
      label: "한 요청",
      title: "H · R → A · slot 5 → value 7",
      detail: "루트가 이어지는 두 증명을 확인한다.",
    },
    {
      label: "블록 고정",
      title: "block H → header.stateRoot = R",
      detail: "getProof(A,[5])에도 같은 블록 해시 H를 쓴다.",
    },
    {
      label: "계정 증명",
      title: "Verify(R, keccak(A), account, πA)",
      detail: "논스와 잔액, 저장소 루트 S와 코드 해시 C를 한 계정 값으로 확인한다.",
    },
    {
      label: "슬롯 증명",
      title: "Verify(S, keccak(5), 7, πS)",
      detail: "두 번째 루트 S는 앞선 계정 증명에서 확인한 값이어야 한다.",
    },
    {
      label: "코드 확인",
      title: "keccak(bytecode) = C",
      detail: "코드 해시가 C와 다르면 거절한다.",
    },
    {
      label: "검증 후 저장",
      title: "(A,H) · (S,5) · C",
      detail: "값이 유효한 범위에 맞춰 캐시 키도 나눈다.",
    },
    {
      label: "결론",
      title: "모두 통과하면 반환, 하나라도 다르면 거절",
      detail: "슬롯의 부재가 확인되면 값은 0이다. 증명이 잘렸다면 오류다.",
    },
  ] as const;

  const scene = scenes[active];
  return (
    <div className="grid gap-3">
      <div className="border-l-2 border-primary bg-primary/[0.055] px-3 py-3">
        <p className="font-mono text-xs font-black text-muted-foreground">
          {String(active + 1).padStart(2, "0")} / {LABELS.length} · {scene.label}
        </p>
        <strong className="mt-1.5 block break-keep [overflow-wrap:anywhere] text-sm leading-5">
          {scene.title}
        </strong>
        <p className="mt-2 break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground">
          {scene.detail}
        </p>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 border-y border-border px-2 py-3 text-center">
        <div>
          <p className="font-mono text-xs font-black text-muted-foreground">UNTRUSTED</p>
          <p className="mt-1 text-xs font-bold">RPC 값과 증명</p>
        </div>
        <span aria-hidden className="text-primary">→</span>
        <div>
          <p className="font-mono text-xs font-black text-muted-foreground">LOCAL</p>
          <p className="mt-1 text-xs font-bold">검증 또는 거절</p>
        </div>
      </div>
    </div>
  );
}

export default function StateProofTraceViz() {
  const scenes = useAnimatedScenes(LABELS.length, 7600, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="한 요청에서 상태를 확인하는 과정"
      title="블록 H의 상태 루트에서 저장 슬롯 5의 값을 읽는다"
      description="주소 A의 계정과 저장 슬롯 5를 같은 블록에서 확인하는 일곱 장면이다. 그림에 초점을 두고 방향키로 이동할 수 있다."
      note="H·R·A·S·C와 슬롯 5의 값 7은 설명을 위해 붙인 기호와 숫자다. 실제 주소나 측정값은 쓰지 않았다."
      canvasClassName="px-2 py-2 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-state-proof-scene={active}
        tabIndex={0}
        role="group"
        aria-label="검증된 블록에서 계정과 저장값을 확인하는 일곱 장면"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="flex min-h-8 items-center justify-between border-b border-border px-1">
          <strong className="text-xs">
            {String(active + 1).padStart(2, "0")} · {LABELS[active]}
          </strong>
          <span className="font-mono text-xs text-muted-foreground">
            H / R · {active + 1}/{LABELS.length}
          </span>
        </div>

        <div className="mt-3 xl:hidden">
          <CompactScene active={active} />
        </div>

        <div className="mt-3 hidden gap-3 xl:grid xl:grid-cols-[minmax(0,0.86fr)_minmax(0,1.3fr)]">
          <div className="grid content-start gap-2">
            <div className="border-l-2 border-foreground/40 px-3 py-3">
              <p className="font-mono text-xs font-black text-muted-foreground">VERIFIED HEADER</p>
              <p className="mt-1 text-xs font-bold">block H · state root R</p>
            </div>
            <div className="border-l-2 border-primary bg-primary/[0.055] px-3 py-3">
              <p className="font-mono text-xs font-black text-muted-foreground">QUERY</p>
              <p className="mt-1 text-xs font-bold">address A · slot 5 · with code</p>
            </div>
            <div className="mt-1 grid grid-cols-3 gap-px bg-border p-px text-center">
              <div className="bg-background px-2 py-3">
                <p className="font-mono text-xs text-muted-foreground">ACCOUNT KEY</p>
                <p className="mt-1 text-xs font-bold">A + H</p>
              </div>
              <div className="bg-background px-2 py-3">
                <p className="font-mono text-xs text-muted-foreground">STORAGE KEY</p>
                <p className="mt-1 text-xs font-bold">S + 5</p>
              </div>
              <div className="bg-background px-2 py-3">
                <p className="font-mono text-xs text-muted-foreground">CODE KEY</p>
                <p className="mt-1 text-xs font-bold">C</p>
              </div>
            </div>
          </div>

          <div className="grid gap-px bg-border p-px sm:grid-cols-2">
            <Step index={1} active={active} label="ANCHOR" title="블록 H와 상태 루트 R" detail="같은 H로 getProof 요청" />
            <Step index={2} active={active} label="ACCOUNT" title="R → address A → account" detail="저장소 루트 S와 코드 해시 C 확인" />
            <Step index={3} active={active} label="STORAGE" title="S → slot 5 → value 7" detail="계정 증명으로 확인한 S만 사용" />
            <Step index={4} active={active} label="CODE" title="keccak(code) = C" detail="필요하면 바이트코드까지 확인" />
            <Step index={5} active={active} label="CACHE" title="검증한 값만 키별로 저장" detail="(A,H) · (S,5) · C" />
            <Step index={6} active={active} label="RESULT" title="Account 반환 또는 거절" detail="불일치한 값은 저장하거나 반환하지 않음" />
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
