import AutobahnSceneShell from "./AutobahnSceneShell";

/**
 * 본문 대응: #commit-recovery 첫 두 문단 — n=4, f=1에서 PrepareQC = Prep-Vote 2f+1=3,
 * 느린 CommitQC = Confirm-Ack 2f+1=3, 빠른 CommitQC = Prep-Vote n=4(Confirm 단계 생략).
 */
const N = 4;
const QUORUM = 3; // 2f+1, f=1

interface PathScene {
  label: string;
  summary: string;
  note: string;
  prepVotes: number;
  /** pending: 느린 경로라면 다음에 올 단계, sent: 진행함, skipped: 빠른 경로라 생략 */
  confirm: "pending" | "sent" | "skipped";
  confirmAcks: number;
  result: string;
}

const SCENES: readonly PathScene[] = [
  {
    label: "준비 표 3개 → PrepareQC",
    summary: "Prep-Vote 3 = 2f+1",
    note: "주 노드가 끝점 목록을 제안하고 복제본 넷 중 셋(2f+1)이 준비 표를 보내면 PrepareQC가 생긴다. 이번 뷰에서 이 목록을 준비했다는 증거다. 아직 확정하지는 않았다.",
    prepVotes: 3,
    confirm: "pending",
    confirmAcks: 0,
    result: "PrepareQC (준비됨)",
  },
  {
    label: "느린 경로에 Confirm 추가",
    summary: "Confirm-Ack 3 = 2f+1 → CommitQC",
    note: "주 노드가 Confirm으로 PrepareQC를 다시 알린다. 확인 응답 셋을 모으면 느린 경로의 CommitQC가 생긴다. 그사이 여러 정상 노드가 PrepareQC를 저장해 두므로 주 노드가 바뀌어도 결정 후보를 복구할 수 있다.",
    prepVotes: 3,
    confirm: "sent",
    confirmAcks: 3,
    result: "느린 CommitQC",
  },
  {
    label: "빠른 경로에 준비 표 4개",
    summary: "Prep-Vote 4 = n → CommitQC",
    note: "넷 모두 준비 표를 보내면 Confirm 단계를 거치지 않고 빠른 경로의 CommitQC를 만든다. 준비 표 n개를 요구하므로 확인 응답 2f+1개로 만든 느린 경로의 CommitQC와 구분해서 기록해야 한다.",
    prepVotes: 4,
    confirm: "skipped",
    confirmAcks: 0,
    result: "빠른 CommitQC",
  },
];

function VoteRow({ title, count, threshold, dim, dimLabel = "생략", marks }: { title: string; count: number; threshold: string; dim: boolean; dimLabel?: string; marks: readonly number[] }) {
  return (
    <div className={`min-w-0 rounded-lg border p-2 sm:p-3 ${dim ? "border-dashed border-border/60" : "border-border"}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-2">
        <p className={`text-xs font-bold ${dim ? "text-muted-foreground/60" : ""}`}>{title}</p>
        <p className={`font-mono text-xs font-bold ${dim ? "text-muted-foreground/60" : "text-primary"}`}>{dim ? dimLabel : `${count}/${N} · ${threshold}`}</p>
      </div>
      <div className="mt-2 grid grid-cols-4 gap-1">
        {Array.from({ length: N }, (_, index) => {
          const filled = !dim && index < count;
          const mark = marks.includes(index + 1);
          return (
            <span
              key={index}
              className={`relative rounded border px-1 py-1.5 text-center text-[11px] font-bold ${
                filled ? "border-primary bg-primary text-primary-foreground" : "border-dashed border-border/60 text-muted-foreground/40"
              } ${mark ? "outline outline-1 outline-offset-2 outline-amber-600" : ""}`}
            >
              {index + 1}표
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function CommitPathsViz() {
  return (
    <AutobahnSceneShell
      eyebrow="끝점 목록을 확정하는 두 경로 · n=4, f=1"
      title="느린 경로는 확인 응답 3개, 빠른 경로는 준비 표 4개로 확정한다"
      description="한 칸은 복제본 한 곳의 표다. 주황 테두리는 기준선(3표 = 2f+1, 4표 = n)이다. Prep-Vote는 제안한 목록에 대한 준비 표, Confirm-Ack는 Confirm 메시지에 대한 확인 응답이다. 뷰(view)는 주 노드 한 곳이 제안을 맡는 회차다."
      ariaLabel="PrepareQC, 느린 CommitQC, 빠른 CommitQC가 만들어지는 세 장면"
      playLabel="확정 경로 비교 재생"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-2">
            <p className="rounded-lg border border-border px-2 py-1.5 text-xs font-semibold">주 노드 → 목록 제안</p>
            <VoteRow title="준비 표 (Prep-Vote)" count={scene.prepVotes} threshold={scene.prepVotes === N ? "n" : "2f+1"} dim={false} marks={[QUORUM, N]} />
            <p className={`rounded-lg border px-2 py-1.5 text-xs font-semibold ${scene.confirm === "sent" ? "border-border" : "border-dashed border-border/60 text-muted-foreground/60"}`}>
              {scene.confirm === "sent" ? "주 노드 → Confirm (PrepareQC를 다시 알림)" : scene.confirm === "pending" ? "Confirm 아직 전 (느린 경로의 다음 단계)" : "Confirm 단계 생략 (빠른 경로)"}
            </p>
            <VoteRow title="확인 응답 (Confirm-Ack)" count={scene.confirmAcks} threshold="2f+1" dim={scene.confirm !== "sent"} dimLabel={scene.confirm === "pending" ? "아직" : "생략"} marks={[QUORUM]} />
            <p className="rounded-lg border border-primary bg-primary/5 px-2 py-2 text-sm font-black text-primary">결과 · {scene.result}</p>
          </div>
        );
      }}
    />
  );
}
