import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #findnode 의 matcher 문단 — go-ethereum v1.17.8은 raw contact 수가 16에 이르면
 * request를 끝내고, invalid contact는 결과에서 빼지만 raw 수에는 센다. 16개보다 적으면
 * 다음 packet을 기다리다 timeout되지만 그때까지 모은 valid nodes를 쓴다.
 * 12번째 칸 중 하나가 검사 실패, Bob에게 9개뿐인 경우는 설명용 가정이다.
 */
type Cell = "empty" | "valid" | "invalid" | "missing";

const INVALID_SLOT = 4; // 0부터 센 다섯 번째 칸 (가정)

function cells(received: number, total: number): Cell[] {
  return Array.from({ length: 16 }, (_, i) => {
    if (i < received) return i === INVALID_SLOT && total === 16 ? "invalid" : "valid";
    if (i >= total) return "missing";
    return "empty";
  });
}

const SCENES = [
  {
    label: "FINDNODE를 보낸 직후",
    summary: "raw 0 / 16",
    received: 0,
    total: 16,
    status: "다음 NEIGHBORS를 기다림",
    note: "Alice는 Bob의 신원과 발신 IP가 대기 중인 FINDNODE 요청에 맞는 NEIGHBORS만 받는다. 아직 도착한 연락처가 없다.",
  },
  {
    label: "첫 NEIGHBORS 12개",
    summary: "raw 12 · valid 11",
    received: 12,
    total: 16,
    status: "raw 12 < 16 → 계속 기다림",
    note: "Alice는 만료 시각과 각 노드의 IP, UDP·TCP 포트, 공개 키를 검사한다. 한 개가 검사에 실패했다고 가정하자. 수신 수는 12개이고 결과에는 11개가 들어간다.",
  },
  {
    label: "둘째 NEIGHBORS 4개",
    summary: "raw 16 · valid 15",
    received: 16,
    total: 16,
    status: "raw 16 도달 → request 끝",
    note: "받은 수가 16개에 이르면 v1.17.8은 요청을 끝낸다. 검사에 실패한 한 개도 수신 수에 포함하므로 유효한 결과는 15개다.",
  },
  {
    label: "Bob에게 9개뿐이라면 (가정)",
    summary: "raw 9 · valid 9 · timeout",
    received: 9,
    total: 9,
    status: "다음 packet 없음 → timeout, 오류 아님",
    note: "첫 NEIGHBORS 뒤 다음 패킷을 기다리다 응답 기한이 지난다. 이 버전은 패킷을 하나라도 받았다면 시간 초과를 오류로 반환하지 않고 유효한 노드를 쓴다. 응답을 받은 경우와 16개를 다 받은 경우를 따로 센다.",
  },
] as const;

const TONE: Record<Cell, string> = {
  empty: "border-dashed border-border bg-background text-muted-foreground/50",
  valid: "border-emerald-600 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300",
  invalid: "border-red-600 bg-red-500/10 text-red-700 dark:text-red-400",
  missing: "border-dashed border-border/40 text-muted-foreground/40",
};

const MARK: Record<Cell, string> = { empty: "", valid: "✓", invalid: "✗", missing: "–" };

function Packet({ title, items, offset, cols }: { title: string; items: Cell[]; offset: number; cols: string }) {
  return (
    <div className="min-w-0 rounded-lg border border-border/70 p-2">
      <p className="mb-2 text-[11px] font-semibold text-muted-foreground sm:text-xs">{title}</p>
      <div className={`grid ${cols} gap-1`}>
        {items.map((cell, i) => (
          <div
            key={offset + i}
            className={`flex h-7 items-center justify-center rounded-sm border text-xs font-bold transition-colors duration-300 motion-reduce:transition-none ${TONE[cell]}`}
            aria-label={`contact ${offset + i + 1}: ${cell}`}
          >
            {MARK[cell]}
          </div>
        ))}
      </div>
    </div>
  );
}

function MatcherBody({ active }: { active: number }) {
        const scene = SCENES[active];
        const all = cells(scene.received, scene.total);
        const valid = all.filter((c) => c === "valid").length;
        return (
          <div className="min-w-0 space-y-3">
            <div className="grid grid-cols-[3fr_1fr] gap-2">
              <Packet title="NEIGHBORS #1 (최대 12)" items={all.slice(0, 12)} offset={0} cols="grid-cols-6" />
              <Packet title="#2" items={all.slice(12)} offset={12} cols="grid-cols-2" />
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs sm:text-sm">
              <div className="rounded-md border border-border px-1 py-2">
                <span className="block text-muted-foreground">raw 수신</span>
                <span className="font-mono text-base font-bold">{scene.received}</span>
              </div>
              <div className="rounded-md border border-border px-1 py-2">
                <span className="block text-muted-foreground">결과(valid)</span>
                <span className="font-mono text-base font-bold text-emerald-700 dark:text-emerald-400">{valid}</span>
              </div>
              <div className="rounded-md border border-border px-1 py-2">
                <span className="block text-muted-foreground">matcher</span>
                <span className="block text-[11px] font-semibold leading-4 sm:text-xs">{scene.status}</span>
              </div>
            </div>
          </div>
        );
}

export default function NeighborsMatcherViz() {
  return (
    <SceneShell
      eyebrow="NEIGHBORS 수신"
      title="받은 수와 쓸 수 있는 수를 따로 센다"
      description="칸 하나가 연락처 하나다. ✓는 검사를 통과해 결과에 들어간 연락처다. ✗는 검사에 실패했지만 수신 수(raw)에는 포함한다. –는 도착하지 않은 칸이다. go-ethereum v1.17.8을 기준으로 한다."
      ariaLabel="NEIGHBORS 두 packet을 받으며 raw 수와 valid 수가 달라지는 과정"
      scenes={SCENES}
      render={(active) => (
        <StableSceneStack active={active} scenes={SCENES.map((scene, index) => <MatcherBody key={scene.label} active={index} />)} />
      )}
    />
  );
}
