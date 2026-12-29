import SceneShell from "./TrieSceneShell";

/**
 * 본문 대응: #parallel — 서로 다른 contract의 storage trie는 독립 계산, coordinator가 storage root를 account value에 넣고 account trie root를 계산.
 * 완료 순서는 매번 달라도 account key로 정렬하고 duplicate ownership을 거절. stale parent root를 읽은 worker 결과는 각각 valid해 보여도 결합 root가 틀릴 수 있음.
 * contract C1·C2·C3, account key 순서 C1 < C2 < C3, 두 실행의 완료 순서는 설명용 가정.
 */
const CONTRACTS: readonly string[] = ["C1", "C2", "C3"];
const RUNS: readonly { name: string; order: readonly string[] }[] = [
  { name: "실행 1", order: ["C2", "C3", "C1"] },
  { name: "실행 2", order: ["C3", "C1", "C2"] },
];
/** 정렬은 account key 순서(가정: C1 < C2 < C3)를 따릅니다. */
const SORTED = [...RUNS[0].order].sort((a, b) => CONTRACTS.indexOf(a) - CONTRACTS.indexOf(b));

const SCENES = [
  {
    label: "계약별로 나눠 맡는다",
    summary: "같은 출발점 · 저장 트라이 3개",
    note: "계약마다 저장 트라이가 따로 있다. 같은 시점에서 출발해 각자 저장 루트를 계산할 수 있다. 한 계약에 속한 저장 칸은 같은 트라이 안에서 정해진 키 순서로 처리한다.",
  },
  {
    label: "끝나는 순서는 실행마다 다름",
    summary: "C2→C3→C1 / C3→C1→C2",
    note: "작업이 끝나는 순서는 매번 다를 수 있다. 두 순서는 설명을 위한 예다. 먼저 끝난 것부터 무작정 합치면 실행할 때마다 결과가 달라질 수 있다.",
  },
  {
    label: "계정 키 순서로 모은다",
    summary: `두 번 모두 ${SORTED.join(" · ")}`,
    note: "결과를 받는 쪽에서는 계정 키 순서로 정렬한다. 같은 계정의 결과를 두 작업이 돌려주면 중복으로 보고 거절한다.",
  },
  {
    label: "계정 트라이의 뿌리를 구한다",
    summary: "두 결과의 뿌리가 같다",
    note: "정렬한 저장 루트를 각 계정의 값에 넣고 계정 트라이의 뿌리를 구한다. 입력이 같으므로 작업이 끝난 순서와 상관없이 같은 뿌리가 나와야 한다.",
  },
  {
    label: "예전 자료를 섞으면?",
    summary: "합친 값은 틀릴 수 있다",
    note: "C2 작업만 예전 부모 루트를 읽었다고 하자. 저장 루트 자체는 맞아 보여도 다른 결과와 합친 루트는 틀릴 수 있다. 삭제와 갱신에 서로 다른 시점의 자료를 써도 같은 문제가 생긴다.",
  },
] as const;

function chip(on: boolean, warn = false) {
  if (!on) return "border-border text-muted-foreground";
  return warn ? "border-red-500/70 bg-red-500/10 text-foreground" : "border-primary bg-primary/10 text-foreground";
}

function ParallelMergeFigure({ active }: { active: number }) {
  const stale = active === 4;
  return (
    <div className="min-w-0 space-y-3 text-xs leading-5">
      <div>
        <p className="mb-1.5 font-semibold text-muted-foreground">① 같은 시점에서 출발한 작업</p>
        <div className="grid grid-cols-3 gap-2">
          {CONTRACTS.map((name) => {
            const bad = stale && name === "C2";
            return (
              <div key={name} className={`rounded-md border px-2 py-2 text-center ${chip(active === 0 || bad, bad)}`}>
                <strong className="block">{name} storage</strong>
                <span className="block break-keep">{bad ? "stale parent root" : "→ storage root"}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div>
        <p className="mb-1.5 font-semibold text-muted-foreground">② 끝난 순서 (가정)</p>
        <div className="space-y-1.5">
          {RUNS.map((run) => (
            <div key={run.name} className="grid grid-cols-[3.5rem_repeat(3,minmax(0,1fr))] items-center gap-2">
              <span className="text-muted-foreground">{run.name}</span>
              {run.order.map((name, index) => (
                <span key={name} className={`rounded-md border px-1 py-1 text-center font-mono ${chip(active === 1)}`}>{`${index + 1}. ${name}`}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-1.5 font-semibold text-muted-foreground">③ 계정 키 순서로 합쳐 뿌리 계산</p>
        <div className="grid grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.4fr)] items-center gap-2">
          {SORTED.map((name) => {
            const bad = stale && name === "C2";
            return <span key={name} className={`rounded-md border px-1 py-1 text-center font-mono ${chip(active === 2 || active === 3 || bad, bad)}`}>{name}</span>;
          })}
          <span className={`break-keep rounded-md border px-2 py-1 text-center ${chip(active >= 3, stale)}`}>
            {stale ? "합친 루트가 틀릴 수 있음" : active >= 3 ? "두 번 모두 같은 루트" : "root"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ParallelMergeViz() {
  return (
    <SceneShell
      eyebrow="parallel storage roots"
      title="작업이 끝나는 순서가 달라도 합치는 순서는 같다"
      description="세 계약(C1·C2·C3)의 저장 트라이를 나눠 계산한다. 계약 수와 계정 키 순서 C1 < C2 < C3, 작업이 끝나는 순서는 설명을 위한 예다."
      ariaLabel="각 저장 루트를 따로 계산해 계정 키 순서로 합친다. 예전 자료를 섞을 때 결과가 어떻게 달라지는지도 확인한다."
      scenes={SCENES}
      render={(active) => <ParallelMergeFigure active={active} />}
    />
  );
}
