import SceneShell from "./SceneShell";
import { StoreLanes, type Cell } from "./StoreLanes";

/**
 * 본문 대응: #recovery — 재시작 때 각 저장소를 MDBX의 보이는 tip과 비교한다.
 * 앞섬(ahead)은 잘라 내거나 지우고, 뒤처짐(behind)은 prune으로 채울 수 없어 RocksDB는 unwind·rebuild, static files는 오류로 중단.
 * 장면 1~2는 본문의 999/1,000 예, 장면 3~4의 뒤처진 블록 번호는 설명용 가정이다.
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
  statTag: string;
  rocksTag: string;
  verdict: string;
  bad?: boolean;
}

const BASE: readonly Cell[] = ["has", "has", "none"];
const AHEAD: readonly Cell[] = ["has", "has", "ahead"];
const FULL: readonly Cell[] = ["has", "has", "has"];
const CUT: readonly Cell[] = ["has", "has", "cut"];
const GAP: readonly Cell[] = ["has", "has", "gap"];

const SCENES: readonly SceneDef[] = [
  {
    short: "종료",
    label: "MDBX에서 확정하기 전에 종료",
    summary: "1,000 / 1,000 / 999",
    note: "정적 파일과 RocksDB에 블록 1,000을 쓴 뒤 MDBX에서 확정하기 전에 프로그램이 종료됐다. 다시 시작해도 공개 지점은 999다.",
    stat: AHEAD, rocks: AHEAD, mdbx: BASE, tip: 1,
    statTag: "앞섬", rocksTag: "앞섬",
    verdict: "공개 지점 999 · 1,000은 공개하지 않음",
  },
  {
    short: "맞춤",
    label: "앞선 자료를 공개 지점에 맞춤",
    summary: "999 / 999 / 999",
    note: "정적 헤더 파일은 빠짐없이 이어진 마지막 블록까지 남긴다. RocksDB에서는 MDBX의 단계별 처리 지점을 넘어선 이력과 색인을 지운다. 1,000은 공개하지 않는다.",
    stat: CUT, rocks: CUT, mdbx: BASE, tip: 1,
    statTag: "999까지 남김", rocksTag: "넘친 자료 삭제",
    verdict: "앞섬 → 잘라 내거나 지우면 맞춰짐",
  },
  {
    short: "색인 부족",
    label: "RocksDB가 뒤진 경우",
    summary: "1,000 / 999 / 1,000",
    note: "MDBX의 처리 지점은 1,000인데 RocksDB에는 999까지만 있다고 가정한다. 없는 자료는 지운다고 생기지 않는다. 처리 단계를 되돌리고 색인을 다시 만들어야 한다.",
    stat: FULL, rocks: GAP, mdbx: FULL, tip: 2,
    statTag: "일치", rocksTag: "삭제로 해결 불가",
    verdict: "뒤진 부분은 처리 단계를 되돌려 다시 만든다.",
    bad: true,
  },
  {
    short: "파일 부족",
    label: "정적 파일이 뒤진 경우",
    summary: "999 / 1,000 / 1,000",
    note: "MDBX가 1,000을 공개했는데 해당 헤더가 정적 파일에 없다고 가정한다. 필요한 이력이 없어 오류를 반환한다.",
    stat: GAP, rocks: FULL, mdbx: FULL, tip: 2,
    statTag: "헤더가 없음", rocksTag: "일치",
    verdict: "뒤처짐 → 오류로 중단",
    bad: true,
  },
];

export default function ReconcileDirectionViz() {
  return (
    <SceneShell
      eyebrow="재시작 재조정 · 앞섬과 뒤처짐"
      title="더 쓴 부분은 지울 수 있어도 빈 곳은 지워서 채울 수 없다"
      description="행은 저장소, 열은 블록 번호다. ▼는 MDBX가 공개한 지점이다. 그보다 앞서 쓴 자료가 있는지, 있어야 할 자료가 빠졌는지에 따라 복구 방법이 달라진다."
      note="앞의 두 장면은 999와 1,000을 쓴 예다. 뒤의 두 장면에서 저장소가 뒤처진 정도는 가정이다."
      ariaLabel="재시작 때 공개 지점보다 앞서 쓴 경우와 자료가 부족한 경우의 복구 방법"
      scenes={SCENES}
      render={(index) => {
        const scene = SCENES[index];
        return (
          <div className="min-w-0">
            <StoreLanes
              columns={COLUMNS}
              tipIndex={scene.tip}
              lanes={[
                { name: "정적 파일", cells: scene.stat, tag: scene.statTag },
                { name: "RocksDB", cells: scene.rocks, tag: scene.rocksTag },
                { name: "MDBX", cells: scene.mdbx, tag: "복구 기준" },
              ]}
            />
            <p
              className="mt-3 rounded border px-3 py-2 text-center text-xs font-bold"
              style={{ borderColor: scene.bad ? "#ef4444" : "#10b981", color: scene.bad ? "#dc2626" : "#047857" }}
            >
              {scene.verdict}
            </p>
          </div>
        );
      }}
    />
  );
}
