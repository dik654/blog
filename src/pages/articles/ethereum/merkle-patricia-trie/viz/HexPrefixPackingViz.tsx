import MptSceneShell from "./MptSceneShell";

/**
 * 본문 대응: #path-encoding — compact hex-prefix 두 예.
 * 홀수 leaf [1,2,3,4,5] → flag 3 → 3 1 2 3 4 5 → 31 23 45.
 * 짝수 extension [a,b] → flag 0 + padding 0 → 0 0 a b → 00 ab.
 * 니블 두 개가 1 byte이므로 flag를 붙인 뒤 전체 니블 수가 짝수여야 bytes로 묶이다.
 */
type CellKind = "flag" | "pad" | "path";
type Cell = readonly [CellKind, string];

const SLOTS = 6;

interface PackScene {
  label: string;
  summary: string;
  cells: readonly Cell[];
  packed: boolean;
  note: string;
}

const SCENES: readonly PackScene[] = [
  {
    label: "잎 경로 5칸",
    summary: "니블 5개 = 홀수",
    cells: [["path", "1"], ["path", "2"], ["path", "3"], ["path", "4"], ["path", "5"]],
    packed: false,
    note: "니블은 4비트 한 칸으로 0부터 f까지 한 글자로 적는다. 1바이트에는 니블 두 개가 들어간다. 잎에 남은 경로는 1·2·3·4·5 다섯 칸이므로 길이가 홀수다.",
  },
  {
    label: "표지 3을 앞에",
    summary: "flag 1개 + 5개 = 6개",
    cells: [["flag", "3"], ["path", "1"], ["path", "2"], ["path", "3"], ["path", "4"], ["path", "5"]],
    packed: false,
    note: "표지 한 칸에 잎이라는 정보와 길이가 홀수라는 정보를 함께 담는다. 이때 표지 값은 3이다. 경로 5칸 앞에 이 표지를 붙이면 6칸이 되어 두 칸씩 짝이 맞는다.",
  },
  {
    label: "잎 경로 묶기",
    summary: "31 23 45 (3 bytes)",
    cells: [["flag", "3"], ["path", "1"], ["path", "2"], ["path", "3"], ["path", "4"], ["path", "5"]],
    packed: true,
    note: "두 칸씩 묶으면 31 · 23 · 45로 3바이트다. 첫 바이트의 상위 4비트는 표지이고 하위 4비트는 경로의 첫 니블 1이다.",
  },
  {
    label: "연장 경로 2칸",
    summary: "니블 2개 = 짝수",
    cells: [["path", "a"], ["path", "b"]],
    packed: false,
    note: "연장 노드의 경로 a·b는 두 칸이다. 길이가 짝수여서 표지 한 칸만 붙이면 3칸이 된다. 두 칸씩 묶을 때 한 칸이 남는다.",
  },
  {
    label: "표지 0과 채움 0",
    summary: "flag + padding + 2개 = 4개",
    cells: [["flag", "0"], ["pad", "0"], ["path", "a"], ["path", "b"]],
    packed: false,
    note: "표지 0은 연장 노드와 짝수 길이를 나타낸다. 뒤에 0을 더 넣어 4칸을 맞춘다. 추가한 칸은 자리만 채우며 경로에는 들어가지 않는다.",
  },
  {
    label: "연장 경로 묶기",
    summary: "00 ab (2 bytes)",
    cells: [["flag", "0"], ["pad", "0"], ["path", "a"], ["path", "b"]],
    packed: true,
    note: "결과는 00 · ab로 2바이트다. 첫 바이트에는 표지와 자리 맞춤용 값이 들어가고 경로는 두 번째 바이트부터 시작한다. 이 규칙을 지켜야 같은 경로를 같은 바이트로 적을 수 있다.",
  },
];

const CELL_STYLE: Record<CellKind, string> = {
  flag: "border-amber-600 bg-amber-500/10 text-amber-800 dark:text-amber-300",
  pad: "border-dashed border-slate-500 bg-muted/40 text-muted-foreground",
  path: "border-primary/70 bg-primary/[0.06] text-foreground",
};

const CELL_NAME: Record<CellKind, string> = { flag: "표지", pad: "채움", path: "경로" };

function NibbleRow({ cells }: { cells: readonly Cell[] }) {
  return (
    <div className="grid grid-cols-6 gap-1.5 sm:gap-2" aria-label="니블 칸">
      {Array.from({ length: SLOTS }, (_, slot) => {
        const cell = cells[slot];
        if (!cell) {
          return <div key={slot} className="h-16 rounded-md border border-dashed border-border/40" aria-hidden />;
        }
        const [kind, value] = cell;
        return (
          <div key={slot} className={`flex h-16 flex-col items-center justify-center rounded-md border ${CELL_STYLE[kind]}`}>
            <span className="font-mono text-lg font-bold leading-6">{value}</span>
            <span className="text-xs leading-4">{CELL_NAME[kind]}</span>
          </div>
        );
      })}
    </div>
  );
}

function ByteRow({ cells, packed }: { cells: readonly Cell[]; packed: boolean }) {
  const pairs = Array.from({ length: SLOTS / 2 }, (_, index) => cells.slice(index * 2, index * 2 + 2));
  return (
    <div className="grid grid-cols-3 gap-1.5 sm:gap-2" aria-label="bytes">
      {pairs.map((pair, index) => {
        const filled = packed && pair.length === 2;
        return (
          <div
            key={index}
            className={`flex h-12 items-center justify-center rounded-md border text-center ${
              filled ? "border-foreground/60 bg-background" : "border-dashed border-border/40"
            }`}
          >
            {filled ? (
              <span className="font-mono text-base font-bold">
                {pair.map(([, value]) => value).join("")}
                <span className="ml-1.5 text-xs font-normal text-muted-foreground">byte {index + 1}</span>
              </span>
            ) : (
              <span className="text-xs text-muted-foreground/60">{packed ? "" : "아직 묶지 않음"}</span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function HexPrefixPackingViz() {
  return (
    <MptSceneShell
      eyebrow="compact hex-prefix · 두 예"
      title="표지를 붙여 니블 수를 짝수로 맞춘 뒤 두 칸씩 묶는다"
      description="경로 앞에 표지를 붙여 바이트로 묶는 규칙을 compact hex-prefix라고 한다. 위 칸은 니블 하나, 아래 칸은 니블 두 개를 묶은 1바이트다. 홀수 길이인 잎의 [1,2,3,4,5]와 짝수 길이인 연장 노드의 [a,b]를 차례로 바꿔 보자."
      note="표지 값은 본문에서 다룬 두 경우만 표시했다. 홀수 길이인 잎의 표지는 3, 짝수 길이인 연장 노드의 표지는 0이다."
      ariaLabel="홀수 길이 잎 경로와 짝수 길이 연장 경로를 compact hex-prefix bytes로 바꾸는 과정"
      scenes={SCENES}
      render={(index) => {
        const scene = SCENES[index];
        return (
          <div className="min-w-0 space-y-3">
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><span className="inline-block h-3 w-3 rounded-sm border border-amber-600 bg-amber-500/10" />flag</span>
              <span className="inline-flex items-center gap-1.5"><span className="inline-block h-3 w-3 rounded-sm border border-dashed border-slate-500 bg-muted/40" />padding</span>
              <span className="inline-flex items-center gap-1.5"><span className="inline-block h-3 w-3 rounded-sm border border-primary/70 bg-primary/[0.06]" />경로 니블</span>
            </div>
            <p className="text-xs font-semibold text-muted-foreground">니블 (4-bit)</p>
            <NibbleRow cells={scene.cells} />
            <p className="text-xs font-semibold text-muted-foreground">bytes (니블 2개씩)</p>
            <ByteRow cells={scene.cells} packed={scene.packed} />
          </div>
        );
      }}
    />
  );
}
