import SceneShell from "./SceneShell";
import { StoreLanes, type Cell } from "./StoreLanes";

/**
 * 본문 대응: #read — consistent provider는 in-memory canonical head를 먼저 capture하고 그다음 DB snapshot을 연다.
 * 순서를 바꾸면 snapshot을 연 직후 flush가 일어나 두 범위 사이에 빈 구간이 생길 수 있다. 겹치는 최신 범위는 memory가 우선.
 * 디스크 999까지 · memory 1,000~1,002 · 읽는 도중 1,000~1,001 flush는 설명용 가정이다.
 */
const COLUMNS: readonly string[] = ["999", "1000", "1001", "1002"];

interface SceneDef {
  label: string;
  short: string;
  summary: string;
  note: string;
  disk: readonly Cell[];
  mem: readonly Cell[];
  snap: readonly Cell[];
  head: readonly Cell[];
  view: readonly Cell[];
  viewTag: string;
  verdict: string;
  bad?: boolean;
}

const NONE: readonly Cell[] = ["none", "none", "none", "none"];
const DISK_BEFORE: readonly Cell[] = ["has", "none", "none", "none"];
const DISK_AFTER: readonly Cell[] = ["has", "has", "has", "none"];
const MEM_BEFORE: readonly Cell[] = ["none", "has", "has", "has"];
const MEM_AFTER: readonly Cell[] = ["none", "none", "none", "has"];

const SCENES: readonly SceneDef[] = [
  {
    short: "디스크부터",
    label: "디스크의 스냅숏을 먼저 연 경우",
    summary: "디스크는 999까지",
    note: "디스크부터 읽는 시점을 정한다. 이때 디스크에는 999까지 있고 메모리에는 아직 옮기지 않은 1,000부터 1,002까지 있다고 가정한다.",
    disk: DISK_BEFORE, mem: MEM_BEFORE, snap: DISK_BEFORE, head: NONE, view: NONE,
    viewTag: "합치기 전", verdict: "스냅숏을 연 시점의 디스크",
  },
  {
    short: "이동",
    label: "그사이에 디스크로 이동",
    summary: "1,000~1,001 → 디스크",
    note: "디스크의 스냅숏을 연 직후에 1,000과 1,001을 메모리에서 디스크로 옮긴다. 스냅숏은 999까지 그대로이고 메모리에는 1,002만 남는다.",
    disk: DISK_AFTER, mem: MEM_AFTER, snap: DISK_BEFORE, head: NONE, view: NONE,
    viewTag: "합치기 전", verdict: "옮긴 두 블록이 양쪽에서 빠짐",
    bad: true,
  },
  {
    short: "고정",
    label: "그다음에 메모리 구간을 고정",
    summary: "999 + 1,002 → 빈 구간",
    note: "이제 메모리에는 1,002만 있다. 999까지 보이는 디스크와 합치면 1,000과 1,001이 빠진다.",
    disk: DISK_AFTER, mem: MEM_AFTER, snap: DISK_BEFORE, head: MEM_AFTER, view: ["has", "gap", "gap", "has"],
    viewTag: "1,000~1,001 빔", verdict: "두 범위 사이 빈 구간",
    bad: true,
  },
  {
    short: "메모리부터",
    label: "Reth처럼 메모리부터 고정한 경우",
    summary: "고정 범위 1,000~1,002",
    note: "같은 상황에서 메모리에 있는 기준 체인의 끝을 먼저 고정한다. 1,000부터 1,002까지가 여기에 속한다.",
    disk: DISK_BEFORE, mem: MEM_BEFORE, snap: NONE, head: MEM_BEFORE, view: NONE,
    viewTag: "합치기 전", verdict: "메모리 구간부터 고정",
  },
  {
    short: "같은 이동",
    label: "같은 두 블록을 옮겨도",
    summary: "1,000~1,001 → 디스크",
    note: "같은 두 블록을 옮겨도 앞서 고정한 구간은 여전히 1,000부터 1,002까지다.",
    disk: DISK_AFTER, mem: MEM_AFTER, snap: NONE, head: MEM_BEFORE, view: NONE,
    viewTag: "합치기 전", verdict: "고정한 구간은 그대로",
  },
  {
    short: "열기",
    label: "그다음에 디스크의 스냅숏을 연다",
    summary: "겹침 1,000~1,001 · 빈칸 없음",
    note: "이제 디스크에서 1,001까지 보인다. 1,000과 1,001은 양쪽에 겹쳐 메모리를 우선한다. 한 번의 조회에서 999부터 1,002까지 빠짐없이 읽는다.",
    disk: DISK_AFTER, mem: MEM_AFTER, snap: DISK_AFTER, head: MEM_BEFORE, view: ["has", "has", "has", "has"],
    viewTag: "겹치면 메모리 우선", verdict: "빈 구간 없이 한 시점의 값",
  },
];

export default function ReadSnapshotOrderViz() {
  return (
    <SceneShell
      eyebrow="메모리와 디스크의 읽기 순서"
      title="메모리를 먼저 고정하면 옮기는 도중에도 빈 구간이 없다"
      description="위 두 줄은 지금 자료가 있는 곳이다. 가운데 두 줄은 읽기로 정한 구간이다. 맨 아래는 한 번에 읽을 수 있는 블록을 나타낸다. 앞 세 장면은 순서를 뒤집은 경우이고 뒤 세 장면은 Reth의 순서다."
      note="디스크에는 999까지, 메모리에는 1,000부터 1,002까지 두고 조회 중에 1,000과 1,001을 디스크로 옮긴다고 가정한다."
      ariaLabel="메모리 구간과 디스크의 스냅숏을 정하는 순서에 따라 중간에 빠지는 블록이 있을 수 있는 이유"
      scenes={SCENES}
      render={(index) => {
        const scene = SCENES[index];
        return (
          <div className="min-w-0">
            <StoreLanes
              columns={COLUMNS}
              lanes={[
                { name: "디스크 (지금)", cells: scene.disk },
                { name: "현재 메모리", cells: scene.mem, tag: "옮기기 전" },
                { name: "고정한 디스크", cells: scene.snap },
                { name: "고정한 메모리", cells: scene.head },
                { name: "읽을 수 있는 범위", cells: scene.view, tag: scene.viewTag },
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
