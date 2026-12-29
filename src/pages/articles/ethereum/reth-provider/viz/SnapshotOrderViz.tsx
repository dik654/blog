import SceneShell from "./SceneShell";

/**
 * 본문 대응: #snapshot — memory head를 먼저 잡고 DB snapshot을 나중에 연다.
 * 출발: DB는 995까지, memory에 996~1,000. 그 사이 flush로 996~998이 DB로 옮겨지고 memory에서 지워진다(가정).
 * DB 먼저: 쥔 것 = …995 + 999~1,000 → 996~998 빈칸. Memory 먼저: 쥔 것 = 996~1,000 + …998 → 빈칸 없음.
 */
type Cell = "db" | "mem" | "both" | "gap" | "none";

interface Scene {
  label: string;
  summary: string;
  note: string;
  dbTip: number;
  memFrom: number;
  held: readonly Cell[];
}

const COLS = [995, 996, 997, 998, 999, 1000] as const;
const N: Cell = "none";

const SCENES: readonly Scene[] = [
  {
    label: "출발 상태",
    summary: "디스크 …995 · 메모리 996~1,000",
    note: "디스크에는 995까지 썼다. 996부터 1,000까지는 아직 메모리에만 있다. 두 곳을 합쳐야 1,000까지 읽는다.",
    dbTip: 995,
    memFrom: 996,
    held: [N, N, N, N, N, N],
  },
  {
    label: "순서를 바꾼 경우 ① 디스크부터 읽기",
    summary: "디스크는 995까지",
    note: "디스크의 스냅숏을 열면 이 시점까지 저장한 995까지가 고정된다. 메모리는 아직 읽지 않았다.",
    dbTip: 995,
    memFrom: 996,
    held: ["db", N, N, N, N, N],
  },
  {
    label: "순서를 바꾼 경우 ② 자료 이동",
    summary: "996~998을 디스크로 옮김",
    note: "메모리의 일부를 디스크로 옮기고 메모리에서 지운다. 앞서 연 스냅숏에서는 여전히 995까지만 보인다. 옮기는 범위는 996부터 998까지라고 가정한다.",
    dbTip: 998,
    memFrom: 999,
    held: ["db", N, N, N, N, N],
  },
  {
    label: "순서를 바꾼 경우 ③ 메모리 확인",
    summary: "996~998 어느 쪽에도 없음",
    note: "이제 메모리에는 999와 1,000만 있다. 두 구간을 합쳐도 996부터 998까지 읽을 수 없다.",
    dbTip: 998,
    memFrom: 999,
    held: ["db", "gap", "gap", "gap", "mem", "mem"],
  },
  {
    label: "실제 순서 ① 메모리부터 고정",
    summary: "996~1,000을 고정",
    note: "같은 상황에서 메모리에 남은 체인의 끝을 먼저 고정해 보자. 아직 디스크에 쓰지 않은 996부터 1,000까지를 읽을 수 있다.",
    dbTip: 995,
    memFrom: 996,
    held: [N, "mem", "mem", "mem", "mem", "mem"],
  },
  {
    label: "실제 순서 ② 옮긴 뒤 디스크 읽기",
    summary: "빠진 구간 없음",
    note: "그 뒤 같은 이동이 일어나도 디스크의 스냅숏에서는 998까지 보인다. 996부터 998까지가 겹칠 뿐 빠진 구간은 없다.",
    dbTip: 998,
    memFrom: 999,
    held: ["db", "both", "both", "both", "mem", "mem"],
  },
];

const BLUE = "#2563eb";
const SLATE = "#475569";
const RED = "#dc2626";
const MUTED = "#94a3b8";
const TEXT = "#64748b";

const LABEL_W = 78;
const CELL_W = 44;
const CELL_H = 26;
const ROWS = [
  { key: "db", label: "디스크", y: 22 },
  { key: "mem", label: "메모리", y: 58 },
  { key: "held", label: "읽는 범위", y: 110 },
] as const;
const cx = (index: number) => LABEL_W + index * CELL_W;

function heldStyle(cell: Cell) {
  if (cell === "db") return { fill: "#e2e8f0", stroke: SLATE, text: "DB", color: SLATE };
  if (cell === "mem") return { fill: "#dbeafe", stroke: BLUE, text: "메모리", color: BLUE };
  if (cell === "both") return { fill: "#dbeafe", stroke: BLUE, text: "겹침", color: BLUE };
  if (cell === "gap") return { fill: "#fee2e2", stroke: RED, text: "빈칸", color: RED };
  return { fill: "#ffffff", stroke: MUTED, text: "", color: TEXT };
}

export default function SnapshotOrderViz() {
  return (
    <SceneShell
      eyebrow="읽는 순서"
      title="디스크를 먼저 읽으면 옮기는 중에 빠진 구간이 생길 수 있다"
      description="한 칸이 한 블록이다. 위 두 줄은 두 곳에 실제로 있는 블록이다. 마지막 줄은 정한 시점에서 읽을 수 있는 범위다. 995와 996~1,000은 본문의 예다. 이 중 996~998을 옮긴다고 가정한다."
      ariaLabel="디스크를 먼저 읽으면 996부터 998까지 빠지고 메모리를 먼저 고정하면 모두 읽을 수 있는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <svg viewBox="0 0 360 150" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            {COLS.map((block, index) => (
              <text key={block} x={cx(index) + CELL_W / 2} y={12} textAnchor="middle" fontSize={10.5} fill={TEXT}>{index === 0 ? "…995" : block.toLocaleString("en-US")}</text>
            ))}
            {ROWS.map((row) => (
              <text key={row.key} x={0} y={row.y + CELL_H / 2 + 4} fontSize={10.5} fontWeight={row.key === "held" ? 700 : 400} fill={row.key === "held" ? "#0f172a" : TEXT}>{row.label}</text>
            ))}
            <line x1={0} x2={360} y1={96} y2={96} stroke={MUTED} strokeWidth={1} strokeDasharray="2 3" />
            {COLS.map((block, index) => {
              const inDb = block <= scene.dbTip;
              const inMem = block >= scene.memFrom;
              const held = heldStyle(scene.held[index]);
              return (
                <g key={block}>
                  <rect x={cx(index) + 2} y={22} width={CELL_W - 4} height={CELL_H} rx={3} fill={inDb ? "#e2e8f0" : "#ffffff"} stroke={inDb ? SLATE : MUTED} strokeWidth={1} strokeDasharray={inDb ? undefined : "2 2"} />
                  <rect x={cx(index) + 2} y={58} width={CELL_W - 4} height={CELL_H} rx={3} fill={inMem ? "#dbeafe" : "#ffffff"} stroke={inMem ? BLUE : MUTED} strokeWidth={1} strokeDasharray={inMem ? undefined : "2 2"} />
                  <rect x={cx(index) + 2} y={110} width={CELL_W - 4} height={CELL_H} rx={3} fill={held.fill} stroke={held.stroke} strokeWidth={scene.held[index] === "gap" ? 1.25 : 1} strokeDasharray={scene.held[index] === "none" ? "2 2" : undefined} />
                  {held.text && <text x={cx(index) + CELL_W / 2} y={110 + CELL_H / 2 + 3.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={held.color}>{held.text}</text>}
                </g>
              );
            })}
          </svg>
        );
      }}
    />
  );
}
