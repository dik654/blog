import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { NlpFoundationLocator, NlpMapReturn } from "../shared/NlpFoundationLocator";
import AlignedSlotsViz from "./viz/AlignedSlotsViz";
import { BOUNDARY_HEAD_SHORT, OVERVIEW_HEAD_SHORT, SPECIAL_TOKENS_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function BertInputPackingArticle() {
  return (
    <div className="space-y-16">
      <NlpFoundationLocator
        current="packing"
        question="BERT로 문장 쌍을 읽을 때 위치와 문장 구분, 패딩 정보를 왜 토큰 ID와 같은 길이로 맞출까?"
        fixture="[CLS] A [SEP] B [SEP] [PAD] 한 줄에 input_ids·position_ids·token_type_ids·attention_mask 네 줄을 맞춘다."
        parentHref="/cs/ai/bert#visibility"
        parentLabel="BERT 인코더가 실제 토큰의 키를 읽는 범위"
        secondaryHref="/cs/ai/tokenizer#overview"
        secondaryLabel="토크나이저와 체크포인트가 공유하는 ID"
      />
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          BERT에 넣을 토큰과 위치, 문장 구분, 마스크의 길이를 맞춘다
        </h2>
        <ShortExplainer spec={OVERVIEW_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            먼저 <code>[CLS] A [SEP] B [SEP]</code>라는 token sequence를
            만들고, 그다음 각 slot에 position, segment, padding visibility를
            한 줄씩 맞춘다. 네 줄은 값을 더하거나 mask에 쓰는 위치가 서로
            다르다.
          </p>
        </div>
        <TermBreakdown
          title="한 줄에 하나씩 보는 입력 tensor"
          items={[
            {
              term: "input_ids",
              description:
                "WordPiece와 CLS·SEP·PAD의 vocabulary row 번호다.",
              boundary:
                "Tokenizer와 checkpoint revision이 다르면 같은 숫자의 의미가 바뀐다.",
            },
            {
              term: "position_ids",
              description:
                "각 slot의 absolute order를 가리키는 embedding row 번호다.",
              boundary:
                "Learned table의 maximum position을 넘으면 자동 일반화하지 않는다.",
            },
            {
              term: "token_type_ids",
              description:
                "각 token이 segment A 또는 B에 속한다는 소속표다.",
              boundary: "Checkpoint에 type-vocab row가 하나뿐일 수도 있다.",
            },
            {
              term: "attention_mask",
              description:
                "실제 content slot은 1, PAD slot은 0으로 표시한다.",
              boundary: "Vocabulary의 [MASK] token과 다른 물체다.",
            },
          ]}
        />
        <ContentBoundary article="bert-input-packing" />
      </section>
      <section id="special-tokens" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          특수 토큰은 순서와 경계를 표시하고 PAD는 빈자리를 채운다
        </h2>
        <ShortExplainer spec={SPECIAL_TOKENS_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <code>[CLS]</code>는 sequence head가 읽을 첫 slot,{" "}
            <code>[SEP]</code>는 segment 끝, <code>[PAD]</code>는 batch length를
            맞추는 빈 slot이다. 어떤 token도 이름만 보고 ID를 추측하지 않고
            tokenizer config에서 확인한다.
          </p>
        </div>
      </section>
      <section id="aligned-tensors" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          임베딩 세 개를 더하고 어텐션 점수에서 패딩 위치를 가린다
        </h2>
        <AlignedSlotsViz />
        <ExplainedFormula
          question="각 slot의 encoder input vector는 어떻게 만들어질까?"
          idea={
            <p>
              Token identity, absolute position, segment identity가 같은 hidden
              width의 vector를 가리킨다. 세 vector를 coordinate별로 더해 첫
              encoder layer에 넣는다.
            </p>
          }
          formula={String.raw`e_i=E_{tok}[x_i]+E_{pos}[i]+E_{seg}[s_i]`}
          annotatedFormula={String.raw`\begin{aligned}e_i^{\mathrm{token}}&=\underbrace{E_{\mathrm{tok}}[x_i]}_{\text{vocabulary ID의 의미 row 조회}}\\e_i^{\mathrm{position}}&=\underbrace{E_{\mathrm{pos}}[i]}_{\text{현재 slot의 순서 row 조회}}\\e_i^{\mathrm{segment}}&=\underbrace{E_{\mathrm{seg}}[s_i]}_{\text{A·B 소속 row 조회}}\\e_i&=\underbrace{e_i^{\mathrm{token}}+e_i^{\mathrm{position}}+e_i^{\mathrm{segment}}}_{\text{세 정보를 같은 hidden 좌표에 결합}}\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}
            \begin{aligned}e_i^{\mathrm{token}}&=\underbrace{E_{\mathrm{tok}}[x_i]}_{\substack{\text{vocabulary ID의}\\[2pt]\text{의미 row 조회}}}\\[9pt]
            e_i^{\mathrm{position}}&=\underbrace{E_{\mathrm{pos}}[i]}_{\substack{\text{현재 slot의}\\[2pt]\text{순서 row 조회}}}\\[9pt]
            e_i^{\mathrm{segment}}&=\underbrace{E_{\mathrm{seg}}[s_i]}_{\substack{\text{A·B 소속}\\[2pt]\text{row 조회}}}\end{aligned}\\[10pt]
            e_i\\[2pt]
            =\underbrace{e_i^{\mathrm{token}}+e_i^{\mathrm{position}}+e_i^{\mathrm{segment}}}_{\substack{\text{세 정보를 같은}\\[2pt]\text{hidden 좌표에 결합}}}
          \end{gathered}`}
          operations={[
            {
              expression: String.raw`E_{\mathrm{tok}}[x_i]`,
              annotation: [
                "discrete token ID로",
                "checkpoint embedding row 조회",
              ],
            },
            {
              expression: String.raw`E_{\mathrm{pos}}[i]`,
              annotation: ["slot index로", "absolute position row 조회"],
            },
            {
              expression: String.raw`E_{\mathrm{seg}}[s_i]`,
              annotation: ["segment label로", "A·B ownership row 조회"],
            },
            {
              expression: String.raw`e_i^{tok}+e_i^{pos}+e_i^{seg}`,
              annotation: [
                "같은 hidden width의 세 vector를",
                "coordinate별로 합성",
              ],
            },
          ]}
          terms={[
            {
              symbol: "x_i",
              name: "Token ID",
              description:
                "Special token을 포함한 i slot의 vocabulary index다.",
            },
            {
              symbol: "i",
              name: "Position ID",
              description: "Sequence 안 absolute slot index다.",
            },
            {
              symbol: "s_i",
              name: "Segment ID",
              description: "A 또는 B 소속을 나타내는 type index다.",
            },
          ]}
          assumptions={[
            "세 embedding table의 output width가 같다.",
            "Tokenizer와 checkpoint config가 일치한다.",
          ]}
          interpretation="Attention mask는 이 합에 더하는 semantic embedding이 아니다. Attention score 단계에서 PAD key를 제거하는 별도 control tensor다."
        />
      </section>
      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          체크포인트마다 자르는 규칙과 패딩 방향, 문장 구분 번호를 확인한다
        </h2>
        <ShortExplainer spec={BOUNDARY_HEAD_SHORT} />
        <TermBreakdown
          title="Release 전에 고정할 항목"
          items={[
            {
              term: "Tokenizer revision",
              description:
                "Vocabulary와 special-token ID를 checkpoint digest와 묶는다.",
            },
            {
              term: "Maximum length",
              description:
                "Position table 범위와 task evidence 보존 길이를 함께 본다.",
            },
            {
              term: "Padding·truncation",
              description:
                "Left/right policy와 label alignment를 train·serve에서 맞춘다.",
            },
            {
              term: "Tensor receipt",
              description:
                "네 tensor의 shape·dtype·첫 fixture 값을 저장한다.",
            },
          ]}
        />
        <div id="paper-bert-input" className="not-prose mt-8">
          <CitationBlock
            source="Hugging Face Transformers — BERT inputs"
            citeKey={1}
            type="paper"
            href="https://huggingface.co/docs/transformers/model_doc/bert"
          >
            현재 API의 input_ids·attention_mask·token_type_ids·position_ids
            shape와 의미를 확인한다. 특정 checkpoint가 모든 optional tensor를
            같은 방식으로 사용한다는 뜻은 아니다.
          </CitationBlock>
        </div>
      </section>
      <NlpMapReturn
        title="BERT input은 token ID 한 줄이 아니라, 같은 slot을 서로 다른 의미로 설명하는 네 tensor다."
        detail="이제 원래 token target은 보존한 채 model이 보는 input만 오염시키면 masked-language-model 학습 문제가 된다."
        nextHref="/cs/ai/bert-mlm-corruption"
        nextLabel="MLM corruption으로 이어가기"
      />
    </div>
  );
}
