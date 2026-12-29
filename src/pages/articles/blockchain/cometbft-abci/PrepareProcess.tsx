import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import CandidateCacheViz from "./viz/CandidateCacheViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ABCI_PROPOSAL } from "./viz/sectionHeads.shorts";

export default function PrepareProcess({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="prepare-process" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Prepare는 후보를 만들고 Process는 같은 후보를 판정한다</h2>
      <ShortExplainer spec={ABCI_PROPOSAL} />
      <div className="not-prose mb-6 grid gap-px bg-border p-px sm:grid-cols-2" aria-label="PrepareProposal과 ProcessProposal의 입력과 출력 비교">
        <div className="bg-background p-4">
          <span className="text-[9px] font-black text-primary">PROPOSER · PREPARE</span>
          <p className="mt-2 break-keep text-sm font-bold leading-6">raw [T지급, T만료, T스테이킹]</p>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">빼기·더하기·순서 바꾸기 가능 → [T스테이킹, T지급]</p>
          <p className="mt-3 border-t border-border pt-3 text-xs font-bold">출력: B41에 넣을 transaction bytes</p>
        </div>
        <div className="bg-background p-4">
          <span className="text-[9px] font-black text-primary">ALL VALIDATORS · PROCESS</span>
          <p className="mt-2 break-keep text-sm font-bold leading-6">같은 S40 + 같은 B41</p>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">node-local clock·randomness·remote API 제외</p>
          <p className="mt-3 border-t border-border pt-3 text-xs font-bold">출력: 모두 같은 ACCEPT 또는 REJECT</p>
        </div>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Proposer 쪽 application은 raw proposal(mempool에서 그대로 모은 목록)에서 T만료를 빼고 T스테이킹을 앞으로 옮기거나, 새
          transaction을 더할 수 있다. 이 선택에는 그 node만의 정책을 써도 되므로 결과가 결정적일 필요는 없다. 다만 돌려주는 transaction
          bytes의 합이 <code>max_tx_bytes</code>를 넘으면 안 된다.
        </p>
        <p>
          반대로 ProcessProposal은 validator들이 같은 B41과 S40을 검사하는 자리라서, ACCEPT와 REJECT가 갈리지 않도록 결정적이어야 한다.
        </p>
      </div>
      <div className="not-prose my-4 flex flex-wrap gap-3">
        <CodeViewButton
          label="CreateProposalBlock"
          onClick={() => onCodeRef("create-proposal-block", codeRefs["create-proposal-block"])}
        />
      </div>
      <ExplainedFormula
        question="정상 validator 둘이 같은 proposal을 받으면 왜 같은 판정을 내야 할까?"
        idea={<>판정 함수에는 committed state, proposal bytes, protocol context만 넣고, local clock·randomness·remote API처럼 node마다 달라지는 값은 뺀다.</>}
        formula={String.raw`d=G(S_h,B,C_h)`}
        annotatedFormula={String.raw`\underbrace{d}_{\text{ACCEPT 또는 REJECT}}=G(\underbrace{S_h}_{\text{committed state}},\underbrace{B}_{\text{같은 proposal bytes}},\underbrace{C_h}_{\text{height·time 등 context}})`}
        operations={[
          { expression: String.raw`G(S_h,B,C_h)`, annotation: ["모든 node가 공유하는 세 입력만으로","ProcessProposal 판정을 계산한다","local clock·remote API는 입력에서 제외"] },
        ]}
        terms={[
          { symbol: "S_h", name: "Committed state", description: "높이 h 직전에 저장을 마친(committed) application state다." },
          { symbol: "B", name: "Proposal", description: "모두가 똑같이 검사하는 proposal block의 bytes다." },
          { symbol: "C_h", name: "Protocol context", description: "Request가 알려 주는 height·time·last commit·proposer 같은 주변 정보다." },
          { symbol: "G", name: "Validation function", description: "ProcessProposal의 판정 함수다. 같은 입력에는 늘 같은 답을 낸다(deterministic)." },
        ]}
        assumptions={["정상 node는 같은 application binary·configuration과 똑같은 committed input을 쓴다.", "Local clock, 순서가 정해지지 않은 순회, 원격 서비스 응답처럼 합의 입력 밖에 있는 값은 판정에 쓰지 않는다.", "ACCEPT는 block이 commit됐거나 transaction이 성공했다는 뜻이 아니라, prevote할 수 있는 후보라는 뜻이다."]}
        interpretation="S_h·B·C_h가 같으면 d도 같아야 한다. 일부 node만 REJECT하면 안전성(safety)보다 진행성(liveness)이 먼저 무너져, 정족수(quorum)를 채우지 못할 수 있다."
      />
      <div className="not-prose my-4 flex flex-wrap gap-3">
        <CodeViewButton
          label="ProcessProposal"
          onClick={() => onCodeRef("process-proposal", codeRefs["process-proposal"])}
        />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>정상 proposer가 만든 B41은 정상 validator가 받아들여야 한다</h3>
        <p>
          공식 요구사항에 따르면, 정상(correct) proposer가 준비한 proposal은 정상 수신자의 ProcessProposal에서 ACCEPT를 받아야 한다. 많은
          validator가 같은 버그를 지니고 있으면 다 같이 nil(빈 값)에 prevote해서 진행이 막힐 수 있기 때문이다.
        </p>
        <p>
          Proposer 자신도 ProcessProposal을 부를 수 있지만, 장애 상황에서는 이전 Prepare 결과가 도착하거나 Process가 아예 불리지 않을
          수도 있다. 그러므로 “Prepare 직후 Process가 정확히 한 번 온다”는 순서에 정확성을 기대면 안 된다.
        </p>
      </div>
      <CandidateCacheViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>Candidate state는 block hash마다 따로 둔 cache</h3>
        <p>
          Prepare나 Process 때 B41을 미리 실행해 두면 FinalizeBlock을 빨리 끝낼 수 있다. 그런데 한 높이에서도 round(투표 차수)와
          proposal이 여러 개 생길 수 있으므로, 후보 결과는 block hash마다 따로 두고 메모리 상한도 정해야 한다.
        </p>
        <p>
          FinalizeBlock에서는 결정된 block과 같은 후보만 ExecuteTxState로 올리고, 이미 버렸다면 다시 실행한다. 후보를 다루는 경로는
          durable S40을 덮어쓰거나 외부 side effect를 실행해서는 안 된다.
        </p>
        <h3>REJECT는 합의에 들어가는 입력이기도 하다</h3>
        <p>
          Validator가 REJECT를 돌려주면 CometBFT는 그 proposal 대신 nil에 prevote하므로, REJECT를 단순한 검사 오류로만 볼 수 없다. 일부
          node만 다른 값을 돌려주면 정족수가 늦게 모이거나 아예 멈출 수 있다. 판정 함수에서 벽시계 시각(wall clock), 순서가 고정되지 않은
          순회, node마다 다른 configuration, 원격 서비스 응답을 빼야 하는 이유가 여기 있다.
        </p>
      </div>
    </section>
  );
}
