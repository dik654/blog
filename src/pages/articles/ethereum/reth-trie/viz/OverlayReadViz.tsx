import SceneShell from "./TrieSceneShell";

/**
 * 본문 대응: #state-root "Base snapshot과 hashed overlay를 결합합니다" + "Root 비교가 storage write보다 먼저입니다".
 * reader는 parent root에 고정된 DB trie를 base로, execution 변경을 overlay로 우선 적용한다.
 * key A(balance 10→11)는 본문 사례. key D(삭제)와 key F(dirty prefix 밖)는 설명용 가정.
 */
interface Column {
  key: string;
  overlay: string;
  base: string;
  result: string;
  scene: number;
}

const COLUMNS: readonly Column[] = [
  { key: "A", overlay: "balance 11", base: "balance 10", result: "11 · 변경분 우선", scene: 1 },
  { key: "D (예)", overlay: "삭제", base: "값 있음", result: "없음 · 복원하지 않음", scene: 2 },
  { key: "F (예)", overlay: "변경 없음", base: "기존 하위 트리 해시", result: "경로 밖 · 해시 재사용", scene: 3 },
];

const SCENES = [
  {
    label: "두 층을 겹친다",
    summary: "위는 변경분, 아래는 기존 값",
    note: "아래층은 부모 루트 r100에 고정한 데이터베이스의 트라이다. 위층은 블록을 실행해 얻은 계정과 저장 칸의 변경분이다. 같은 키라면 위층부터 본다.",
  },
  {
    label: "A의 새 잔액을 쓴다",
    summary: "10이 아니라 11",
    note: "아래층에는 A의 잔액 10이 남아 있다. 위층에서 11로 바뀌었으므로 11을 쓴다. 부모 트라이는 그대로 둔다.",
  },
  {
    label: "D의 삭제 기록도 값이다",
    summary: "이전 값은 쓰지 않는다",
    note: "위층에서 D를 삭제했다면 아래층에 값이 있어도 D는 없는 것으로 읽는다. 삭제 기록을 건너뛰고 아래층을 읽으면 지운 값이 되살아난다.",
  },
  {
    label: "F의 기존 해시를 쓴다",
    summary: "다시 펼치지 않음",
    note: "바뀐 경로와 겹치지 않는 자식은 아래층의 해시를 쓴다. 서로 다른 시점의 저장 자료를 섞어 읽으면 안 된다.",
  },
  {
    label: "기록에 앞서 루트를 확인한다",
    summary: "일치해야 공개",
    note: "새 루트가 헤더와 일치해야 변경 내역과 트라이 갱신 결과, 처리 지점을 공개한다. 다르면 주소와 저장 칸의 키, 변경 전후의 값과 경로, 노드 표현과 적용 규칙을 기록한다. 잘못된 루트를 기준 체인에 연결하지 않는다.",
  },
] as const;

function cellClass(on: boolean, tone: "plain" | "win" | "warn" = "plain") {
  if (!on) return "border-border text-muted-foreground";
  if (tone === "win") return "border-primary bg-primary/10 text-foreground";
  if (tone === "warn") return "border-amber-600/70 bg-amber-500/10 text-foreground";
  return "border-foreground/40 text-foreground";
}

function OverlayReadFigure({ active }: { active: number }) {
  const layersOn = active === 0;
  return (
    <div className="min-w-0 text-xs leading-5">
      <div className="grid grid-cols-[4.5rem_repeat(3,minmax(0,1fr))] gap-1.5 sm:grid-cols-[7rem_repeat(3,minmax(0,1fr))] sm:gap-2">
        <span />
        {COLUMNS.map((column) => (
          <strong key={column.key} className={`break-keep text-center ${active === column.scene ? "text-primary" : ""}`}>key {column.key}</strong>
        ))}
        <span className={`self-center break-keep font-semibold ${layersOn ? "text-primary" : "text-muted-foreground"}`}>overlay<br />이번 변경</span>
        {COLUMNS.map((column) => (
          <div key={column.key} className={`break-keep rounded-md border px-1.5 py-2 text-center ${cellClass(layersOn || active === column.scene, column.scene === 3 ? "plain" : "win")}`}>{column.overlay}</div>
        ))}
        <span className={`self-center break-keep font-semibold ${layersOn ? "text-primary" : "text-muted-foreground"}`}>base<br />r100 고정</span>
        {COLUMNS.map((column) => (
          <div key={column.key} className={`break-keep rounded-md border px-1.5 py-2 text-center ${active === column.scene && column.scene !== 3 ? "border-border text-muted-foreground line-through" : cellClass(layersOn || active === column.scene, column.scene === 3 ? "win" : "plain")}`}>{column.base}</div>
        ))}
        <span className="self-center break-keep font-semibold text-muted-foreground">읽은 결과</span>
        {COLUMNS.map((column) => (
          <div key={column.key} className={`break-keep rounded-md border px-1.5 py-2 text-center ${cellClass(active === column.scene, column.scene === 2 ? "warn" : "win")}`}>{active >= column.scene ? column.result : "…"}</div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className={`rounded-md border px-3 py-2 ${cellClass(active === 4, "win")}`}>
          <strong>candidate root = header root</strong>
          <span className="block">→ changeset · trie update · checkpoint publish</span>
        </div>
        <div className={`rounded-md border px-3 py-2 ${cellClass(active === 4, "warn")}`}>
          <strong>candidate root ≠ header root</strong>
          <span className="block">→ 원인을 기록하고 기준 체인에 연결하지 않음</span>
        </div>
      </div>
    </div>
  );
}

export default function OverlayReadViz() {
  return (
    <SceneShell
      eyebrow="base + hashed overlay"
      title="같은 키의 변경분을 먼저 보고 필요하면 기존 값을 읽는다"
      description="각 열은 키 하나다. A는 본문 사례이고 D와 F는 삭제와 재사용을 설명하기 위한 예다."
      ariaLabel="부모 트라이 위에 변경분을 얹어 읽고 루트를 확인한 뒤 결과를 기록한다."
      scenes={SCENES}
      render={(active) => <OverlayReadFigure active={active} />}
    />
  );
}
