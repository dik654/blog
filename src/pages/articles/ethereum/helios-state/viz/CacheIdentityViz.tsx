import StateSceneShell from "./StateSceneShell";

/**
 * 본문 대응: #proof-caching — account는 (address, block_hash), storage는 storage_hash 안의 slot,
 * code는 code_hash로 찾는다. Head가 H1에서 H2로 바뀔 때 무엇을 재사용할 수 있는지.
 * S2는 storage root가 달라진 경우를 보이려는 가정이다.
 */

type Mark = "none" | "insert" | "hit" | "miss" | "stale" | "wrong";

interface Row {
  key: string;
  value: string;
  mark: Mark;
}

interface Scene {
  label: string;
  summary: string;
  note: string;
  query: string;
  accountTitle: string;
  account: readonly Row[];
  storage: readonly Row[];
  code: readonly Row[];
}

const EMPTY: Row = { key: "", value: "", mark: "none" };

const SCENES: readonly Scene[] = [
  {
    label: "H1 검증 후 저장",
    summary: "세 캐시의 키가 다르다",
    note: "블록 H1의 계정과 저장소 증명을 모두 확인했다. 계정은 블록마다 바뀔 수 있어 (A, H1)로 찾는다. 저장값은 저장소 해시 S 안의 슬롯 5로, 코드는 코드 해시 C로 찾는다.",
    query: "조회할 블록 H1 · 주소 A · 슬롯 5",
    accountTitle: "key = (address, block_hash)",
    account: [{ key: "(A, H1)", value: "S · C 포함", mark: "insert" }, EMPTY],
    storage: [{ key: "S → slot 5", value: "7", mark: "insert" }, EMPTY],
    code: [{ key: "C", value: "bytecode", mark: "insert" }],
  },
  {
    label: "잠정 헤더가 H2로 바뀐다",
    summary: "(A, H2)가 없어 다시 증명한다",
    note: "잠정 헤더가 H1에서 H2로 바뀌었다. (A, H1)이 남아 있어도 H2의 조회에 답할 수는 없다. H2에서 계정 증명을 새로 확인한다.",
    query: "조회할 블록 H2 · 주소 A · 슬롯 5",
    accountTitle: "key = (address, block_hash)",
    account: [{ key: "(A, H1)", value: "H2에는 사용 불가", mark: "stale" }, { key: "(A, H2)", value: "없음", mark: "miss" }],
    storage: [{ key: "S → slot 5", value: "7", mark: "none" }, EMPTY],
    code: [{ key: "C", value: "bytecode", mark: "none" }],
  },
  {
    label: "같은 S와 C를 다시 확인한다",
    summary: "저장값과 코드를 다시 쓴다",
    note: "H2의 계정 증명에서 같은 저장소 루트 S와 코드 해시 C를 확인했다. 해시로 내용을 구분할 수 있어 저장한 (S, 5)와 C를 H2 조회에도 다시 쓸 수 있다.",
    query: "조회할 블록 H2 · 주소 A · 슬롯 5",
    accountTitle: "key = (address, block_hash)",
    account: [{ key: "(A, H1)", value: "S · C 포함", mark: "none" }, { key: "(A, H2)", value: "S · C 포함", mark: "insert" }],
    storage: [{ key: "S → slot 5", value: "7", mark: "hit" }, EMPTY],
    code: [{ key: "C", value: "bytecode", mark: "hit" }],
  },
  {
    label: "저장소 루트가 바뀌면",
    summary: "S2 칸이 없어 새 증명이 필요하다",
    note: "H2의 계정 증명에서 다른 저장소 루트 S2를 확인했다고 하자. H1에서 확인한 S로는 H2의 슬롯 증명을 검증할 수 없다. S2를 기준으로 저장소 증명을 새로 확인한 뒤 저장한다.",
    query: "조회할 블록 H2 · 주소 A · 슬롯 5",
    accountTitle: "key = (address, block_hash)",
    account: [{ key: "(A, H1)", value: "S · C 포함", mark: "none" }, { key: "(A, H2)", value: "S2 · C 포함", mark: "insert" }],
    storage: [{ key: "S → slot 5", value: "7 · 루트 S일 때만 유효", mark: "stale" }, { key: "S2 → slot 5", value: "없음", mark: "miss" }],
    code: [{ key: "C", value: "bytecode", mark: "hit" }],
  },
  {
    label: "주소만 키로 쓰면",
    summary: "H1 값이 H2의 답으로 나온다",
    note: "주소 A 하나만 캐시 키로 쓰면 H2를 물어도 H1에서 저장한 계정이 나온다. 키에 블록을 구분할 정보가 빠졌기 때문이다.",
    query: "조회할 블록 H2 · 주소 A · 슬롯 5",
    accountTitle: "주소만 키로 쓴 잘못된 설계",
    account: [{ key: "A", value: "H1의 계정", mark: "wrong" }, EMPTY],
    storage: [{ key: "S → slot 5", value: "7", mark: "none" }, EMPTY],
    code: [{ key: "C", value: "bytecode", mark: "none" }],
  },
];

const MARK_TEXT: Record<Mark, string> = {
  none: "",
  insert: "저장",
  hit: "재사용",
  miss: "miss",
  stale: "해당 없음",
  wrong: "다른 블록",
};

const MARK_COLOR: Record<Mark, string> = {
  none: "#94a3b8",
  insert: "#2563eb",
  hit: "#16a34a",
  miss: "#d97706",
  stale: "#94a3b8",
  wrong: "#dc2626",
};

function CacheRow({ row }: { row: Row }) {
  if (!row.key) {
    return <div className="h-[3.25rem] rounded-md border border-dashed border-border/50" aria-hidden />;
  }
  const color = MARK_COLOR[row.mark];
  const dim = row.mark === "stale";
  return (
    <div
      className="flex h-[3.25rem] min-w-0 items-center justify-between gap-2 rounded-md border bg-background px-2.5"
      style={{ borderColor: row.mark === "none" ? undefined : color }}
    >
      <div className={`min-w-0 ${dim ? "opacity-55" : ""}`}>
        <p className={`break-keep [overflow-wrap:anywhere] font-mono text-xs font-bold ${dim ? "line-through" : ""}`}>{row.key}</p>
        <p className="break-keep [overflow-wrap:anywhere] text-[11px] leading-4 text-muted-foreground">{row.value}</p>
      </div>
      <span className="shrink-0 font-mono text-[11px] font-bold" style={{ color }}>
        {MARK_TEXT[row.mark]}
      </span>
    </div>
  );
}

function Table({ title, keyLabel, rows }: { title: string; keyLabel: string; rows: readonly Row[] }) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-bold">{title}</p>
      <p className="mb-1.5 break-keep [overflow-wrap:anywhere] font-mono text-[11px] text-muted-foreground">{keyLabel}</p>
      <div className="space-y-1.5">
        {rows.map((row, i) => (
          <CacheRow key={i} row={row} />
        ))}
      </div>
    </div>
  );
}

function Diagram({ scene }: { scene: Scene }) {
  const codeRows: readonly Row[] = [...scene.code, EMPTY];
  return (
    <div className="min-w-0" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
      <p className="mb-3 rounded-md border border-primary/40 px-3 py-2 font-mono text-xs font-bold text-primary">{scene.query}</p>
      <div className="grid gap-4 sm:grid-cols-3 sm:gap-3">
        <Table title="Account cache" keyLabel={scene.accountTitle} rows={scene.account} />
        <Table title="Storage cache" keyLabel="key = storage_hash → slot" rows={scene.storage} />
        <Table title="Code cache" keyLabel="key = code_hash" rows={codeRows} />
      </div>
    </div>
  );
}

export default function CacheIdentityViz() {
  return (
    <StateSceneShell
      eyebrow="Cache identity"
      title="블록이 바뀌면 계정을 다시 확인하고 해시가 같은 저장값과 코드만 쓴다"
      description="캐시 세 곳은 키가 다르다. 칸에는 검증한 항목만 담는다. H1과 H2는 블록, S는 저장소 루트, C는 코드 해시다."
      ariaLabel="블록이 H1에서 H2로 바뀔 때 계정과 저장소, 코드 캐시에서 다시 쓸 항목"
      scenes={SCENES}
      render={(active) => <Diagram scene={SCENES[active]} />}
    />
  );
}
