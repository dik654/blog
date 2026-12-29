import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import ProposerPriorityLineViz from "./viz/ProposerPriorityLineViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { VALIDATOR_SET } from "./viz/sectionHeads.shorts";

export default function ValidatorSet({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="validator-set" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Commit을 세는 power와 다음 proposer를 고르는 priority</h2>
      <ShortExplainer spec={VALIDATOR_SET} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          높이 41의 공개키와 voting power는 A·B의 서명을 검증하고 75/100을 계산하는 역사적 근거다. 반면 proposer priority는
          다음 round의 제안자를 고르려고 계속 바뀌는 scheduler 값이라서, A의 priority가 가장 높다고 B41이 유효하거나 결정됐다는 증거가 되지는 않는다.
        </p>
      </div>
      <div className="not-prose my-4 flex flex-wrap gap-3">
        <CodeViewButton label="실제 Validator · ValidatorSet" onClick={() => onCodeRef("validator-set", codeRefs["validator-set"])} />
      </div>
      <ExplainedFormula
        question="Voting power가 큰 validator에게 비례해서 proposal 기회를 주면서 연속 독점을 막으려면 어떻게 갱신할까?"
        idea={<>round마다 모든 priority에 자기 power를 더해 가장 높은 쪽을 고르고, 뽑힌 쪽에서는 전체 power만큼 빼 간다. 여러 round를 이어 보면 제안 횟수가 weight에 가까워진다.</>}
        formula={String.raw`\begin{aligned}p_i&\gets p_i+w_i,\\ j&\gets\arg\max_i p_i,\\ p_j&\gets p_j-W\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}p_i&\gets\underbrace{p_i+w_i}_{\text{모두 power만큼 적립}},\\ j&\gets\underbrace{\arg\max_i p_i}_{\text{최고 priority가 제안}},\\ p_j&\gets\underbrace{p_j-W}_{\text{제안자는 전체 power 차감}}\end{aligned}`}
        operations={[
          { expression: String.raw`p_i+w_i`, annotation: ["매 round 모든 validator가","자기 voting power만큼 priority를 쌓음","예: power 3·1, 0·0 → 3·1"] },
          { expression: String.raw`\arg\max_i p_i`, annotation: ["priority가 가장 높은 validator가","이번 proposer가 된다","동률이면 deterministic tie-break"] },
          { expression: String.raw`p_j-W`, annotation: ["선택된 쪽에 total power를 빼 독점을 막음","예: W=4라 3·1 → −1·1","다음 round는 2·2로 동률"] },
        ]}
        terms={[
          { symbol: "p_i", name: "Proposer priority", description: "Validator i의 round 시작 proposer priority다." },
          { symbol: "w_i", name: "Voting power", description: "Validator i의 voting power다." },
          { symbol: "W", name: "Total power", description: "Validator set의 total voting power다." },
          { symbol: "j", name: "Selected proposer", description: "갱신 뒤 priority가 가장 높은 validator다." },
        ]}
        assumptions={["같은 validator set snapshot과 deterministic tie-break를 쓴다.", "실제 v0.40.0 구현은 이 핵심 step 전에 priority 범위를 rescale하고 평균을 중심으로 옮긴다.", "이 식은 proposer scheduling을 다루며 혼자서 consensus safety를 증명하지 않는다."]}
        interpretation="Power가 3:1이면 길게 볼 때 앞 validator가 더 자주 뽑히지만, 뽑을 때 W를 빼므로 같은 validator가 매 round 저절로 독점하지는 않는다. rescale·centering·overflow guard는 아래 실제 코드에서 함께 확인한다."
      />
      <div className="not-prose my-4 flex flex-wrap gap-3">
        <CodeViewButton label="실제 proposer priority 갱신" onClick={() => onCodeRef("proposer-priority", codeRefs["proposer-priority"])} />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>Validator update는 몇 높이 뒤에 적용될까</h3>
        <p>
          Application이 FinalizeBlock에서 돌려준 update가 어느 height의 block validation과 last-commit 정보에 반영되는지는
          protocol lifecycle이 정한다. 돌려준 시점의 높이와 실제 적용 높이가 같다고 가정하면 안 된다.
        </p>
        <p>
          운영 로그에는 “현재 set”, “다음 set”, “commit을 검증한 historical set”을 나눠 적고 height와 hash를 함께 남긴다.
          최신 set으로 과거 commit을 검증하면 정상 서명을 잘못 거부할 수 있다.
        </p>
      </div>
      <ProposerPriorityLineViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          숫자를 작게 잡아 보자. power가 3과 1이고 priority가 둘 다 0일 때, 첫 round에 power를 더하면 3과 1이 되고
          첫 validator를 고른 뒤 total power 4를 빼면 priority는 -1과 1이 된다.
        </p>
        <p>
          다음 round에 power를 다시 더하면 2와 2가 되므로, 이때는 고정한 implementation의 deterministic tie-break가 proposer를
          정한다. 이 계산이 설명하는 것은 scheduling이며, proposal validity나 commit certificate를 증명하지는 않는다.
        </p>
        <h3>상충한 vote가 Evidence로 application에 넘어가기까지</h3>
        <p>
          DuplicateVoteEvidence는 validator·height·round·vote type이 같고 BlockID가 다른 signed vote 두 개를 묶는다. 두 bytes를
          찾았다고 처벌까지 끝나는 것은 아니다.
        </p>
        <p>
          당시 membership·power와 signature를 확인하고 chain ID와 age, 이미 commit됐는지까지 검증한다. 이 검사를 통과한
          evidence를 block에 담은 뒤에야 FinalizeBlock의 misbehavior 입력으로 application에 전달한다.
        </p>
      </div>
      <div className="not-prose my-4 flex flex-wrap gap-3">
        <CodeViewButton label="실제 DuplicateVoteEvidence" onClick={() => onCodeRef("evidence-struct", codeRefs["evidence-struct"])} />
        <CodeViewButton label="실제 VerifyDuplicateVote()" onClick={() => onCodeRef("evidence-verify", codeRefs["evidence-verify"])} />
      </div>
      <div id="paper-cometbft-evidence-v040" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">공식 규격 읽기 · evidence accountability</p>
        <p className="mt-2 text-sm font-semibold">CometBFT Evidence Specification</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Byzantine 행동을 객관적으로 검증하고 gossip·commit해 application까지 전달하는 문제를 다루는 규격이다. 다만 설명은
            detection과 on-chain delivery까지이며, 경제적 penalty의 크기나 모든 공격의 예방은 보장하지 않는다.
          </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://github.com/cometbft/cometbft/blob/0880b4d378f347ab16e54ec677ff50d803f37d62/spec/consensus/evidence.md" target="_blank" rel="noreferrer">고정 commit의 evidence 규격 보기</a>
      </div>
    </section>
  );
}
