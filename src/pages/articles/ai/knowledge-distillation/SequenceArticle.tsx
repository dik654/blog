import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import DistillationLearningFlowViz from "./viz/DistillationLearningFlowViz";
import RetokenizeMaskViz from "./viz/RetokenizeMaskViz";
import CoverageGapViz from "./viz/CoverageGapViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SEQ_PROVENANCE, SEQ_RELEASE } from "./viz/sequence-sections.shorts";
import DistillationPathLocator, {
  DistillationMapReturn,
} from "./DistillationPathLocator";

export default function SequenceDistillationArticle() {
  return (
    <article>
      <section id="overview" className="mb-16 scroll-mt-20 space-y-7">
        <header>
          <p className="text-sm font-semibold text-primary">
            먼저 vocabulary가 다르다는 것부터
          </p>
          <h2 className="mt-2 text-3xl font-bold">
            Teacher 문자열이 student의 학습 데이터가 된다
          </h2>
        </header>
        <DistillationLearningFlowViz mode="sequence" />
        <p className="text-lg leading-8">
          API teacher처럼 logits를 받을 수 없거나 tokenizer가 다르면 같은 timestep의 vocabulary distribution을 직접 맞대어 비교할 길이 없다. 이때는 teacher가 만든 문자열을 student
          tokenizer로 다시 encode해 supervised target으로 삼는다. 대신 그 문자열이 어떻게 만들어졌는지를 prompt source에서 filter까지 dataset construction receipt로 남긴다.
        </p>
        <ContentBoundary article="sequence-distillation" />
        <DistillationPathLocator current="sequence" />
      </section>
      <section id="sequence-loss" className="mb-16 scroll-mt-20 space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">01 · retokenize</p>
          <h2 className="mt-2 text-2xl font-bold">
            Student token 경계로 다시 나눠 response 위치만 학습한다
          </h2>
        </header>
        <RetokenizeMaskViz />
        <p>
          같은 문자열이라도 tokenizer가 다르면 token 수와 index가 달라진다. 그래서 prompt와 teacher response를 student chat template로
          serialize하고, response와 tool argument처럼 실제로 배울 위치만 mask 1로 둔다.
        </p>
        <ExplainedFormula
          question="Teacher response를 student가 실제로 학습하는 loss는 무엇인가?"
          idea={
            <>
              Prompt와 teacher text를 student template로 한 줄에 이어 붙여
              student token으로 다시 나눈 다음, prompt는 앞 문맥으로만 쓰고 응답
              위치의 conditional likelihood만 높인다.
            </>
          }
          formula={String.raw`u_{1:L}=\operatorname{Tok}_s(\operatorname{serialize}(x,y_t)),\qquad L_{\rm seq}=-\sum_{t=1}^{L}m_t\log p_s(u_t\mid u_{<t})`}
          annotatedFormula={String.raw`\begin{aligned}u_{1:L}&=\underbrace{\operatorname{Tok}_s(\operatorname{serialize}(x,y_t))}_{\text{prompt·teacher 응답을 template로 이은 한 줄을 student token으로 분할}}\\[4pt]m_t&=\underbrace{\mathbb 1[\,u_t\text{가 응답 위치}\,]}_{\text{응답만 1, template 표지·prompt·padding은 0}}\\[4pt]\ell_t&=\underbrace{-m_t\log p_s(u_t\mid u_{<t})}_{\text{prompt는 }u_{<t}\text{ 안의 문맥으로만 쓰임}}\\[4pt]L_{\rm seq}&=\underbrace{\sum_{t=1}^{L}\ell_t}_{\text{mask 1 위치의 loss 합}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}u_{1:L}\\[8pt]=\underbrace{\operatorname{Tok}_s(\operatorname{serialize}(x,y_t))}_{\substack{\text{prompt·teacher 응답을}\\[2pt]\text{template로 이은 한 줄을}\\[2pt]\text{student token으로 분할}}}\\[9pt]m_t=\underbrace{\mathbb 1[\,u_t\text{가 응답 위치}\,]}_{\substack{\text{응답만 1, template}\\[2pt]\text{표지·prompt·padding은 0}}}\\[9pt]\ell_t=\underbrace{-m_t\log p_s(u_t\mid u_{<t})}_{\substack{\text{prompt는 }u_{<t}\\[2pt]\text{ 안의 문맥으로만 쓰임}}}\\[9pt]L_{\rm seq}=\underbrace{\sum_{t=1}^{L}\ell_t}_{\text{mask 1 위치의 loss 합}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\operatorname{Tok}_s(\operatorname{serialize}(x,y_t))`,
              annotation: [
                "prompt와 teacher 문자열을 student template로 이어 붙인 뒤",
                "student vocabulary로 다시 나눈 한 줄의 ids 생성",
              ],
            },
            {
              expression: String.raw`m_t\log p_s(u_t\mid u_{<t})`,
              annotation: [
                "student가 각 위치의 실제 token에 준 log probability를 읽고",
                "mask로 template 표지·prompt·padding 위치를 제거",
              ],
            },
            {
              expression: String.raw`\sum_{t=1}^{L}\ell_t`,
              annotation: [
                "mask 1인 응답 위치의 loss만 모아",
                "한 sequence training objective 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: "x",
              name: "prompt context",
              description: "Teacher response를 만들 때 쓴 system·user context",
            },
            {
              symbol: "y_t",
              name: "teacher text",
              description: "Teacher가 생성한 response 문자열",
            },
            {
              symbol: "serialize",
              name: "student chat template",
              description:
                "역할 표지와 순서를 정해 prompt와 teacher 응답을 한 줄로 잇는다.",
            },
            {
              symbol: "u_t",
              name: "student token",
              description:
                "직렬화한 줄을 student tokenizer로 나눈 t번째 token. Template 표지·prompt·응답·padding이 모두 포함된다.",
            },
            {
              symbol: "m_t",
              name: "loss mask",
              description: "응답(학습) 위치는 1, template 표지·prompt·padding은 0",
            },
            {
              symbol: "L",
              name: "serialized length",
              description: "직렬화·truncate·padding을 거친 뒤 전체 줄의 token 수",
            },
          ]}
          assumptions={[
            "Quality·safety·rights filter를 통과한 teacher text를 쓴다.",
            "Chat template·special token·truncation은 고정한다.",
            "Token 평균인지 sequence 평균인지 reduction을 밝힌다.",
          ]}
          interpretation="Teacher의 token id는 복사하지 않는다. Teacher가 고른 문자열을 student 자신의 vocabulary와 causal objective로 다시 배운다."
        />
      </section>
      <section id="provenance" className="mb-16 scroll-mt-20 space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            02 · generation receipt
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            생성량보다 중요한 생성 이력
          </h2>
        </header>
        <ShortExplainer spec={SEQ_PROVENANCE} />
        <p>
          Example 하나마다 출처 쪽에서는 prompt source·rights·slice를, 생성 쪽에서는 teacher version·system prompt·sampling을, 검증 쪽에서는
          filter·verifier 결과와 dedup group을 기록하고, 마지막에 student template과 loss mask를 연결한다. “Teacher가 만들었다”는 출처만으로는 품질이
          보장되지 않는다.
        </p>
        <ExplainedFormula
          question="Generation pipeline에서 acceptance rate만 보면 왜 부족한가?"
          idea={
            <>
              생성 수 가운데 통과한 비율은 비용 효율을 알려 주고, target slice별 목표 mixture와 실제 통과 mixture의 차이는 coverage risk를 드러낸다.
            </>
          }
          formula={String.raw`Y=\frac{N_{\rm accept}}{N_{\rm generated}},\qquad G=\frac12\sum_k|\pi_k-\widehat\pi_k|`}
          annotatedFormula={String.raw`\begin{aligned}Y&=\underbrace{N_{\rm accept}/N_{\rm generated}}_{\text{생성 중 통과한 비율}}\\[4pt]d_k&=\underbrace{|\pi_k-\widehat\pi_k|}_{\text{slice k의 목표와 실제 차이}}\\[4pt]G&=\underbrace{\frac12\sum_kd_k}_{\text{전체 mixture coverage gap}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`N_{\rm accept}/N_{\rm generated}`,
              annotation: [
                "filter 통과 수를 전체 생성 수로 나눠",
                "generation yield 측정",
              ],
            },
            {
              expression: String.raw`|\pi_k-\widehat\pi_k|`,
              annotation: [
                "목표와 accepted slice 비율의 방향을 없애고",
                "slice별 부족·과잉 크기 측정",
              ],
            },
            {
              expression: String.raw`\frac12\sum_kd_k`,
              annotation: [
                "모든 slice 차이를 합하고 중복 집계를 반으로 줄여",
                "0에서 1 사이 mixture gap 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`N_{\rm generated}`,
              name: "generated count",
              description: "Teacher가 만든 전체 example 수",
            },
            {
              symbol: String.raw`N_{\rm accept}`,
              name: "accepted count",
              description: "모든 filter를 통과한 수",
            },
            {
              symbol: String.raw`\pi_k`,
              name: "target slice mixture",
              description: "배포 목표가 요구한 slice k 비율",
            },
            {
              symbol: String.raw`\widehat\pi_k`,
              name: "accepted slice mixture",
              description: "최종 dataset의 실제 slice 비율",
            },
            {
              symbol: "G",
              name: "coverage gap",
              description:
                "목표 mixture와 accepted mixture 사이의 total variation distance",
            },
          ]}
          assumptions={[
            "Slice label 규칙과 denominator는 버전을 매긴다.",
            "Yield가 높아도 quality·diversity·decontamination은 보장되지 않는다.",
            "Target mixture 자체가 deployment workload를 대표하는지 다시 살핀다.",
          ]}
          interpretation="목표 (.4,.4,.2), accepted (.1,.7,.2)이면 차이 합 .6의 절반인 G=.3이다. 전체 수가 많아도 첫 slice coverage는 부족하다."
        />
        <CoverageGapViz />
        <div id="paper-sequence-kd">
          <CitationBlock
            source="Kim & Rush — Sequence-Level Knowledge Distillation"
            citeKey={1}
            type="paper"
            href="https://aclanthology.org/D16-1139/"
          >
            <p>
              <strong>문제:</strong> Autoregressive teacher distribution을 작은
              sequence model로 옮기는 일
            </p>
            <p>
              <strong>기여:</strong> Teacher decoded sequence를 student
              target으로 쓰는 방법을 평가했다.
            </p>
            <p>
              <strong>전제:</strong> 논문의 machine translation
              model·beam·dataset 조건
            </p>
            <p>
              <strong>근거 범위:</strong> 2016년 NMT sequence-level
              distillation
            </p>
            <p>
              <strong>말하지 않는 것:</strong> 임의 LLM synthetic data가
              자동으로 안전·고품질이라는 뜻은 아니다.
            </p>
          </CitationBlock>
        </div>
      </section>
      <section id="coverage-release" className="mb-16 scroll-mt-20 space-y-5">
        <header>
          <p className="text-sm font-semibold text-primary">
            03 · release gate
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            합성 데이터를 내보내기 전의 독립 검증
          </h2>
        </header>
        <ShortExplainer spec={SEQ_RELEASE} />
        <p>
          Raw·accepted·rejected count와 reject reason, near-duplicate cluster,
          benchmark overlap, slice mixture, student-only quality는 한 receipt에
          묶는다. Student가 자기 실수 prefix에서 배워야 한다면 다음 차례는{" "}
          <a
            className="text-primary hover:underline"
            href="/cs/ai/on-policy-distillation"
          >
            on-policy distillation
          </a>
          이다.
        </p>
      </section>
      <DistillationMapReturn current="sequence" />
    </article>
  );
}
