import MptSceneShell from "./MptSceneShell";

/**
 * 본문 대응: #proof-failures — 같은 작은 trie에서 key와 보낸 node만 바꿔 세 결론(포함·부재·잘못된 증명)을 가른다.
 * trie 모양은 앞 증명 그림과 같은 가정: root node = extension a7 → branch(slot 1·6·c를 채움, 가정) → leaf 355….
 */
type Mark = "ok" | "stop" | "missing" | "bad" | "idle";
type Verdict = "포함" | "부재" | "잘못된 증명";

interface OutcomeScene {
  label: string;
  summary: string;
  key: string;
  marks: readonly Mark[];
  slot: number | null;
  slotEmpty: boolean;
  verdict: Verdict;
  reason: string;
  note: string;
}

const SCENES: readonly OutcomeScene[] = [
  {
    label: "끝까지 이어짐",
    summary: "포함",
    key: "a7 · 1 · 355…",
    marks: ["ok", "ok", "ok", "ok"],
    slot: 1,
    slotEmpty: false,
    verdict: "포함",
    reason: "경로를 끝까지 읽었고 잎의 값까지 연결이 맞는다.",
    note: "루트에서 a7을 지나 1번 칸을 골랐다. 마지막 355…까지 경로가 맞고 잎의 값도 확인했다. 각 단계의 바이트가 상위 참조와 맞으므로 포함 증명이 성립한다.",
  },
  {
    label: "빈칸에서 막힘",
    summary: "부재",
    key: "a7 · 2 · …",
    marks: ["ok", "ok", "stop", "idle"],
    slot: 2,
    slotEmpty: true,
    verdict: "부재",
    reason: "루트에서 확인한 분기 노드의 2번 칸이 비어 있다.",
    note: "a7 다음의 니블이 2인 키를 찾는다고 하자. 루트에서 확인한 분기 노드의 2번 칸은 비어 있다. 따라서 이 키는 해당 루트 아래에 없다.",
  },
  {
    label: "경로 조각이 다름",
    summary: "부재",
    key: "a8 · …",
    marks: ["ok", "stop", "idle", "idle"],
    slot: null,
    slotEmpty: false,
    verdict: "부재",
    reason: "루트에 연결된 연장 노드의 a7은 찾는 경로 a8…과 다르다.",
    note: "a8로 시작하는 키를 찾는다고 가정한다. 검증한 연장 노드 아래의 모든 키는 a7로 시작하므로 a8…은 이 루트 아래에 없다. 이 결론을 내려면 연장 노드가 루트와 연결되어야 한다.",
  },
  {
    label: "중간 노드 누락",
    summary: "잘못된 증명",
    key: "a7 · 1 · 355…",
    marks: ["ok", "ok", "missing", "idle"],
    slot: null,
    slotEmpty: false,
    verdict: "잘못된 증명",
    reason: "연장 노드가 가리키는 분기 노드의 바이트가 증명에 없다.",
    note: "제공자가 보낸 증명에 분기 노드가 빠져 있다. 연장 노드 다음을 확인할 수 없다는 뜻이다. 불완전한 증명을 근거로 계정이 없다고 판단할 수는 없다.",
  },
  {
    label: "참조 불일치",
    summary: "잘못된 증명",
    key: "a7 · 1 · 355…",
    marks: ["ok", "ok", "ok", "bad"],
    slot: 1,
    slotEmpty: false,
    verdict: "잘못된 증명",
    reason: "1번 칸의 참조와 받은 잎의 바이트가 맞지 않는다.",
    note: "분기 노드의 1번 칸까지 확인했지만 전달받은 잎은 그 칸이 가리키는 잎과 다르다. 연결이 끊겼으므로 잎의 내용은 판단에 쓸 수 없고 증명을 거절한다.",
  },
];

const NODES = [
  ["블록 헤더", "stateRoot R"],
  ["Extension", "조각 a7"],
  ["Branch", "16 slots"],
  ["Leaf", "suffix 355…"],
] as const;

const MARK_STYLE: Record<Mark, string> = {
  ok: "border-primary/70 bg-primary/[0.05]",
  stop: "border-amber-600 bg-amber-500/10",
  missing: "border-dashed border-red-600 bg-background",
  bad: "border-red-600 bg-red-500/10",
  idle: "border-border/50 bg-background opacity-50",
};

const MARK_TEXT: Record<Mark, string> = {
  ok: "✓ 확인",
  stop: "■ 여기서 막힘",
  missing: "✕ 증명에 없음",
  bad: "✕ 참조와 다름",
  idle: "도달 안 함",
};

const VERDICT_STYLE: Record<Verdict, string> = {
  포함: "border-primary text-primary",
  부재: "border-amber-600 text-amber-700 dark:text-amber-400",
  "잘못된 증명": "border-red-600 text-red-700 dark:text-red-400",
};

const HEX = "0123456789abcdef".split("");
/** 가정한 branch에서 child가 있는 slot. 찾는 키는 slot 1로, 부재 예는 빈 slot 2로 간다. */
const FILLED_SLOTS: readonly number[] = [1, 6, 12];

function BranchSlots({ slot, slotEmpty, dim }: { slot: number | null; slotEmpty: boolean; dim: boolean }) {
  return (
    <div className={`mt-2 grid grid-cols-8 gap-0.5 ${dim ? "opacity-50" : ""}`} aria-label="분기 노드의 16칸">
      {HEX.map((digit, index) => {
        const filled = FILLED_SLOTS.includes(index);
        const chosen = slot === index;
        const tone = chosen
          ? slotEmpty
            ? "border-amber-600 bg-background text-amber-700 dark:text-amber-400"
            : "border-primary bg-primary text-primary-foreground"
          : filled
            ? "border-primary/60 bg-primary/15 text-foreground"
            : "border-border/60 bg-background text-muted-foreground/60";
        return (
          <span key={digit} className={`flex h-5 items-center justify-center rounded-sm border font-mono text-xs ${tone}`}>
            {digit}
          </span>
        );
      })}
    </div>
  );
}

export default function ProofOutcomeViz() {
  return (
    <MptSceneShell
      eyebrow="같은 트라이 · 다섯 경우"
      title="어디서 멈췄는지가 부재와 잘못된 증명을 가른다"
      description="앞 그림과 같은 트라이에서 찾을 키와 받은 노드만 바꿔 본다. 분기 칸은 니블 0부터 f까지의 자리다. 이 가운데 1, 6, c만 채웠다고 가정한다."
      note="트라이 모양과 키, 각 칸의 상태는 설명을 위한 가정이다. 부재를 확인하려면 경로가 끝난 노드까지 루트와 연결되어야 한다."
      ariaLabel="같은 트라이에서 포함, 두 가지 부재, 두 가지 잘못된 증명이 갈리는 지점"
      scenes={SCENES}
      render={(index) => {
        const scene = SCENES[index];
        return (
          <div className="min-w-0 space-y-3">
            <p className="text-xs text-muted-foreground">
              찾는 키 <span className="ml-1 font-mono text-sm font-bold text-foreground">{scene.key}</span>
            </p>
            <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="루트부터 잎까지 확인한 노드">
              {NODES.map(([kind, detail], nodeIndex) => {
                const mark = scene.marks[nodeIndex];
                return (
                  <li key={kind} className={`min-w-0 rounded-md border px-2 py-2 sm:px-3 ${MARK_STYLE[mark]}`}>
                    <div className="flex items-baseline justify-between gap-2">
                      <strong className="text-sm">{kind}</strong>
                      <span className="font-mono text-xs text-muted-foreground">{nodeIndex === 0 ? "기준" : `node ${nodeIndex}`}</span>
                    </div>
                    <p className="font-mono text-[11px] text-muted-foreground">{detail}</p>
                    {nodeIndex === 2 ? <BranchSlots slot={scene.slot} slotEmpty={scene.slotEmpty} dim={mark === "missing" || mark === "idle"} /> : null}
                    <p className="mt-1.5 text-[11px] font-semibold">{MARK_TEXT[mark]}</p>
                  </li>
                );
              })}
            </ol>
            <div className={`rounded-md border-l-4 bg-background px-3 py-2 ${VERDICT_STYLE[scene.verdict]}`}>
              <p className="text-sm font-bold">결론 · {scene.verdict}</p>
              <p className="mt-0.5 break-keep text-xs leading-5 text-muted-foreground">{scene.reason}</p>
            </div>
          </div>
        );
      }}
    />
  );
}
