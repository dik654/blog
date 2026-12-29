import ExplainedFormula from "@/components/ui/explained-formula";
import LogReplicationViz from "./viz/LogReplicationViz";
import RaftLogRepairViz from "./viz/RaftLogRepairViz";
import QuorumOverlapViz from "./viz/QuorumOverlapViz";
import RaftCommitViz from "./viz/RaftCommitViz";

export default function LogReplication() {
  return (
    <section id="log-replication" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Raft는 로그의 앞부분과 리더의 임기를 함께 확인한다</h2>
      <LogReplicationViz />
      <RaftLogRepairViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Raft의 임기(term)는 어느 리더의 시기인지 가리키는 논리적인 번호다. 후보가 과반의 표를 얻으면 리더가 된다. 리더는 AppendEntries에 바로 앞 항목의 번호와 임기를 담아 팔로어의 로그가 거기까지 같은지 확인한다. 다른 임기에 쓴 기록과 충돌한다면 그 자리부터 고쳐 앞부분을 맞춘다.
        </p>
      </div>
      <QuorumOverlapViz />
      <ExplainedFormula
        question="복제본 n개 중 f개가 멈춘 뒤에도 과반을 채우고 두 정족수가 겹치려면?"
        idea="과반을 이루는 최소 개수는 q=floor(n/2)+1이다. 이만큼씩 고른 두 집합은 반드시 겹친다. n=2f+1이면 f개가 멈춰도 q개가 남는다."
        formula={String.raw`q=\left\lfloor\frac n2\right\rfloor+1,\qquad |Q_1\cap Q_2|\ge 2q-n`}
        mobileFormula={String.raw`\begin{gathered}
          q=\left\lfloor\frac n2\right\rfloor+1\\
          |Q_1\cap Q_2|\ge 2q-n
        \end{gathered}`}
        annotatedFormula={String.raw`q=\underbrace{\left\lfloor\frac n2\right\rfloor+1}_{\text{절반 초과 최소 수}},\qquad \underbrace{|Q_1\cap Q_2|}_{\text{두 quorum 공통}}\ge \underbrace{2q-n}_{\text{겹침 하한}}`}
        operations={[
          { expression: String.raw`\left\lfloor\frac n2\right\rfloor+1`, annotation: ["전체 복제본의 절반을 넘는 최소 개수","n=5면 q=3이고 2개가 멈춰도 3개가 남는다"] },
          { expression: String.raw`|Q_1\cap Q_2|\ge 2q-n`, annotation: ["두 정족수 크기의 합이 n을 넘는 만큼","반드시 겹친다. 2·3−5=1"] },
        ]}
        terms={[
          { symbol: "n", name: "replica count", description: "고정된 참여자 중 투표에 참여하는 복제본의 총수다." },
          { symbol: "q", name: "majority", description: "선출에 필요한 표나 복제에 필요한 수신 확인(ACK)의 개수다." },
          { symbol: "Q_1,Q_2", name: "quorums", description: "서로 다른 두 선거나 복제의 증거를 이루는 두 집합이다." },
        ]}
        assumptions={["참여자를 고정하고 중단 고장만 가정한다.", "안전성을 지키려면 두 집합에 모두 속한 프로세스의 상태와 Raft의 선거 제한 규칙도 필요하다."]}
        interpretation="n=5이면 q=3이므로 두 집합이 적어도 1곳에서 겹친다. 복제본 2개가 멈춰도 나머지 3개로 합의할 수 있다. 다만 통신이 어떻게 갈라지느냐에 따라 진행이 멈출 수 있다."
      />
      <RaftCommitViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>과반이 저장했다면 어느 임기의 기록인지 살핀다</h3>
        <p>
          리더는 현재 임기의 항목이 과반에 저장됐는지 확인한 뒤 확정한 로그 번호를 앞으로 옮긴다. 현재 임기의 항목이 확정될 때 그 앞에 있는 이전 임기의 항목도 함께 확정된다. 후보의 로그가 투표자의 로그보다 오래됐다면 그 표를 얻지 못한다. 이 선거 제한 규칙 덕분에 확정한 기록을 잃어버릴 후보가 당선되지 않는다.
        </p>
        <p>
          중단 시험에서는 팔로어가 기록을 추가하기 전후, 과반의 ACK를 받기 전후, 리더가 확정하기 전후, 상태 머신이 적용하고 클라이언트에 답하기 사이를 나눈다. 복구한 뒤 확정된 로그 앞부분과 상태 요약값이 같고 미확정 뒷부분만 되돌렸는지 확인한다.
        </p>
      </div>
      <div id="paper-raft" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">논문 읽기 · Raft</p>
        <p className="mt-2 text-sm font-semibold">In Search of an Understandable Consensus Algorithm</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">논문은 합의를 이해하기 쉽도록 리더 선출과 로그 복제, 안전성으로 나눠 설명한다. 참여자 변경과 복제 상태 머신의 구현도 다룬다. 과반의 ACK만으로 내구성과 클라이언트 요청의 정확히 한 번 실행, 비잔틴 장애에 대한 안전성까지 모두 갖춘다는 뜻은 아니다.</p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://raft.github.io/raft.pdf" target="_blank" rel="noreferrer">Raft extended paper 보기</a>
      </div>
    </section>
  );
}
