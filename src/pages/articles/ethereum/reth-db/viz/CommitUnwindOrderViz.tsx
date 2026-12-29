import SceneShell from "./SceneShell";
import { StoreLanes, type Cell } from "./StoreLanes";

/**
 * 본문 대응: #commit — 정상 저장은 static files → RocksDB → MDBX, unwind는 MDBX → RocksDB → static files.
 * 공개 지점은 MDBX가 commit한 마지막 블록이다. 앞선 저장소가 MDBX보다 잠시 앞서는 것은 허용되고, MDBX만 앞서는 정상 경로는 없다.
 * Unwind 대상(1,000 → 999)과 마지막 장면의 거꾸로 된 순서는 설명용 가정이다.
 */
const COLUMNS: readonly string[] = ["998", "999", "1000"];

interface SceneDef {
  label: string;
  short: string;
  summary: string;
  note: string;
  stat: readonly Cell[];
  rocks: readonly Cell[];
  mdbx: readonly Cell[];
  tip: number;
  check: string;
  bad?: boolean;
}

const BASE: readonly Cell[] = ["has", "has", "none"];
const AHEAD: readonly Cell[] = ["has", "has", "ahead"];
const FULL: readonly Cell[] = ["has", "has", "has"];
const CUT: readonly Cell[] = ["has", "has", "cut"];
const GAP: readonly Cell[] = ["has", "has", "gap"];

const SCENES: readonly SceneDef[] = [
  {
    short: "전",
    label: "저장 전",
    summary: "공개 지점 999",
    note: "세 곳 모두 999까지 기록했다. MDBX에서 마지막으로 확정한 999가 공개 지점이다.",
    stat: BASE, rocks: BASE, mdbx: BASE, tip: 1,
    check: "세 곳이 일치",
  },
  {
    short: "파일",
    label: "01 · 정적 파일 확정",
    summary: "정적 파일 1,000 · 공개 999",
    note: "정적 파일에서 1,000까지 먼저 확정한다. MDBX는 아직 999를 가리켜 1,000을 공개하지 않는다. 정적 파일이 잠시 앞설 수 있다.",
    stat: AHEAD, rocks: BASE, mdbx: BASE, tip: 1,
    check: "정적 파일이 앞섬",
  },
  {
    short: "색인",
    label: "02 · RocksDB 확정",
    summary: "RocksDB 1,000 · 공개 999",
    note: "RocksDB가 이력과 조회 색인에 쓸 묶음을 확정한다. 여전히 999까지만 보인다.",
    stat: AHEAD, rocks: AHEAD, mdbx: BASE, tip: 1,
    check: "두 저장소가 앞섬 · 허용",
  },
  {
    short: "MDBX",
    label: "03 · MDBX 확정",
    summary: "공개 지점 1,000",
    note: "마지막으로 MDBX가 확정하면 1,000까지 보인다. 이 예에서 블록 1,000을 저장했다고 말하는 시점이다.",
    stat: FULL, rocks: FULL, mdbx: FULL, tip: 2,
    check: "세 저장소가 같은 지점",
  },
  {
    short: "복귀 1",
    label: "되돌리기 1 · MDBX부터 999로",
    summary: "공개 지점 999",
    note: "1,000에서 999로 되돌린다고 가정한다. MDBX에서 공개 지점을 먼저 999로 내린다. 다른 두 곳에 남은 1,000의 이력은 공개되지 않는다.",
    stat: AHEAD, rocks: AHEAD, mdbx: CUT, tip: 1,
    check: "다른 두 곳이 앞섬",
  },
  {
    short: "복귀 2",
    label: "되돌리기 2 · RocksDB",
    summary: "색인 999",
    note: "RocksDB에 쓴 1,000의 이력과 색인을 되돌린다. 정적 파일만 1,000에 있다.",
    stat: AHEAD, rocks: CUT, mdbx: CUT, tip: 1,
    check: "정적 파일만 앞섬",
  },
  {
    short: "복귀 3",
    label: "되돌리기 3 · 정적 파일",
    summary: "세 저장소 999",
    note: "정적 파일을 되돌리면 세 곳 모두 999가 된다. 되돌리는 동안에도 공개한 지점에 필요한 자료는 줄곧 세 곳에 있었다.",
    stat: CUT, rocks: CUT, mdbx: CUT, tip: 1,
    check: "세 저장소가 같은 지점",
  },
  {
    short: "거꾸로",
    label: "순서를 바꿔 MDBX부터 확정했다면",
    summary: "공개 1,000인데 자료 없음",
    note: "MDBX가 1,000을 먼저 확정했다고 가정한다. 1,000이 공개돼도 정적 파일과 RocksDB에는 아직 그 이력이 없다. 정상 저장 순서로는 이런 일이 일어나지 않는다.",
    stat: GAP, rocks: GAP, mdbx: FULL, tip: 2,
    check: "MDBX만 앞섬 · 잘못된 순서",
    bad: true,
  },
];

export default function CommitUnwindOrderViz() {
  return (
    <SceneShell
      eyebrow="저장 순서 · 공개 지점"
      title="저장할 때 마지막인 MDBX가 되돌릴 때는 처음이다"
      description="행은 저장소, 열은 블록 번호다. ▼는 MDBX에서 확정한 공개 지점이다. 정상적으로 저장하거나 되돌릴 때 다른 두 곳은 앞설 수 있지만 뒤처지지는 않는다."
      note="되돌릴 블록과 마지막 장면은 예시다. 실제 저장과 되돌리기 순서는 Reth v2.8.1 소스에서 확인했다."
      ariaLabel="저장할 때와 되돌릴 때 세 저장소의 범위와 공개 지점이 바뀌는 과정"
      scenes={SCENES}
      render={(index) => {
        const scene = SCENES[index];
        return (
          <div className="min-w-0">
            <StoreLanes
              columns={COLUMNS}
              tipIndex={scene.tip}
              lanes={[
                { name: "정적 파일", cells: scene.stat },
                { name: "RocksDB", cells: scene.rocks },
                { name: "MDBX", cells: scene.mdbx, tag: "공개 지점을 정함" },
              ]}
            />
            <p
              className="mt-3 rounded border px-3 py-2 text-center text-xs font-bold"
              style={{ borderColor: scene.bad ? "#ef4444" : "#10b981", color: scene.bad ? "#dc2626" : "#047857" }}
            >
              {scene.check}
            </p>
          </div>
        );
      }}
    />
  );
}
