import SceneShell from "./SceneShell";

/**
 * 본문 대응: #failure-boundaries (+ #write-read) — Pool 성공·Store 실패, cache가 file보다 먼저 갱신되는 순서,
 * eviction 뒤 miss, corrupt file의 DecodeError와 contains, restart 때 디렉터리 삭제.
 * 쓰기 실패·eviction·손상은 경계를 보이기 위한 가정 상황이다.
 */
type Cell = { text: string; tone: "ok" | "empty" | "bad" | "warn" };

const SCENES: readonly {
  label: string;
  summary: string;
  note: string;
  pool: Cell;
  cache: Cell;
  file: Cell;
  get: Cell;
  contains: Cell;
}[] = [
  {
    label: "대기열 등록 성공",
    summary: "T₀는 대기열에",
    note: "대기열에 T₀를 넣고 잠금을 푼 뒤 S₀를 BlobStore에 따로 저장한다. 두 기록이 항상 함께 바뀌지는 않는다.",
    pool: { text: "T₀ 있음", tone: "ok" },
    cache: { text: "비어 있음", tone: "empty" },
    file: { text: "없음", tone: "empty" },
    get: { text: "—", tone: "empty" },
    contains: { text: "—", tone: "empty" },
  },
  {
    label: "캐시 먼저 갱신",
    summary: "insert_one에서 색인과 캐시 갱신 뒤 파일 쓰기",
    note: "디스크 방식의 insert_one은 S₀를 RLP 형식으로 바꾼다. 버전이 붙은 해시 색인과 사이드카 캐시를 갱신한 뒤 blob_dir/H₀ 파일을 쓴다.",
    pool: { text: "T₀ 있음", tone: "ok" },
    cache: { text: "H₀ → S₀", tone: "ok" },
    file: { text: "쓰는 중", tone: "warn" },
    get: { text: "—", tone: "empty" },
    contains: { text: "—", tone: "empty" },
  },
  {
    label: "파일 쓰기 실패 (가정)",
    summary: "경고와 저장 실패 횟수",
    note: "파일을 쓰지 못하면 BlobStore는 오류를 돌려준다. 대기열 쪽에서는 경고를 남기고 저장 실패 횟수를 센다. 이미 등록한 T₀를 빼지는 않는다.",
    pool: { text: "T₀ 있음", tone: "ok" },
    cache: { text: "H₀ → S₀", tone: "ok" },
    file: { text: "없음", tone: "bad" },
    get: { text: "—", tone: "empty" },
    contains: { text: "—", tone: "empty" },
  },
  {
    label: "같은 프로세스에서 조회",
    summary: "get(H₀) → 캐시에서 찾음",
    note: "get(H₀)은 캐시부터 본다. 파일 쓰기에 실패한 직후에도 같은 프로세스라면 S₀가 돌아올 수 있다. 이 응답만으로는 파일이 없는지 알 수 없다.",
    pool: { text: "T₀ 있음", tone: "ok" },
    cache: { text: "H₀ → S₀", tone: "ok" },
    file: { text: "없음", tone: "bad" },
    get: { text: "S₀ (캐시)", tone: "ok" },
    contains: { text: "true", tone: "ok" },
  },
  {
    label: "캐시에서 밀려난 뒤",
    summary: "get(H₀) → None",
    note: "캐시에서 H₀가 밀려났다고 하자. 다음 get은 파일을 찾지만 파일이 없어 None을 받을 수 있다. 캐시에서 한 번 읽었다고 해서 자료가 디스크에 남는다는 보장은 없다.",
    pool: { text: "T₀ 있음", tone: "ok" },
    cache: { text: "H₀ 밀려남", tone: "empty" },
    file: { text: "없음", tone: "bad" },
    get: { text: "None", tone: "bad" },
    contains: { text: "false", tone: "bad" },
  },
  {
    label: "다른 경우 · 파일 손상",
    summary: "contains true · get DecodeError",
    note: "파일이 있어도 RLP 형식을 해석할 수 없으면 get은 DecodeError를 돌려준다. contains는 캐시나 파일에 있는지만 보므로 true일 수 있다. 따로 요약값이나 기록 세대는 확인하지 않는다.",
    pool: { text: "T₀ 있음", tone: "ok" },
    cache: { text: "H₀ 없음", tone: "empty" },
    file: { text: "있음 · 손상", tone: "warn" },
    get: { text: "DecodeError", tone: "bad" },
    contains: { text: "true", tone: "warn" },
  },
  {
    label: "프로세스 재시작",
    summary: "open에서 이전 블롭 디렉터리 삭제",
    note: "DiskFileBlobStore::open은 이전 블롭 디렉터리를 모두 지우고 새로 만든다. 재시작할 때 로그나 영수증으로 중단된 쓰기를 복구하는 절차는 없다.",
    pool: { text: "—", tone: "empty" },
    cache: { text: "새로 시작", tone: "empty" },
    file: { text: "디렉터리 재생성 · 비어 있음", tone: "empty" },
    get: { text: "None", tone: "bad" },
    contains: { text: "false", tone: "bad" },
  },
];

const TONE: Record<Cell["tone"], string> = {
  ok: "border-primary text-foreground",
  empty: "border-dashed border-border text-muted-foreground",
  bad: "border-red-600 text-red-700 dark:text-red-400",
  warn: "border-amber-600 text-amber-700 dark:text-amber-400",
};

function Box({ title, cell }: { title: string; cell: Cell }) {
  return (
    <div className={`min-w-0 rounded-lg border px-2 py-2 ${TONE[cell.tone]}`}>
      <span className="block text-[10px] font-black tracking-[0.06em] text-muted-foreground">{title}</span>
      <span className="mt-1 block break-keep font-mono text-xs font-bold leading-5">{cell.text}</span>
    </div>
  );
}

export default function CacheFileBoundaryViz() {
  return (
    <SceneShell
      eyebrow="실패 경계"
      title="캐시에는 있고 파일에는 없을 수 있다"
      description="위쪽 세 칸은 자료를 둔 곳이고 아래쪽 두 칸은 그때의 조회 결과다. LRU 캐시는 오래 쓰지 않은 자료부터 내보낸다. 파일을 쓰지 못했거나 캐시에서 밀려났거나 파일이 손상된 경우를 가정한다."
      note="Reth v2.8.1의 디스크 방식을 기준으로 삼았다. 읽기와 쓰기 시간, 캐시에서 찾는 비율, 실제 실패 빈도는 아직 측정하지 않았다."
      ariaLabel="대기열과 사이드카 캐시, 블롭 파일의 상태에 따라 get과 contains의 응답이 달라지는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <Box title="대기열" cell={scene.pool} />
              <Box title="사이드카 캐시" cell={scene.cache} />
              <Box title="BLOB_DIR/H₀" cell={scene.file} />
            </div>
            <div className="text-center text-xs text-muted-foreground" aria-hidden>
              ↓ 조회
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Box title="GET(H₀)" cell={scene.get} />
              <Box title="CONTAINS(H₀)" cell={scene.contains} />
            </div>
          </div>
        );
      }}
    />
  );
}
