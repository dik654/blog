import { Link } from "react-router-dom";

import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import VoteBranchViz from "./viz/VoteBranchViz";

export default function RoundState({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="round-state" className="mb-10 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Round 0의 nil과 round 1의 B41은 다른 VoteSet이다</h2>
      <VoteBranchViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Round 0에서 A의 proposal을 받지 못한 validator는 nil에 prevote한다. A와 B의 nil prevote가 75/100이 돼도 B41 같은
          block에 lock이 걸리지는 않는다. 이어서 nil precommit이 75가 되고 timeout이 나면
          <code>enterNewRound(41, 1)</code>이 proposer priority를 앞으로 돌리고 proposal 관련 상태를 비운다.
        </p>
        <div className="not-prose my-4 flex flex-wrap gap-3">
          <CodeViewButton label="enterNewRound()" onClick={() => onCodeRef("enter-new-round", codeRefs["enter-new-round"])} />
          <CodeViewButton label="defaultDoPrevote()" onClick={() => onCodeRef("enter-prevote", codeRefs["enter-prevote"])} />
        </div>
        <h3>Round 1의 B41도 검증을 통과해야 prevote를 받는다</h3>
        <p>
          B가 B41을 제안하면 consensus의 <code>ValidateBlock</code>과 application의 <code>ProcessProposal</code>을 모두 통과해야
          B41에 prevote한다. Proposal이 없거나 어느 한 검증에서 거부되면 nil에 prevote한다. 이미 다른 block을 lock한 node라면 새
          proposal보다 LockedBlock을 앞세운다.
        </p>
        <h3>+2/3 prevote가 가리키는 BlockID에 따라 lock이 달라진다</h3>
        <p>
          어느 BlockID에도 +2/3가 모이지 않으면 nil에 precommit한다. +2/3가 nil일 때도 nil에 precommit하는데, 이때는 기존 lock까지
          푼다. +2/3가 이미 lock한 block이라면 LockedRound만 고쳐 relock하면 된다. 현재 proposal도 locked block도 아닌 block인
          경우에는 lock을 풀고 nil에 precommit할 수밖에 없다.
        </p>
        <p>
          +2/3가 지금의 B41을 가리키면 LockedRound·LockedBlock·BlockParts를 함께 저장하고 B41에 precommit한다. Round 번호가
          커졌다는 이유만으로 lock을 버리지 않는 까닭은 <Link to="/cs/blockchain/bft-theory#safety-liveness">BFT lock과 view change</Link>에서
          이어서 다룬다.
        </p>
        <div className="not-prose my-4 flex flex-wrap gap-3">
          <CodeViewButton label="enterPrecommit()" onClick={() => onCodeRef("enter-precommit", codeRefs["enter-precommit"])} />
        </div>
      </div>
    </section>
  );
}
