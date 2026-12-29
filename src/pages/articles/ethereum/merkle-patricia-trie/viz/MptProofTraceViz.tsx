import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "기준 루트",
  "주소 해시",
  "루트 확인",
  "공통 경로",
  "갈림길",
  "계정 확인",
  "변조 거절",
] as const;

const NOTES = [
  "신뢰할 블록 헤더에서 stateRoot R을 읽는다. 증명에 적힌 루트를 새 기준으로 삼지는 않는다.",
  "계정 주소의 바이트에 Keccak-256을 적용한다. 32바이트를 각각 상위와 하위 4비트로 나누면 경로 64칸이 나온다.",
  "받은 루트 노드의 정규 RLP 표현을 해시해 R과 비교한다. 다르면 더 읽지 않고 증명을 거절한다.",
  "연장 노드가 가리키는 공통 구간 a7과 경로의 첫 부분이 맞는다. 이제 1 · 355…가 남는다.",
  "분기 노드의 16칸에서 다음 니블인 1이 가리키는 칸을 고른다. 그 참조가 실제 하위 노드의 바이트와 맞아야 한다.",
  "잎의 끝부분 355…가 남은 경로와 같다. 잎에 담긴 계정 값을 읽어 잔액이 10인 것까지 확인하면 포함 증명이 끝난다.",
  "같은 경로로 받은 잔액이 12라면 잎의 RLP 표현과 해시가 달라진다. 위로 이어진 참조를 따라가도 루트 R과 맞지 않아 이 증명은 받아들이지 않는다.",
] as const;

const REMAINING = [
  "아직 계산하지 않음",
  "a7 · 1 · 355…",
  "a7 · 1 · 355…",
  "1 · 355…",
  "355…",
  "없음",
  "없음",
] as const;

const CHECK = [
  "header.stateRoot = R",
  "keccak(address) → 64 nibbles",
  "keccak(RLP(root)) = R",
  "extension.path = a7",
  "branch.child[1] = ref(leaf)",
  "leaf.path = 355… · balance = 10",
  "balance 12 → root ≠ R",
] as const;

const VERDICT = ["기준 고정", "경로 준비", "통과", "통과", "통과", "증명 통과", "증명 거절"] as const;

const NODE_LABELS = [
  ["블록 헤더", "stateRoot R"],
  ["Extension", "접두 a7"],
  ["Branch", "slot 1"],
  ["Leaf", "suffix 355… · balance 10"],
] as const;

function activeNodeFor(scene: number) {
  if (scene <= 1) return 0;
  if (scene === 2) return 0;
  if (scene === 3) return 1;
  if (scene === 4) return 2;
  return 3;
}

export default function MptProofTraceViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4800, { loop: false });
  const active = scenes.active;
  const activeNode = activeNodeFor(active);
  const tampered = active === SCENES.length - 1;

  return (
    <VizFrame
      eyebrow="한 계정 증명 · 주소 → stateRoot"
      title="신뢰하는 루트에서 시작해 경로와 값을 함께 확인한다"
      description="한 계정의 잔액이 10임을 확인한다. 화면의 a7 · 1 · 355…는 니블 64개로 이루어진 경로를 줄인 표기다."
      note="주소와 경로, 노드 값은 가정이다. 실제로 확인할 때는 64개 니블과 규칙에 맞게 RLP로 표현한 바이트 전체를 사용한다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-mpt-proof-scene={active}
        tabIndex={0}
        role="group"
        aria-label="이더리움 계정의 포함 증명을 루트부터 잎까지 확인하는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="px-1 py-2">
          <div className="grid grid-cols-2 gap-px bg-border p-px text-xs leading-4 sm:grid-cols-4 sm:text-xs" aria-label="증명 경로">
            {NODE_LABELS.map(([kind, detail], index) => {
              const passed = active > index + 1 || (index === 3 && active >= 5);
              const current = index === activeNode;
              return (
                <div
                  key={kind}
                  className={`min-w-0 bg-background px-2 py-2 sm:px-3 sm:py-3 ${current ? "text-foreground" : "text-muted-foreground"}`}
                >
                  <span className={`mb-1 block h-1 w-9 ${tampered && index === 3 ? "bg-destructive" : current ? "bg-primary" : passed ? "bg-primary/35" : "bg-border"}`} />
                  <strong className="block break-keep">{kind}</strong>
                  <span className="mt-1 block break-words font-mono text-xs sm:text-[11px]">{tampered && index === 3 ? "suffix 355… · balance 12" : detail}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-3 grid gap-px bg-border p-px sm:grid-cols-3" aria-label="현재 검증 상태">
            {([
              ["남은 경로", REMAINING[active]],
              ["이번 확인", CHECK[active]],
              ["판정", VERDICT[active]],
            ] as const).map(([label, value]) => (
              <div key={label} className="min-w-0 bg-background px-3 py-3">
                <p className="text-xs font-bold text-muted-foreground">{label}</p>
                <p className={`mt-1 break-words font-mono text-xs font-bold leading-5 ${tampered && label === "판정" ? "text-destructive" : "text-foreground"}`}>{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 grid items-stretch gap-2 sm:grid-cols-[minmax(0,0.75fr)_auto_minmax(0,1.25fr)] sm:items-center">
            <div className="min-w-0 border border-border bg-background p-3">
              <p className="text-xs font-bold text-muted-foreground">검증 기준</p>
              <p className="mt-2 font-mono text-sm font-black">R</p>
              <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground">블록 헤더에서 가져온 stateRoot</p>
            </div>
            <div aria-hidden className="hidden text-center text-primary sm:block">→</div>
            <div className={`min-w-0 border p-3 ${tampered ? "border-destructive/60 bg-destructive/[0.04]" : active >= 5 ? "border-primary/60 bg-primary/[0.045]" : "border-border bg-background"}`}>
              <p className="text-xs font-bold text-muted-foreground">증명이 만든 결과</p>
              <p className={`mt-2 break-words font-mono text-sm font-black ${tampered ? "text-destructive" : "text-foreground"}`}>
                {tampered ? "R′ = keccak(…balance 12…)" : active >= 5 ? "R = keccak(…balance 10…)" : "경로 확인 중"}
              </p>
              <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground">
                {tampered ? "R′는 신뢰한 R과 다르다." : active >= 5 ? "값에서 위로 계산한 루트가 R과 같다." : "잎의 값은 아직 확인하지 않았다."}
              </p>
            </div>
          </div>

          <div className={`mt-3 border-l-2 pl-3 sm:pl-4 ${tampered ? "border-destructive/60" : "border-primary/50"}`}>
            <p className={`text-xs font-black ${tampered ? "text-destructive" : "text-primary"}`}>
              {String(active + 1).padStart(2, "0")} · {SCENES[active]}
            </p>
            <p data-scene-note className="mt-1 min-h-28 break-keep text-xs leading-5 text-muted-foreground sm:min-h-16 sm:text-sm sm:leading-6">
              {NOTES[active]}
            </p>
          </div>
        </div>

        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["기준", "해시", "루트", "접두", "분기", "계정", "거절"]}
          playLabel="계정 증명 재생"
          className="mt-0 sm:mt-4"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}

export function StateRootNestingViz() {
  const items = [
    ["블록 헤더", "stateRoot R", "전체 계정 상태를 묶는 신뢰 기준"],
    ["계정 트라이", "keccak(address)", "주소에서 계정 값 확인"],
    ["Account RLP", "nonce · balance · storageRoot · codeHash", "계정 값 안의 저장소 루트"],
    ["계약별 저장소 트라이", "keccak(slot)", "저장소 칸의 경로 확인"],
    ["저장 값", "slot → value", "두 증명으로 해당 블록의 값을 확인"],
  ] as const;

  return (
    <VizFrame
      eyebrow="두 겹의 증명"
      title="저장소 한 칸에서 계정의 storageRoot를 거쳐 블록의 stateRoot까지"
      description="저장소 한 칸을 검증하려면 그 칸의 증명과 계정 증명을 이어야 한다."
      note="상태, 거래, 영수증은 각각 별도 트라이에 담는다. 저장소 트라이는 계약마다 따로 있어 전체 개수가 늘 네 개로 정해진 것은 아니다."
    >
      <div className="grid gap-px bg-border p-px lg:grid-cols-5" aria-label="저장소의 값에서 블록 상태 루트까지 이어지는 두 겹의 증명">
        {items.map(([title, key, detail], index) => (
          <div key={title} className="relative min-w-0 bg-background px-4 py-4">
            <p className="font-mono text-xs font-black text-primary">{String(index + 1).padStart(2, "0")}</p>
            <strong className="mt-2 block break-keep text-sm leading-6">{title}</strong>
            <code className="mt-2 block break-words text-xs leading-5 text-foreground/80">{key}</code>
            <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{detail}</p>
          </div>
        ))}
      </div>
    </VizFrame>
  );
}
