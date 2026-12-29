import LogGrid from "./LogGrid";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #log-replication 첫 문단 — AppendEntries의 이전 entry index·term 확인과 conflicting suffix 수리.
 * 가정 사례: leader(term 3) log = [t1,t1,t3,t3], follower log = [t1,t1,t2,t2] (index 3–4는 commit되지 않은 이전 leader의 entry).
 * 불일치하면 한 칸 앞으로 물러나 다시 묻는 방식은 한 가지 구현 예입니다.
 */
const LEADER = [1, 1, 3, 3] as const;
const FOLLOWER_OLD = [1, 1, 2, 2] as const;

type Mark = "ok" | "bad" | "probe" | null;

const SCENES = [
  { label: "두 로그의 뒷부분이 다르다", summary: "index 1–2 같음 · 3–4 다름", note: "칸 안에는 그 항목을 만든 리더의 임기 번호가 있다. 팔로어의 3–4번에는 이전 임기 2의 리더가 보낸 미확정 항목이 있다(가정).", follower: FOLLOWER_OLD, leaderMarks: [null, null, null, null], followerMarks: [null, null, "bad", "bad"], msg: "아직 보낸 메시지 없음" },
  { label: "바로 앞 항목의 임기가 다름", summary: "prev = index 3 · t3 → 거절", note: "리더가 4번을 보내며 바로 앞 항목이 3번이고 임기가 3인지 묻는다. 팔로어의 3번은 임기 2에 만들어졌다. 앞부분이 다르므로 팔로어가 거절한다.", follower: FOLLOWER_OLD, leaderMarks: [null, null, "probe", null], followerMarks: [null, null, "bad", null], msg: "AppendEntries(prev 3·t3, entry 4)" },
  { label: "한 칸 앞에서 다시 확인", summary: "prev = index 2 · t1 → 일치", note: "리더가 한 칸 앞인 2번의 임기가 1인지 묻는다(가정한 재시도 방식). 팔로어의 2번도 임기 1에 만들어졌으므로 여기까지의 로그는 같다.", follower: FOLLOWER_OLD, leaderMarks: [null, "probe", null, null], followerMarks: ["ok", "ok", null, null], msg: "AppendEntries(prev 2·t1, entry 3–4)" },
  { label: "그 지점부터 덮어씀", summary: "follower = [t1,t1,t3,t3]", note: "팔로어는 2번 뒤에서 충돌하는 두 칸(임기 2)을 지운다. 그 자리에 리더의 항목을 받아 앞부분을 같게 맞춘다.", follower: LEADER, leaderMarks: [null, null, null, null], followerMarks: ["ok", "ok", "ok", "ok"], msg: "Follower 수락 → 같은 log" },
] as const;

export default function RaftLogRepairViz() {
  return (
    <SceneShell
      eyebrow="AppendEntries 일관성 확인"
      title="바로 앞 항목의 번호와 임기가 같은 지점을 찾고 그 뒤만 리더의 기록으로 바꾼다"
      description="칸 하나가 로그 한 항목이다. 위 숫자는 로그 번호, 칸 안은 임기 번호다. 리더의 임기는 3이고 두 로그의 내용은 가정한 사례다."
      ariaLabel="Raft leader와 follower log에서 prev index와 term 확인 후 conflicting suffix를 고치는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="space-y-3">
            <LogGrid
              slots={4}
              rows={[
                { name: "leader", terms: LEADER, marks: scene.leaderMarks as readonly Mark[] },
                { name: "follower", terms: scene.follower, marks: scene.followerMarks as readonly Mark[] },
              ]}
            />
            <p className="rounded-md border border-border bg-background px-3 py-2 font-mono text-xs sm:text-sm">{scene.msg}</p>
          </div>
        );
      }}
    />
  );
}
