import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import PowerThresholdViz from "./viz/PowerThresholdViz";

export default function VoteHandling({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="vote-handling" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Vote power가 문턱을 넘으면 다음 state 함수로</h2>
      <PowerThresholdViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
      <p>
        B의 prevote가 마지막으로 더해져 B41의 power가 75가 되는 순간 <code>addVote</code>는 개수만 돌려주고 끝내지 않는다.
        현재 round이고 proposal이 다 갖춰졌다면 <code>enterPrecommit</code>을 부른다. 미래 round의 +2/3-any를 먼저 본 node는
        그 round로 건너뛰어 뒤처진 만큼 따라잡는다.
      </p>
      <p>
        Precommit에서도 A와 B의 B41 power가 75가 되면 <code>enterCommit</code>을 부른다. 다만 Commit certificate가 있어도 B41의
        block bytes가 아직 없으면 바로 실행하지 않고, expected PartSet을 잡아 두고 block부터 받는다. 결정 증거와 실행할 data가
        모두 있어야 <code>tryFinalizeCommit</code>이 다음 높이로 넘어간다.
      </p>
      <div className="not-prose my-4 flex flex-wrap gap-3">
        <CodeViewButton label="addVote() transition" onClick={() => onCodeRef("add-vote", codeRefs["add-vote"])} />
        <CodeViewButton label="enterCommit()" onClick={() => onCodeRef("enter-commit", codeRefs["enter-commit"])} />
      </div>
      <h3>머릿수가 아니라 power와 BlockID를 함께 본다</h3>
      <p>
        서명한 사람은 A와 B 둘뿐이어도 power가 75라서 문턱을 넘는다. 거꾸로 validator가 아무리 많아도 같은 BlockID에 모인 power가
        2/3를 넘지 못하면 Commit이 아니다. Nil, absent, 다른 round, 다른 BlockID를 한 합계에 넣지 않는 것도 같은 이유다.
      </p>
      </div>
    </section>
  );
}
