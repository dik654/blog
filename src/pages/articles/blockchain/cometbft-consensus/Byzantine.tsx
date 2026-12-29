import { Link } from "react-router-dom";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import ConflictVoteViz from "./viz/ConflictVoteViz";

export default function Byzantine({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="byzantine" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">상충 vote는 Evidence 경로로, Commit은 그대로</h2>
      <ConflictVoteViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          A가 h41/r1/precommit에서 B41에도 다른 BlockID에도 서명했다면 <code>addVote</code>는
          <code>ErrVoteConflictingVotes</code>를 돌려준다. <code>tryAddVote</code>는 두 signed vote를 evidence pool로 보내고 VoteSet에
          이미 있던 항목은 바꾸지 않는다. Evidence의 두 signature와 당시 validator set을 다시 검증하는 구조는
          <Link to="/cs/blockchain/cometbft-types#evidence"> CometBFT 데이터 구조</Link>에서 이어진다.
        </p>
      </div>
      <div className="not-prose my-4 flex flex-wrap gap-3">
        <CodeViewButton label="tryAddVote()" onClick={() => onCodeRef("try-add-vote", codeRefs["try-add-vote"])} />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>다른 round의 vote가 다르다는 것만으로는 이중 서명이 아니다</h3>
        <p>
          Validator는 더 높은 round에서 적법한 POL을 보면 lock을 바꿀 수 있다. Duplicate vote의 좌표에는 height뿐 아니라 round와 type도
          들어간다. 거꾸로 signature가 유효해도 다른 ChainID의 canonical bytes에 서명한 것이면 이 chain의 evidence가 아니다.
        </p>
        <h3>증거를 찾는 쪽과 처벌을 정하는 쪽은 다르다</h3>
        <p>
          Consensus node는 상충 서명을 보존해 gossip과 block inclusion 경로로 넘긴다. 실제 slashing이나 jailing 정책은
          <code>FinalizeBlock</code>에서 misbehavior를 받은 application이 정한다. 그러니 evidence 탐지 수와 처벌 결과를 같은 metric으로
          묶어 보면 어느 단계에서 빠졌는지 알 수 없다.
        </p>
      </div>
    </section>
  );
}
