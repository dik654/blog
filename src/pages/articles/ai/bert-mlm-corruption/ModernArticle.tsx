import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { NlpFoundationLocator, NlpMapReturn } from "../shared/NlpFoundationLocator";
import AlignedTensorsViz from "./viz/AlignedTensorsViz";
import NestedSplitViz from "./viz/NestedSplitViz";
import { OVERVIEW_HEAD_SHORT, BOUNDARY_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function BertMlmArticle() {
  return (
    <div className="space-y-16">
      <NlpFoundationLocator
        current="mlm"
        question="양쪽 문맥을 볼 수 있는 인코더가 정답 토큰을 그대로 복사하지 못하게 하면서, 원래 ID를 어떻게 복원하게 할까?"
        fixture="후보 토큰 10,000개 중 15%를 고른다. 기대 개수는 MASK 1,200개, 무작위 교체 150개, 원본 유지 150개다."
        parentHref="/cs/ai/bert-input-packing#aligned-tensors"
        parentLabel="BERT에 맞춰 정렬한 입력 텐서"
        secondaryHref="/cs/ai/cross-entropy#cross-entropy"
        secondaryLabel="정답 토큰의 음의 로그 우도"
      />
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          마스크 언어 모델은 정답 위치를 고른 뒤 모델이 볼 입력만 바꾼다
        </h2>
        <ShortExplainer spec={OVERVIEW_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            양방향 인코더가 원래 토큰을 그대로 본 채 그 토큰 ID를 맞히면 복사
            지름길이 생긴다. 그래서 <strong>원래 정답(target)</strong>은 보존하고,
            모델에 보여 주는 시퀀스만 MASK·random·unchanged 세 방식으로
            바꾼다.
          </p>
        </div>
        <TermBreakdown
          title="두 번의 sampling과 한 번의 loss"
          items={[
            {
              term: "Selected set M",
              description:
                "실제 토큰 위치 중 예측 문제로 낼 약 15%의 집합이다.",
              example: "10,000 토큰이면 기대 1,500개다.",
            },
            {
              term: "Corrupted input x̃",
              description:
                "선택된 위치를 80%는 MASK, 10%는 random, 10%는 unchanged로 보여 준 시퀀스다.",
              boundary: "80/10/10은 전체 토큰이 아니라 M 안의 비율이다.",
            },
            {
              term: "Original target xᵢ",
              description:
                "어느 방식이 적용됐든 오염 전 어휘 ID다.",
            },
            {
              term: "MLM loss mask",
              description:
                "선택된 위치에만 categorical NLL(범주형 음의 로그 우도)을 계산하는 표시다.",
              boundary: "PAD·special 토큰은 선택과 손실에서 제외한다.",
            },
          ]}
        />
        <ContentBoundary article="bert-mlm-corruption" />
      </section>
      <section id="corruption" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          15%를 먼저 고르고 그 안에서 80·10·10으로 나눈다
        </h2>
        <NestedSplitViz />
        <ExplainedFormula
          question="10,000 토큰에서 방식별 기대 개수는 왜 1,200·150·150일까?"
          idea={
            <p>
              전체 토큰 수에 선택 확률 .15를 먼저 곱한다. 그 결과에만 각 방식의
              확률을 곱한다.
            </p>
          }
          formula={String.raw`E[N_b]=N\cdot .15\cdot \pi_b`}
          annotatedFormula={String.raw`\begin{aligned}\mathbb E[N_M]&=\underbrace{N\cdot0.15}_{\text{전체에서 target 위치를 먼저 선택}}\\\mathbb E[N_{\mathrm{mask}}]&=\underbrace{\mathbb E[N_M]\cdot0.80}_{\text{선택 위치의 MASK branch}}\\\mathbb E[N_{\mathrm{random}}]&=\underbrace{\mathbb E[N_M]\cdot0.10}_{\text{선택 위치의 random branch}}\\\mathbb E[N_{\mathrm{same}}]&=\underbrace{\mathbb E[N_M]\cdot0.10}_{\text{선택 위치의 unchanged branch}}\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}
            \mathbb E[N_M]&=\underbrace{N\cdot0.15}_{\substack{\text{전체에서 target}\\[2pt]\text{위치를 먼저 선택}}}\\[9pt]
            \mathbb E[N_{\mathrm{mask}}]&=\underbrace{\mathbb E[N_M]\cdot0.80}_{\substack{\text{선택 위치의}\\[2pt]\text{MASK branch}}}\\[9pt]
            \mathbb E[N_{\mathrm{random}}]&=\underbrace{\mathbb E[N_M]\cdot0.10}_{\substack{\text{선택 위치의}\\[2pt]\text{random branch}}}\\[9pt]
            \mathbb E[N_{\mathrm{same}}]&=\underbrace{\mathbb E[N_M]\cdot0.10}_{\substack{\text{선택 위치의}\\[2pt]\text{unchanged branch}}}
          \end{aligned}`}
          operations={[
            {
              expression: String.raw`N\cdot0.15`,
              annotation: ["선택 가능한 전체 토큰 수에", "선택 확률을 적용한다"],
            },
            {
              expression: String.raw`N_M\cdot\pi_b`,
              annotation: [
                "선택된 정답 수에만",
                "각 입력 방식의 확률을 적용한다",
              ],
            },
          ]}
          terms={[
            {
              symbol: "N",
              name: "Eligible token count",
              description:
                "PAD·special 토큰을 제외한 선택 가능 위치 수다.",
            },
            {
              symbol: "N_M",
              name: "Selected target count",
              description: "MLM 손실을 받을 위치 수다.",
            },
            {
              symbol: String.raw`\pi_b`,
              name: "Branch probability",
              description: "MASK .8, random .1, unchanged .1이다.",
            },
          ]}
          assumptions={[
            "각 위치를 독립으로 뽑는다고 보는 기대값 계산이다.",
            "실제 배치의 개수는 기대값과 정확히 같지 않을 수 있다.",
          ]}
          interpretation="N=10,000이면 정답 위치 1,500, MASK 1,200, random 150, unchanged 150이 기대값이다."
        />
        <TermBreakdown
          title="왜 80/10/10인가 — MASK 하나만 쓰지 않는 이유"
          items={[
            {
              term: "Pretrain/finetune 불일치 회피",
              description:
                "[MASK] 토큰은 사전학습이 만든 인공 기호라서 다운스트림 파인튜닝과 실제 추론 입력에는 절대 등장하지 않는다. 선택된 위치를 100% [MASK]로만 바꾸면 모델은 [MASK]가 있을 때만 예측을 준비하도록 학습되고, [MASK]가 없는 실제 입력을 만났을 때 표현의 품질이 달라질 위험이 생긴다. 10%는 unchanged로, 10%는 random 토큰으로 남겨 [MASK]에 대한 의존도를 낮춘다.",
              boundary:
                "이 회피가 불일치를 완전히 없애지는 않는다. 선택 자체가 여전히 사전학습에만 있는 절차이기 때문이다.",
            },
            {
              term: "모든 위치의 representation을 신뢰 불가능하게 만들기",
              description:
                "[MASK]가 아닌 위치가 항상 원래 토큰 그대로라면 모델은 '이 자리는 안 뽑혔으니 보이는 값이 곧 정답'이라고 안심하고, 그 위치의 문맥 표현을 깊게 만들 필요가 없어진다. unchanged(10%)와 random(10%) 방식을 섞으면 겉보기에 멀쩡한 토큰도 실제로는 오염됐을 수 있으므로, 모델은 선택된 위치와 선택되지 않은 위치 모두에서 견고한 문맥 표현을 유지해야 한다.",
              example:
                "random 방식으로 '고양이'가 엉뚱한 단어로 바뀌었다면, 모델은 그 자리의 표면 토큰을 그대로 믿는 대신 주변 문맥으로 원래 뜻을 복원해야 한다.",
            },
          ]}
        />
      </section>
      <section id="objective" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          손실은 오염된 입력 전체를 조건으로 원래 토큰만 복원한다
        </h2>
        <AlignedTensorsViz />
        <ExplainedFormula
          question="왜 손실의 합은 모든 위치가 아니라 M에만 있을까?"
          idea={
            <p>
              모델은 x̃ 전체를 읽지만 문제로 선택한 위치에만 정답이 있다. 각
              정답의 원래 어휘 확률에 음의 로그(negative log)를 적용해 더한다.
            </p>
          }
          formula={String.raw`L=-\sum_{i\in M}\log p_\theta(x_i\mid\widetilde x)`}
          annotatedFormula={String.raw`\begin{aligned}p_i&=\underbrace{p_\theta(x_i\mid\widetilde x)}_{\text{오염된 전체 문맥에서 원 token 확률}}\\\ell_i&=\underbrace{-\log p_i}_{\text{정답 확률이 작을수록 큰 penalty}}\\L_{\mathrm{MLM}}&=\underbrace{\sum_{i\in M}\ell_i}_{\text{선택된 target 위치만 누적}}\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}
            p_i&=\underbrace{p_\theta(x_i\mid\widetilde x)}_{\substack{\text{오염된 전체 문맥에서}\\[2pt]\text{원 token 확률}}}\\[9pt]
            \ell_i&=\underbrace{-\log p_i}_{\substack{\text{정답 확률이 작을수록}\\[2pt]\text{큰 penalty}}}\\[9pt]
            L_{\mathrm{MLM}}&=\underbrace{\sum_{i\in M}\ell_i}_{\substack{\text{선택된 target}\\[2pt]\text{위치만 누적}}}
          \end{aligned}`}
          operations={[
            {
              expression: String.raw`p_\theta(x_i\mid\widetilde x)`,
              annotation: [
                "오염된 시퀀스를 조건으로",
                "원래 어휘 ID의 확률을 조회한다",
              ],
            },
            {
              expression: String.raw`-\log p_i`,
              annotation: [
                "정답 확률을 더할 수 있는 벌점으로 바꾸고",
                "높은 확률에 보상을 준다",
              ],
            },
            {
              expression: String.raw`\sum_{i\in M}`,
              annotation: [
                "선택 마스크를 적용해",
                "정답 위치의 손실만 누적한다",
              ],
            },
          ]}
          terms={[
            {
              symbol: "M",
              name: "Selected positions",
              description: "예측 정답으로 뽑힌 인덱스의 집합이다.",
            },
            {
              symbol: "x_i",
              name: "Original token",
              description: "오염 전 i 위치의 어휘 ID다.",
            },
            {
              symbol: String.raw`\widetilde x`,
              name: "Corrupted sequence",
              description: "인코더가 실제로 보는, 방식이 적용된 입력이다.",
            },
          ]}
          assumptions={[
            "정답과 오염된 입력을 별도 텐서로 보존한다.",
            "손실을 평균낼 때 분모는 선택된 개수로 고정한다.",
          ]}
          interpretation="MLM은 전체 시퀀스의 결합 우도도, 왼쪽에서 오른쪽으로 가는 다음 토큰 우도도 아니다. 선택된 위치의 조건부 복원 목표다."
        />
      </section>
      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          마스크를 다시 뽑는 시점과 무작위 토큰 선택법, 특수 토큰 제외 규칙을 기록한다
        </h2>
        <ShortExplainer spec={BOUNDARY_HEAD_SHORT} />
        <div id="paper-bert-mlm" className="not-prose">
          <CitationBlock
            source="Devlin et al. — BERT MLM"
            citeKey={1}
            type="paper"
            href="https://arxiv.org/abs/1810.04805"
          >
            원 BERT의 15% 선택과 선택된 위치의 80/10/10 오염, 마스크된 토큰
            예측을 정의한다. 실제 개수나 후속 동적 마스킹 recipe가 자동으로
            같다는 뜻은 아니다.
          </CitationBlock>
        </div>
      </section>
      <NlpMapReturn
        title="MLM은 전체 문장의 왼쪽부터 오른쪽까지 확률을 곱하는 문제가 아니라, 선택된 위치의 원래 토큰을 오염된 전체 문맥에서 복원하는 문제다."
        detail="다음 글에서는 같은 인코더 사전학습이라도 segment label과 token label을 어디에 붙이는지 비교한다."
        nextHref="/cs/ai/bert-pretraining-objectives"
        nextLabel="후속 pretraining objective 비교"
      />
    </div>
  );
}
