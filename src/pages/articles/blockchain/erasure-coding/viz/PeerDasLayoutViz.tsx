import SceneShell from "./SceneShell";

/**
 * 본문 대응: #two-dimensional — 2D RS square(Celestia 계열)와 EIP-7594 PeerDAS의 배치 차이.
 * 2D: k×k source를 행과 열 두 방향으로 확장. PeerDAS: blob 하나가 한 행, 행만 1차원 확장,
 * 여러 행에서 같은 위치의 cell을 열로 묶어 보관하고 표본을 요청.
 * 그림의 blob 4개, 행 길이 4→8칸은 배치를 보이려는 가정입니다.
 */
const SIZE = 8;
const K = 4;
const BLOBS = 4;
const COLUMN = 5;
const SAMPLES = new Set([5, 18, 35, 60]);

const SCENES = [
  {
    label: "2D square",
    summary: "행과 열 두 방향으로 확장",
    note: "셀레스티아 계열의 2차원 방식은 4×4 원본을 행과 열 방향으로 차례로 늘려 8×8을 만든다. 테두리가 진한 칸은 표본으로 고른 칸의 예시다.",
  },
  {
    label: "PeerDAS 행",
    summary: "블롭 하나가 한 행 · 1차원 확장",
    note: "PeerDAS에서는 블롭마다 행을 1차원 부호로 늘린다. 열 방향으로 새 행을 더하지 않으므로 아래쪽 확장 영역은 비어 있다.",
  },
  {
    label: "PeerDAS 열",
    summary: `같은 위치의 칸을 묶은 ${COLUMN}번 열`,
    note: "여러 행의 같은 위치에 있는 칸을 세로로 묶으면 열이 된다. 열 단위로 보관하고 표본을 요청한다. 격자 구성과 커밋먼트, 복원 기준은 2차원 방식과 다르다.",
  },
] as const;

type Tone = "source" | "rowExt" | "colExt" | "absent";

function toneOf(active: number, r: number, c: number): Tone {
  if (active === 0) {
    if (r < K) return c < K ? "source" : "rowExt";
    return "colExt";
  }
  if (r >= BLOBS) return "absent";
  return c < K ? "source" : "rowExt";
}

const TONE: Record<Tone, string> = {
  source: "border-foreground/30 bg-foreground/10",
  rowExt: "border-[#2563eb]/60 bg-[#2563eb]/15",
  colExt: "border-[#16a34a]/60 bg-[#16a34a]/15",
  absent: "border-dashed border-border bg-transparent",
};

const LEGEND: Record<Tone, string> = {
  source: "원본",
  rowExt: "행 방향 확장",
  colExt: "열 방향 확장",
  absent: "없음",
};

export default function PeerDasLayoutViz() {
  return (
    <SceneShell
      eyebrow="2차원 격자와 PeerDAS"
      title="2차원 방식은 행과 열을 늘리고 PeerDAS는 행만 늘린 뒤 열로 묶는다"
      description="회색은 원본, 파랑은 행 방향으로 늘린 칸, 초록은 열 방향으로 늘린 칸이다. PeerDAS의 블롭 4개와 행 길이 4→8칸은 배치를 설명하기 위한 가정이다."
      ariaLabel="2차원 리드·솔로몬 격자와 PeerDAS에서 행을 늘리고 열로 묶는 방식 비교"
      scenes={SCENES}
      render={(active) => (
        <div className="mx-auto w-full max-w-[420px]">
          <div className="grid grid-cols-[3.25rem_repeat(8,minmax(0,1fr))] gap-1">
            {Array.from({ length: SIZE }, (_, r) => (
              <div key={r} className="contents">
                <div className="flex items-center text-[10px] text-muted-foreground">
                  {active === 0 ? `행${r}` : r < BLOBS ? `블롭 ${r + 1}` : ""}
                </div>
                {Array.from({ length: SIZE }, (_, c) => {
                  const tone = toneOf(active, r, c);
                  const sampled = active === 0 && SAMPLES.has(r * SIZE + c);
                  const inColumn = active === 2 && c === COLUMN && tone !== "absent";
                  return (
                    <div
                      key={c}
                      className={`aspect-square min-w-0 rounded-sm border ${TONE[tone]} ${
                        sampled || inColumn ? "outline outline-1 outline-offset-1 outline-[#d97706]" : ""
                      }`}
                    />
                  );
                })}
              </div>
            ))}
            <div />
            {Array.from({ length: SIZE }, (_, c) => (
              <div key={`c${c}`} className={`pt-1 text-center font-mono text-[10px] ${active === 2 && c === COLUMN ? "font-bold text-[#b45309] dark:text-[#fbbf24]" : "text-muted-foreground"}`}>
                {active === 2 && c === COLUMN ? "↑열" : c}
              </div>
            ))}
          </div>
          <div className="mt-3 flex min-h-[2.5rem] flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
            {(active === 0 ? (["source", "rowExt", "colExt"] as const) : (["source", "rowExt", "absent"] as const)).map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <span className={`inline-block h-3 w-3 rounded-sm border ${TONE[t]}`} />
                {t === "absent" ? "열 방향 확장 없음" : LEGEND[t]}
              </span>
            ))}
            <span className={`flex items-center gap-1.5 ${active === 1 ? "invisible" : ""}`}>
              <span className="inline-block h-3 w-3 rounded-sm border border-border outline outline-1 outline-offset-1 outline-[#d97706]" />
              {active === 0 ? "표본으로 고른 칸" : "열 하나"}
            </span>
          </div>
        </div>
      )}
    />
  );
}
