import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "전체",
  "공개 요청",
  "공개 조회",
  "공개 응답",
  "엔진 요청",
  "검증",
  "실행 결과",
  "선택 반영",
  "실패 경계",
] as const;

const NOTES = [
  "지갑과 합의 클라이언트가 같은 실행 노드에 JSON-RPC 요청을 보낸다. 아래 두 줄은 첫 입구부터 갈라진다.",
  "지갑이 eth_getBalance(A, latest)를 요청 번호 17로 보낸다. 공개 HTTP를 켜고 Eth 모듈을 허용했어야 이 요청을 처리할 수 있다.",
  "latest가 가리키는 기준 블록은 1,000번이다. Eth 모듈은 그 시점의 상태를 한 번 골라 A의 잔액을 읽는다.",
  "1,001번은 아직 후보다. 지갑은 A의 기존 잔액 100 ETH를 읽는다. 번호 17은 이 응답과 요청을 연결한다.",
  "합의 클라이언트가 전용 주소로 engine_newPayloadV4를 보낸다. HTTP 인증 헤더의 JWT를 먼저 확인하고 그 뒤에 메서드를 찾는다.",
  "V4의 실행 자료와 블롭 해시, 부모 비콘 블록 루트, 실행 요청을 확인한다. 형식과 포크 버전이 맞으면 후보를 합의 엔진에 전달한다.",
  "이 노드가 실행한 결과는 VALID다. 아직 1,001번을 기준으로 삼지는 않았다. 다음 forkchoiceUpdated에서 체인 선택을 받는다.",
  "합의 측이 1,001번을 선택하고 Reth가 이를 반영한다. 다시 eth_getBalance(A, latest)로 조회하면 89.999958 ETH가 보인다.",
  "잘못된 JWT는 인증 단계에서, 잘못된 버전과 필드는 엔진의 검증 단계에서 거절한다. 공개 서버에 메서드가 없으면 등록되지 않았다는 오류를 낸다.",
] as const;

type NodeId =
  | "wallet"
  | "public-listener"
  | "eth-module"
  | "provider"
  | "cl"
  | "auth-listener"
  | "engine-module"
  | "engine-tree";

const PUBLIC_NODES = [
  { id: "wallet", eyebrow: "호출자", title: "지갑 · 애플리케이션", detail: "eth_getBalance · id 17" },
  { id: "public-listener", eyebrow: "공개 서버", title: "HTTP와 WS", detail: "방식별 허용 기능" },
  { id: "eth-module", eyebrow: "메서드", title: "EthApi 처리기", detail: "주소와 블록 시점" },
  { id: "provider", eyebrow: "읽기", title: "상태 조회", detail: "기준 시점의 계정" },
] as const;

const ENGINE_NODES = [
  { id: "cl", eyebrow: "호출자", title: "합의 클라이언트", detail: "검증과 체인 선택" },
  { id: "auth-listener", eyebrow: "인증 경계", title: "전용 서버", detail: "먼저 JWT 확인" },
  { id: "engine-module", eyebrow: "메서드", title: "엔진 API", detail: "포크 버전과 필드" },
  { id: "engine-tree", eyebrow: "실행", title: "합의 엔진", detail: "실행과 선택 반영" },
] as const;

const ACTIVE: ReadonlyArray<readonly NodeId[]> = [
  [...PUBLIC_NODES.map((node) => node.id), ...ENGINE_NODES.map((node) => node.id)],
  ["wallet", "public-listener"],
  ["public-listener", "eth-module", "provider"],
  ["provider", "eth-module", "public-listener", "wallet"],
  ["cl", "auth-listener"],
  ["auth-listener", "engine-module"],
  ["engine-module", "engine-tree", "cl"],
  ["cl", "auth-listener", "engine-module", "engine-tree", "provider", "wallet"],
  ["public-listener", "auth-listener", "engine-module"],
];

const RECEIPTS = [
  ["입구", "공개 조회와 엔진 인증을 분리"],
  ["요청", "eth_getBalance · latest · id 17"],
  ["읽는 시점", "블록 1,000 · A = 100 ETH"],
  ["응답", "id 17 · 100 ETH"],
  ["요청", "id 42 · 후보 1,001"],
  ["형식", "JWT 통과와 V4 형식 확인"],
  ["판정", "VALID · 기준 반영 전"],
  ["선택", "블록 1,001 · A = 89.999958 ETH"],
  ["거절", "인증과 메서드, 규격 오류 구분"],
] as const;

const TRACE = [
  "두 요청이 같은 노드에 도착한다.",
  "지갑 → 공개 서버",
  "공개 서버 → EthApi → 상태 조회",
  "상태 조회 → EthApi → 지갑",
  "합의 측 → 엔진 서버",
  "JWT → 엔진 검증기",
  "엔진 API → 합의 엔진 → 판정",
  "체인 선택 → 기준 상태 변경",
  "실패한 경계에서 즉시 중단",
] as const;

function Lane({
  label,
  relation,
  nodes,
  activeIds,
}: {
  label: string;
  relation: string;
  nodes: ReadonlyArray<{ id: NodeId; eyebrow: string; title: string; detail: string }>;
  activeIds: Set<NodeId>;
}) {
  return (
    <section className="border-t border-border py-3 first:border-t-0" aria-label={`${label} 경로`}>
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <strong className="text-[11px] text-foreground">{label}</strong>
        <span className="text-[10px] text-muted-foreground">{relation}</span>
      </div>
      <div className="grid grid-cols-2 gap-px bg-border p-px lg:grid-cols-4">
        {nodes.map((node, index) => {
          const selected = activeIds.has(node.id);
          return (
            <div
              key={node.id}
              data-rpc-node={node.id}
              data-active={selected ? "true" : "false"}
              className={`relative min-w-0 bg-background p-3 sm:p-4 ${selected ? "ring-2 ring-inset ring-primary" : "opacity-40"}`}
            >
              <span className="font-mono text-[9px] font-black text-primary">{node.eyebrow}</span>
              <strong className="mt-1 block break-keep text-xs leading-5 sm:text-sm">{node.title}</strong>
              <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground sm:text-[11px] sm:leading-5">{node.detail}</span>
              {index < nodes.length - 1 ? (
                <span aria-hidden className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 bg-background px-1 text-primary lg:block">→</span>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function RethRpcBoundaryViz() {
  const scenes = useAnimatedScenes(SCENES.length, 10000, { loop: false });
  const active = scenes.active;
  const activeIds = new Set(ACTIVE[active]);

  return (
    <VizFrame
      eyebrow="같은 노드에 도착한 두 JSON-RPC 요청"
      title="지갑과 합의 클라이언트가 다른 입구를 쓴다"
      description="지갑의 A 잔액 조회와 합의 측의 10 ETH 송금 후보 검증을 나란히 따라간다. 두 요청에서 읽거나 바꿀 수 있는 값이 다르다."
      note="Reth v2.8.1의 커밋 d763342f와 본문에 적은 엔진 API 규격을 기준으로 한다. 블록 번호와 잔액은 노드 지도의 예시다."
      canvasClassName="px-2 py-2 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-rpc-scene={active}
        tabIndex={0}
        role="group"
        aria-label="공개 조회와 JWT로 인증하는 엔진 API의 처리 과정을 비교하는 아홉 장면"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-9 gap-px bg-border p-px" aria-label="두 종류의 RPC 요청을 다루는 아홉 장면">
          {SCENES.map((scene, index) => (
            <div key={scene} className={`min-w-0 bg-background px-0.5 py-2 text-center ${index === active ? "text-primary" : index < active ? "text-foreground" : "text-muted-foreground"}`}>
              <span className="block font-mono text-[8px] font-black">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 hidden break-keep text-[8px] leading-3 lg:block">{scene}</strong>
            </div>
          ))}
        </div>

        <div className="mt-2 border-y border-border px-1 sm:mt-3 sm:px-3">
          <Lane label="공개 JSON-RPC" relation="지갑이 기준 체인의 상태를 읽는다" nodes={PUBLIC_NODES} activeIds={activeIds} />
          <Lane label="인증하는 엔진 API" relation="합의 측이 후보를 검증해 달라고 하고 기준 블록을 고른다" nodes={ENGINE_NODES} activeIds={activeIds} />
        </div>

        <StableSceneStack
          active={active}
          scenes={SCENES.map((_, step) => (
            <div key={step} className="mt-2 grid gap-px bg-border p-px sm:mt-3 sm:grid-cols-[0.75fr_1.25fr]">
              <div className="min-w-0 bg-background p-3">
                <span className="text-[10px] font-bold text-muted-foreground">지금 따라갈 경로</span>
                <strong className="mt-1 block break-keep text-xs leading-5 sm:text-sm">{TRACE[step]}</strong>
              </div>
              <div className="min-w-0 bg-background p-3">
                <span className="text-[10px] font-bold text-muted-foreground">처리 결과</span>
                <strong className="mt-1 block break-keep text-xs leading-5 text-primary sm:text-sm">{RECEIPTS[step][0]} · {RECEIPTS[step][1]}</strong>
              </div>
            </div>
          ))}
        />

        <StableSceneStack
          active={active}
          scenes={SCENES.map((_, step) => {
            const content = NOTES[step];
            return step === active
              ? <p key={step} data-scene-note className="mt-2 min-h-[5.5rem] border-l-2 border-primary/50 pl-3 text-[11px] leading-[1.125rem] text-muted-foreground sm:mt-3 sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>
              : <p key={step} className="mt-2 min-h-[5.5rem] border-l-2 border-primary/50 pl-3 text-[11px] leading-[1.125rem] text-muted-foreground sm:mt-3 sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>;
          })}
        />
        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["전체", "요청", "조회", "응답", "엔진", "검증", "결과", "반영", "실패"]}
          playLabel="재생"
          className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]]:flex-nowrap [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button]:whitespace-nowrap [&_[data-viz-desktop-controls]>button]:px-1 [&_[data-viz-desktop-controls]>button:last-child]:w-24"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
