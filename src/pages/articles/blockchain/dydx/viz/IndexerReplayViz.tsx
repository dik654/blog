import BranchSceneShell from "./BranchSceneShell";

/**
 * 본문 대응: #indexer — 이벤트에 subtype·version·bytes·블록 안의 순서를 붙여 임시 저장소에 모으고,
 * EndBlocker의 ProduceBlock이 블록 묶음을 만들어 전송기가 indexer로 보낸다.
 * 전달 경로의 지연·중복·순서 역전은 height/hash·tx index·이벤트 index·version으로 통제하고,
 * 파생 장부는 보존된 원본 이벤트로 다시 만들며, 분쟁은 확정된 체인 state와 이벤트로 대조한다.
 * 블록 41·42, 이벤트 세 개, version v1, 도착 순서는 모두 설명용 가정이다.
 */
type Tone = "idle" | "active" | "warn" | "done";
type Line = { text: string; tone: Tone };

const L = (text: string, tone: Tone = "idle"): Line => ({ text, tone });

const SCENES: readonly {
  label: string;
  summary: string;
  note: string;
  protocol: readonly Line[];
  wire: readonly Line[];
  indexer: readonly Line[];
  focus: 0 | 1 | 2;
}[] = [
  {
    label: "이벤트에 좌표 붙이기",
    summary: "블록 41 · 임시 저장소",
    note: "블록 41을 실행한다고 가정한다. 각 거래 이벤트에 세부 유형, 버전, 바이트와 블록 안의 순서(거래와 이벤트 순번)를 붙여 임시 저장소에 모은다. 블록을 확정하면 이 저장소는 비워진다.",
    protocol: [L("tx 0 · ev 0 · 주문 · v1", "active"), L("tx 0 · ev 1 · 체결 · v1", "active"), L("tx 1 · ev 0 · 계정 · v1", "active")],
    wire: [L("—"), L(""), L("")],
    indexer: [L("—"), L(""), L("")],
    focus: 0,
  },
  {
    label: "EndBlocker가 블록 묶음 생성",
    summary: "Produce블록 → 전송기",
    note: "EndBlocker에서 ProduceBlock이 블록 41의 이벤트를 한데 묶고 전송기가 인덱서로 보낸다. 이 지점부터는 체인 밖에서 전달된다.",
    protocol: [L("블록 41 묶음 · 이벤트 3개", "done"), L("Produce블록 완료", "done"), L("")],
    wire: [L("블록 41 묶음 전송 중", "active"), L(""), L("")],
    indexer: [L("—"), L(""), L("")],
    focus: 1,
  },
  {
    label: "전달 중 지연·중복·역전",
    summary: "도착 순서 42 → 41 → 41",
    note: "블록 41이 늦어 42가 먼저 오고 41은 두 번 온다고 가정한다. 도착 순서만 따르면 같은 체결을 두 번 더하거나 순서를 뒤집을 수 있다.",
    protocol: [L("블록 41 · 42 생성 순서", "done"), L(""), L("")],
    wire: [L("① 블록 42 먼저 도착 (역전)", "warn"), L("② 블록 41 (지연)", "warn"), L("③ 블록 41 다시 (중복)", "warn")],
    indexer: [L("받은 그대로 쌓으면?", "warn"), L("41의 체결을 두 번 쌓을 수 있음", "warn"), L("42를 41보다 앞에 둘 수 있음", "warn")],
    focus: 1,
  },
  {
    label: "저장 키로 식별",
    summary: "높이와 해시 · 거래 · 이벤트 · 버전",
    note: "블록의 높이와 해시, 거래 순번, 이벤트 순번과 버전을 함께 저장한다. 41이 다시 오면 같은 키로 중복을 알아내고, 높이를 보면 41이 42보다 앞선다는 것을 알 수 있다. 마지막 처리 지점에서 다시 시작한다.",
    protocol: [L("블록 41 · 42 이벤트", "done"), L(""), L("")],
    wire: [L("③ 블록 41 다시", "idle"), L("→ 키가 이미 있음", "done"), L("")],
    indexer: [L("41 · tx 0 · ev 0 · v1", "done"), L("41 · tx 0 · ev 1 · v1", "done"), L("41 · tx 1 · ev 0 · v1 … 42", "done")],
    focus: 2,
  },
  {
    label: "비우고 다시 만들기",
    summary: "보존된 이벤트 → 같은 조회 결과",
    note: "조회 장부를 비운 뒤에도 보관한 원본 이벤트를 높이와 순번대로 다시 넣으면 주문, 체결, 계정 조회 화면이 같은 결과를 보여야 한다.",
    protocol: [L("보존된 원본 이벤트", "active"), L("블록 41 · 42", "active"), L("")],
    wire: [L("재생(replay)", "active"), L(""), L("")],
    indexer: [L("조회 화면 비움 → 재구성", "active"), L("주문 · 체결 · 계정 · 시세", "done"), L("")],
    focus: 2,
  },
  {
    label: "분쟁이 생기면",
    summary: "기준은 확정된 체인",
    note: "인덱서 API의 응답이 체인과 다르면 체인의 확정 상태와 이벤트를 기준으로 대조한다. API가 느리거나 틀려도 정산 기준은 체인이다.",
    protocol: [L("확정된 상태 · 이벤트", "done"), L("← 대조 기준", "done"), L("")],
    wire: [L("—"), L(""), L("")],
    indexer: [L("API 응답", "warn"), L("파생 장부 · 비교 대상", "idle"), L("")],
    focus: 0,
  },
];

const COLS = [
  ["PROTOCOL", "블록 실행 · 임시 저장소"],
  ["전달 경로", "전송기 → 인덱서"],
  ["INDEXER", "저장 키 · 조회 화면"],
] as const;

const LINE_TONE: Record<Tone, string> = {
  idle: "text-muted-foreground",
  active: "text-primary",
  warn: "text-amber-700 dark:text-amber-400",
  done: "text-foreground",
};

export default function IndexerReplayViz() {
  return (
    <BranchSceneShell
      eyebrow="블록 이벤트가 조회 화면이 되기까지"
      title="블록 안에서 이벤트가 생긴 순서로 중복을 찾는다"
      description="체인 안에서 생긴 이벤트가 체인 밖으로 전해져 인덱서의 저장 키와 조회 화면으로 이어진다. 블록 번호, 이벤트 개수와 도착 순서는 설명용 가정이다."
      ariaLabel="dYdX 인덱서가 블록 이벤트를 받고 중복·역전을 식별하며 다시 만드는 여섯 장면"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const columns = [scene.protocol, scene.wire, scene.indexer];
        return (
          <div className="grid gap-3 sm:grid-cols-3">
            {COLS.map(([name, sub], col) => (
              <div key={name} className={`min-w-0 rounded-lg border p-3 ${scene.focus === col ? "border-primary bg-primary/10" : "border-border bg-background"}`}>
                <span className="블록 font-mono text-xs font-bold text-primary">{name}</span>
                <span className="블록 break-keep text-[11px] leading-5 text-muted-foreground">{sub}</span>
                <div className="mt-2 space-y-1">
                  {columns[col].map((line, index) => (
                    <span key={index} className={`${line.text ? "block" : "hidden sm:block"} min-h-5 break-keep font-mono text-xs leading-5 ${LINE_TONE[line.tone]} ${line.tone === "idle" ? "" : "font-bold"}`}>
                      {line.text}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );
      }}
    />
  );
}
