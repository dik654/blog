import LogGrid from "./LogGrid";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #log-replication "기록을 과반이 저장했으면 확정해도 될까?".
 * 가정 사례: 서버 5대(q=3), S1이 term 3 leader, commit index 2에서 시작.
 * index 3(t2)은 S1–S3에 있음 → 규칙의 근거는 current-term entry → index 4(t3)가 S1–S3에 저장되면 commit index 4, index 3도 함께 committed.
 * S4(log [t1,t1])가 candidate가 되면 S1–S3은 vote를 주지 않아 최대 2표(S4, S5) < 3.
 */
type Mark = "ok" | "bad" | "probe" | null;
type Row = { name: string; terms: readonly (number | null)[] };

const BEFORE: readonly Row[] = [
  { name: "S1 leader", terms: [1, 1, 2, null] },
  { name: "S2", terms: [1, 1, 2, null] },
  { name: "S3", terms: [1, 1, 2, null] },
  { name: "S4", terms: [1, 1, null, null] },
  { name: "S5", terms: [1, 1, null, null] },
];
const AFTER: readonly Row[] = [
  { name: "S1 leader", terms: [1, 1, 2, 3] },
  { name: "S2", terms: [1, 1, 2, 3] },
  { name: "S3", terms: [1, 1, 2, 3] },
  { name: "S4", terms: [1, 1, null, null] },
  { name: "S5", terms: [1, 1, null, null] },
];

const SCENES = [
  { label: "이전 term entry가 과반에 있음", summary: "index 3(t2) 3/5 · commit index 2", note: "S1은 임기 3의 리더다. 3번은 이전 임기 2에서 만든 항목으로 S1–S3에 있다. 리더는 현재 임기의 항목을 과반이 저장했는지 따져야 하므로 이 칸만 세어 확정한 로그 번호를 옮기지 않는다.", rows: BEFORE, commit: 2, highlight: 3, side: "commit index 2 그대로" },
  { label: "current term entry를 과반에 저장", summary: "index 4(t3) 3/5", note: "리더가 4번에 임기 3의 항목을 쓰고 S2와 S3도 저장했는지 확인한다. 현재 임기의 항목이 과반 q=3을 채웠다.", rows: AFTER, commit: 2, highlight: 4, side: "index 4 과반 저장 확인 · commit index 아직 2" },
  { label: "앞 칸도 함께 committed prefix", summary: "commit index 2 → 4", note: "4번을 확정하면 그 앞의 3번(임기 2)도 함께 확정된다. 아래 초록색 선이 확정된 로그의 앞부분이다.", rows: AFTER, commit: 4, highlight: null, side: "commit index 4" },
  { label: "덜 최신인 log는 당선되지 못함", summary: "S4 최대 2표 < 3", note: "마지막 항목의 임기가 클수록, 임기가 같으면 기록이 길수록 최신 로그다. 마지막이 t3인 S1–S3은 마지막이 t1인 S4에 투표하지 않는다. S4는 자기 표와 S5의 표를 합쳐도 2표라서 확정한 3–4번을 잃어버릴 리더가 당선되지 않는다.", rows: AFTER, commit: 4, highlight: null, side: "S4 candidate → S1–S3 거절" },
] as const;

export default function RaftCommitViz() {
  return (
    <SceneShell
      eyebrow="Commit rule"
      title="현재 임기의 항목을 과반이 저장하면 앞에 있는 이전 임기의 항목도 함께 확정된다"
      description="서버 5대에 과반 3을 가정했다. 위 숫자는 로그 번호, 칸 안은 임기 번호다. 초록색 선은 확정한 번호까지의 로그를 표시한다."
      ariaLabel="Raft leader가 current term entry로 commit index를 옮기고 election restriction이 덜 최신인 후보를 막는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const voteScene = active === 3;
        return (
          <div className="space-y-3">
            <LogGrid
              slots={4}
              commitIndex={scene.commit}
              rows={scene.rows.map((row) => ({
                name: row.name,
                terms: row.terms,
                marks: row.terms.map((term, i): Mark => {
                  if (term === null) return null;
                  if (voteScene) return row.name === "S4" ? "probe" : i === 3 ? "ok" : null;
                  if (scene.highlight === i + 1) return scene.highlight === 4 ? "ok" : "probe";
                  return null;
                }),
              }))}
            />
            <p className="rounded-md border border-border bg-background px-3 py-2 font-mono text-xs sm:text-sm">{scene.side}</p>
          </div>
        );
      }}
    />
  );
}
