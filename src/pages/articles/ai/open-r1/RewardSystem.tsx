import ExplainedFormula from "@/components/ui/explained-formula";
import RewardBoundaryViz from "./viz/RewardBoundaryViz";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";

export default function RewardSystem({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="reward-system" data-teach-level="failure" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        답을 자동 채점하면 풀이 과정까지 검증할 수 있을까?
      </h2>

      <RewardBoundaryViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          수학 정답의 동치나 code test처럼 결과를 자동으로 확인할 수 있으면 많은 rollout을 일관되게 채점할 수 있고, 이것이 RLVR의 장점이다. 다만 verifier는 실제 목표의 일부만 본다. Parser가 읽지 못한 정답이 0점이 되고, 약한 test를 통과한 틀린 code가 1점이 되기도 한다.
        </p>
      </div>

      <div className="not-prose mb-4">
        <CodeViewButton
          label="open-r1 accuracy/format reward · get_reward_funcs()"
          onClick={() => onCodeRef("open-r1-rewards", codeRefs["open-r1-rewards"])}
        />
      </div>

      <ExplainedFormula
        question="여러 verifier를 쓸 때 completion 하나의 reward는 어떻게 만들어지는가?"
        idea={
          <>
            Correctness, format, code execution처럼 서로 다른 reward component에 weight를 붙여 scalar 하나로 만든다. 합친 뒤에 normalize할지, component별로 normalize한 뒤 합칠지도 relative advantage를 바꾸므로 밝혀 두어야 한다.
          </>
        }
        formula={String.raw`r_i=\sum_{k=1}^{K}w_k\,R_k(q,o_i;v_k)`}
        annotatedFormula={String.raw`\underbrace{r_i}_{\text{completion 하나의 reward}}=\underbrace{\sum_{k=1}^{K}}_{\text{reward 종류별 합}}\underbrace{w_k}_{\text{상대 비중}}\,\underbrace{R_k(q,o_i;v_k)}_{\text{verifier 점수}}`}
        mobileFormula={String.raw`\begin{gathered}\underbrace{r_i}_{\text{completion 하나의 reward}}\\[8pt]=\underbrace{\sum_{k=1}^{K}}_{\substack{\text{reward}\\[2pt]\text{종류별 합}}}\;\underbrace{w_k}_{\substack{\text{상대}\\[2pt]\text{비중}}}\;\underbrace{R_k(q,o_i;v_k)}_{\substack{\text{verifier}\\[2pt]\text{점수}}}\end{gathered}`}
        operations={[
          { expression: String.raw`R_k(q,o_i;v_k)`, annotation: ["정답 동치·format·code test 같은", "채점기가 응답 o_i에 준 점수", "parser·test version v_k가 바뀌면 달라짐"] },
          { expression: String.raw`\sum_{k=1}^{K}w_k\,R_k(q,o_i;v_k)`, annotation: ["component마다 weight를 붙여 scalar 하나로", "합친 뒤 normalize할지 순서도", "advantage를 바꾸므로 밝혀 둔다"] },
        ]}
        terms={[
          {
            symbol: "q,o_i",
            name: "prompt와 completion",
            description: "문제 q와, 현재 policy가 만든 i번째 응답이다.",
          },
          {
            symbol: "R_k",
            name: "reward component",
            description:
              "정답 동치, format, code test, judge rubric의 점수 함수다.",
          },
          {
            symbol: "v_k",
            name: "verifier version",
            description:
              "Parser·test set·sandbox image·judge prompt처럼 채점 결과를 바꾸는 artifact다.",
          },
          {
            symbol: "w_k",
            name: "component weight",
            description: "reward마다 scalar 합계에 기여하는 상대 크기다.",
          },
        ]}
        assumptions={[
          "Reward component는 클수록 좋다는 같은 방향으로 정의되어 있다.",
          "합산식은 일반 형태이며, 실제 TRL의 multi-objective aggregation과 normalization 순서는 config에서 확인한다.",
        ]}
        interpretation="Reward는 자연법칙이 아니라 version을 붙여 관리하는 측정 program(versioned measurement program)이다. Weight나 parser를 바꾸면 같은 completion의 advantage도 바뀌므로, code·test·prompt를 model checkpoint와 함께 보존한다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>
          형식에 보상을 주면 채점하기 쉬워지지만 정답 여부는 따로 확인해야 한다
        </h3>
        <p className="leading-8">
          <code>&lt;think&gt;</code>·<code>&lt;answer&gt;</code> tag를 맞추면 parsing과 evaluation은 쉬워진다. 그러나 tag 안에 긴 text가 있다고 그 과정이 faithful하거나 정답에 기여했다는 뜻은 아니다. Correctness와 format은 나눠 보고하고, 빈 answer·반복 token·쓸데없이 긴 trace가 형식 점수를 얻는 shortcut은 adversarial example로 검사한다.
        </p>

        <h3>코드 실행 결과로 보상을 줄 때는 격리된 실행 환경도 학습에 필요하다</h3>
        <p className="leading-8">
          Open-R1은 competitive programming solution을 test case로 실행하는 reward와 여러 sandbox provider를 지원한다. 이때 timeout, network egress, filesystem, secret, nondeterminism도 reward 함수의 일부가 된다.
        </p>
        <p className="leading-8">
          Sandbox queue가 밀려 timeout이 늘면 model quality가 아니라 infrastructure 상태 때문에 reward distribution이 바뀔 수 있다. Verifier latency와 failure reason을 함께 기록해야 하는 이유다. 격리 원리는{" "}
          <a href="/cs/ai/agent-sandbox-security">에이전트 sandbox 보안</a>에서 이어진다.
        </p>

        <h3>높은 보상을 받은 응답이 실제 목표를 달성했는지 살핀다</h3>
        <p className="leading-8">
          Training reward와 held-out verifier 성능이 함께 오르는지 본다. 다른 parser, 더 강한 hidden test, 사람이 검토한 sample로도 교차 확인한다. 특히 answer length, zero-variance group, parse failure, reward component별 분포를 보면, policy가 문제를 더 잘 푸는 대신 채점기의 빈틈을 배우는 징후가 드러난다.
        </p>
      </div>

      <div
        id="standard-open-r1-reward"
        className="not-prose my-8 scroll-mt-24 border-l border-border pl-4"
      >
        <p className="text-xs font-bold text-foreground">
          공식 구현 · Open-R1 reward와 code sandbox
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Open-R1은 math answer와 competitive-programming output을 자동으로 확인하는 reward code를 제공한다. 실제로 재는 것은 어디까지나 parser와 test가 관측한 결과다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          같은 model output이라도 parser commit, test revision, sandbox timeout이 바뀌면 reward가 달라진다. 이 셋은 model 밖의 versioned evaluator artifact로 다루는데, 저장소가 검증하는 범위는 여기까지이며, reasoning 과정 전체의 사실성이나 안전성은 들어 있지 않다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://github.com/huggingface/open-r1"
          target="_blank"
          rel="noreferrer"
        >
          공식 reward·training 구현의 현재 범위 보기
        </a>
      </div>
    </section>
  );
}
