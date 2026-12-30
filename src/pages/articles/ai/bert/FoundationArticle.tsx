import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import { bertTree } from "./fileTree";
import { BertVisibilityViz } from "./viz/ModernBertViz";
import { BertMaskGridViz } from "./viz/BertMaskGridViz";
import { BOUNDARY_HEAD_SHORT, PAPER_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { NlpFoundationLocator, NlpMapReturn } from "../shared/NlpFoundationLocator";

export default function BertFoundationArticle() {
  const sidebar = useCodeSidebar();
  return (
    <div className="space-y-16">
      <NlpFoundationLocator
        current="bert"
        question="입력 전체를 알고 있을 때 각 토큰의 상태에 양쪽 문맥을 어떻게 반영할까?"
        fixture="‘은행에서 대출을 받았다’의 ‘대출’ 위치가 왼쪽 ‘은행’과 오른쪽 ‘받았다’를 모두 읽되 PAD는 읽지 않는 과정을 추적한다."
        parentHref="/cs/ai/transformer-architecture#attention-boundary"
        parentLabel="트랜스포머의 입력과 참조 범위"
        secondaryHref="/cs/ai/tokenizer#wordpiece"
        secondaryLabel="WordPiece와 특수 토큰 ID"
      />
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          BERT는 양쪽 문맥을 읽고 각 위치의 토큰을 다시 표현한다
        </h2>
        <BertVisibilityViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            먼저 token row 하나와 그 row가 읽을 수 있는 key 위치를 본다.
            BERT의 핵심은 attention이라는 이름이 아니라{" "}
            <strong>입력이 모두 주어진 encoder visibility</strong>에 있다.
            왼쪽·오른쪽 실제 token은 열고 길이 맞춤 PAD는 닫는다.
          </p>
        </div>
        <TermBreakdown
          title="양방향 encoder를 이루는 네 용어"
          items={[
            {
              term: "Input token",
              description: "문장이 이미 관측된 위치의 vocabulary ID이다.",
              example: "‘은행에서 대출을 받았다’의 각 subword이다.",
            },
            {
              term: "Query position i",
              description:
                "주변 문맥을 모아 새 representation을 만들 현재 위치이다.",
              example: "‘대출’ 위치 i를 추적한다.",
            },
            {
              term: "Visible key",
              description:
                "Query i가 attention weight를 줄 수 있도록 허용된 실제 token 위치이다.",
              example: "i의 왼쪽 ‘은행’과 오른쪽 ‘받았다’를 모두 연다.",
            },
            {
              term: "Contextual state hᵢ",
              description:
                "허용된 token의 value를 섞어 만든, 문장-instance마다 달라지는 vector이다.",
              boundary:
                "Word type마다 하나로 고정된 static embedding과 다르다.",
            },
          ]}
        />
        <ContentBoundary article="bert" />
      </section>
      <section id="visibility" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          마스크가 각 질의에서 읽을 수 있는 키를 정한다
        </h2>
        <BertMaskGridViz />
        <ExplainedFormula
          question="BERT에서 i번째 토큰은 어느 토큰을 얼마나 참고할 수 있을까?"
          idea={
            <p>
              왼쪽과 오른쪽의 실제 토큰은 물론 자기 자신도 참고할 수 있다. 길이를 맞추려고 덧붙인 패딩(PAD) 위치는
              제외한다. 나머지 위치의 점수에만 소프트맥스를 적용해 가중치의 합을 1로 맞춘다.
            </p>
          }
          formula={String.raw`h_i=\sum_{j\in V_i}\alpha_{ij}v_j`}
          annotatedFormula={String.raw`\begin{aligned}V_i&=\underbrace{\{j:m_j=1\}}_{\text{실제 token key만 허용}}\\s_{ij}&=\underbrace{q_i^\top k_j/\sqrt d}_{\text{query와 key 관련성 측정}}\\\alpha_{ij}&=\underbrace{\operatorname{softmax}_{j\in V_i}(s_{ij})}_{\text{허용 key끼리 비율로 정규화}}\\h_i&=\underbrace{\sum_{j\in V_i}\alpha_{ij}v_j}_{\text{양쪽 문맥 정보를 한 state로 결합}}\end{aligned}`} mobileFormula={String.raw`\begin{aligned}V_i&=\underbrace{\{j:m_j=1\}}_{\substack{\text{실제 토큰의 키만}\\[2pt]\text{허용}}}\\s_{ij}&=\underbrace{q_i^\top k_j/\sqrt d}_{\text{질의와 키의 관련성}}\\\alpha_{ij}&=\underbrace{\operatorname{softmax}_{j\in V_i}(s_{ij})}_{\substack{\text{허용한 키끼리}\\[2pt]\text{비율로 정규화}}}\\h_i&=\underbrace{\sum_{j\in V_i}\alpha_{ij}v_j}_{\substack{\text{양쪽 문맥 정보를}\\[2pt]\text{한 상태로 결합}}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\{j:m_j=1\}`,
              annotation: ["padding flag를 검사하고", "실제 content 위치만 선택한다"],
            },
            {
              expression: String.raw`q_i^\top k_j/\sqrt d`,
              annotation: [
                "현재 query와 각 key를 비교하고",
                "dimension scale로 score 폭을 안정화한다",
              ],
            },
            {
              expression: String.raw`\operatorname{softmax}_{j\in V_i}`,
              annotation: [
                "허용된 key score만 모아",
                "합이 1인 attention weight로 바꾼다",
              ],
            },
            {
              expression: String.raw`\sum_j\alpha_{ij}v_j`,
              annotation: [
                "각 value를 relevance로 가중해",
                "현재 위치의 contextual state를 만든다",
              ],
            },
          ]}
          terms={[
            {
              symbol: "V_i",
              name: "Visible-key set",
              description:
                "Query i가 읽을 수 있는 실제 token index 집합이다.",
            },
            {
              symbol: "m_j",
              name: "Padding mask",
              description: "실제 token이면 1, PAD이면 0인 표시이다.",
            },
            {
              symbol: "h_i",
              name: "Contextual state",
              description: "양쪽 문맥이 반영된 i 위치의 output vector이다.",
            },
          ]}
          assumptions={[
            "입력 전체가 이미 관측되어 있다.",
            "PAD key는 모든 query에서 제외한다.",
            "여러 헤드와 투영은 셀프 어텐션을 설명할 때와 같은 방식으로 계산한다.",
          ]}
          interpretation="Length 5의 실제 token sequence에서 query 2는 0…4를 모두 볼 수 있다. 마지막 두 slot이 PAD라면 0…2만 남는다."
        />
        <CodeViewButton
          onClick={() =>
            sidebar.open(
              "visible-key-attention",
              codeRefs["visible-key-attention"],
            )
          }
        />
        <CodeViewButton
          onClick={() =>
            sidebar.open("padding-mask-rule", codeRefs["padding-mask-rule"])
          }
        />
      </section>
      <section id="encoder-boundary" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          양방향으로 읽는 방법과 한 토큰씩 생성하는 방법은 어떻게 다를까?
        </h2>
        <ShortExplainer spec={BOUNDARY_HEAD_SHORT} />
        <TermBreakdown
          title="헷갈리기 쉬운 경계"
          items={[
            {
              term: "Causal decoder",
              description:
                "Position i가 prefix 0…i만 읽고 다음 token을 순차로 생성한다.",
              boundary: "BERT visibility와 목적이 다르다.",
            },
            {
              term: "Bidirectional encoder",
              description:
                "이미 주어진 input의 모든 실제 위치를 읽어 각 position state를 만든다.",
              example: "분류·NER·extractive QA의 input encoding이다.",
            },
            {
              term: "Strict streaming",
              description:
                "오른쪽 token이 아직 오지 않은 시점에서 하는 prediction이다.",
              boundary:
                "미래 입력을 요구하는 BERT mask를 그대로 쓸 수 없다.",
            },
          ]}
        />
      </section>
      <section id="paper-bert" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          원 논문의 결과를 사전 학습 조건과 전이 과제에 맞춰 읽는다
        </h2>
        <ShortExplainer spec={PAPER_HEAD_SHORT} />
        <div className="not-prose">
          <CitationBlock
            source="Devlin et al. — BERT"
            citeKey={1}
            type="paper"
            href="https://arxiv.org/abs/1810.04805"
          >
            Deep bidirectional Transformer encoder를 MLM·NSP로 pretrain하고 여러
            language-understanding task에 fine-tuning한다. 자유 형식 생성기나
            모든 encoder recipe의 보편 최적이라는 뜻은 아니다.
          </CitationBlock>
        </div>
      </section>
      <NlpMapReturn
        title="BERT의 양방향성은 두 방향으로 생성한다는 뜻이 아니라, 이미 주어진 입력의 모든 실제 token key를 읽는 encoder visibility를 가리킨다."
        detail="다음 글에서는 이 encoder에 들어갈 token·position·segment·padding tensor를 같은 길이로 맞춘다."
        nextHref="/cs/ai/bert-input-packing"
        nextLabel="BERT 입력 구성으로 이어가기"
      />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ transformers: bertTree }}
        projectMetas={{
          transformers: {
            id: "transformers",
            label: "HuggingFace transformers · Python",
            badgeClass: "bg-yellow-500/10 border-yellow-500 text-yellow-700",
          },
        }}
      />
    </div>
  );
}
