import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SELF_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";
import SelfAttentionTensorViz from "./viz/SelfAttentionTensorViz";
import CausalScoreGridViz from "./viz/CausalScoreGridViz";

export default function SelfAttention({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="self-attention" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        셀프 어텐션은 같은 입력 안의 위치끼리 정보를 주고받는다
      </h2>
      <ShortExplainer spec={SELF_HEAD_SHORT} />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          Encoder–decoder attention에서는 query가 decoder에서, key와 value가
          encoder에서 나온다. Self-attention은 query, key, value를 모두 같은
          입력 <code>X</code>의 서로 다른 선형 투영으로 만든다. 따라서 각 token은
          같은 sequence의 다른 위치를 참고해 자신의 representation을 갱신한다.
        </p>
      </div>

      <SelfAttentionTensorViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>같은 입력에서 Q, K, V를 각각 구한다</h3>
      </div>

      <ExplainedFormula
        question="같은 input sequence가 질문·주소·content라는 서로 다른 역할을 어떻게 동시에 맡을까?"
        idea={<>X 자체를 세 번 복사하는 것이 아니라 서로 다른 learned matrix로 투영한다. 같은 token도 query일 때와 key/value일 때 다른 좌표를 가질 수 있다.</>}
        formula={String.raw`\begin{aligned}Q&=XW_Q\\K&=XW_K\\V&=XW_V\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}Q&=\underbrace{XW_Q}_{\text{질문 역할 투영}}\\K&=\underbrace{XW_K}_{\text{주소 역할 투영}}\\V&=\underbrace{XW_V}_{\text{content 역할 투영}}\end{aligned}`}
        operations={[
          { expression: String.raw`XW_Q`, annotation: ["n개 token 표현 X를 W_Q로 투영해", "각 token이 무엇을 찾는지 정한다"] },
          { expression: String.raw`XW_K`, annotation: ["같은 X를 다른 행렬 W_K로 투영해", "각 위치가 대표하는 주소를 만든다"] },
          { expression: String.raw`XW_V`, annotation: ["W_V 투영은 선택됐을 때 실제로", "읽혀 갈 content를 만든다"] },
        ]}
        terms={[
          { symbol: "X\\in\\mathbb R^{n\\times d_{model}}", name: "shared source", description: "n개 token의 현재 layer representation이다." },
          { symbol: "W_Q,W_K,W_V", name: "role projections", description: "질문·주소·content 역할에 맞게 학습되는 서로 다른 parameter이다." },
          { symbol: "Q,K,V", name: "projected tensors", description: "source는 같지만 값과 마지막 차원은 projection 설정에 따라 달라질 수 있다." },
        ]}
        assumptions={["한 self-attention layer의 단일 head 또는 head를 합친 matrix 표기다."]}
        interpretation="‘Q=K=V’라는 약식 표현은 source sequence가 같다는 뜻일 뿐, 실제 tensor 값이나 weight matrix가 같다는 뜻은 아니다."
      />
      <CodeViewButton
        onClick={() =>
          onCodeRef("qkv-projection", codeRefs["qkv-projection"])
        }
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          흔히 “self-attention은 Q=K=V”라고 줄여 말하지만 실제 tensor 값까지
          같다는 뜻은 아니다. 세 projection은 같은 <code>X</code>를 입력으로 받을
          뿐, 서로 다른 학습 parameter <code>W_Q</code>, <code>W_K</code>,
          <code>W_V</code>를 사용한다.
        </p>

        <h3>여러 헤드는 서로 다른 투영을 나란히 학습한다</h3>
      </div>

      <ExplainedFormula
        question="한 개의 attention distribution 대신 여러 representation subspace에서 병렬로 읽으려면?"
        idea={<>model dimension을 H개 head의 projection으로 나누어 각자 score와 weighted sum을 계산하고, 결과를 concat한 뒤 output projection으로 다시 섞는다.</>}
        formula={String.raw`\begin{aligned}Q_h&=XW_h^Q,\quad K_h=XW_h^K\\V_h&=XW_h^V\\a_h&=\operatorname{Attention}(Q_h,K_h,V_h)\\Y&=\operatorname{Concat}(a_1,\ldots,a_H)\\\operatorname{MHA}(X)&=YW_O\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}Q_h&=\underbrace{XW_h^Q,\quad K_h=XW_h^K}_{\text{head h의 질문·주소 subspace}}\\V_h&=\underbrace{XW_h^V}_{\text{head h의 content}}\\a_h&=\underbrace{\operatorname{Attention}(Q_h,K_h,V_h)}_{\text{head h가 따로 읽은 결과}}\\Y&=\underbrace{\operatorname{Concat}(a_1,\ldots,a_H)}_{\text{H개 head 이어 붙이기}}\\\operatorname{MHA}(X)&=\underbrace{YW_O}_{\text{model 차원으로 재혼합}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}Q_h=\underbrace{XW_h^Q,\quad K_h=XW_h^K}_{\substack{\text{head h의 질문·주소}\\[2pt]\text{subspace}}}\\[8pt]V_h=\underbrace{XW_h^V}_{\text{head h의 content}}\\[8pt]a_h=\underbrace{\operatorname{Attention}(Q_h,K_h,V_h)}_{\text{head h가 따로 읽은 결과}}\\[8pt]Y=\underbrace{\operatorname{Concat}(a_1,\ldots,a_H)}_{\text{H개 head 이어 붙이기}}\\[8pt]\operatorname{MHA}(X)=\underbrace{YW_O}_{\substack{\text{model 차원으로}\\[2pt]\text{재혼합}}}\end{gathered}`}
        operations={[
          { expression: String.raw`XW_h^Q,\quad K_h=XW_h^K`, annotation: ["head마다 다른 projection으로", "비교에 쓸 subspace를 따로 만든다"] },
          { expression: String.raw`XW_h^V`, annotation: ["head h가 weighted sum으로 읽어 갈", "content도 head별로 투영한다"] },
          { expression: String.raw`\operatorname{Attention}(Q_h,K_h,V_h)`, annotation: ["각 head가 자기 score와 softmax로", "독립된 attention read를 계산한다"] },
          { expression: String.raw`YW_O`, annotation: ["H개 head 출력을 concat한 뒤", "W_O로 섞어 model dimension에 맞춘다"] },
        ]}
        terms={[
          { symbol: "H", name: "number of query heads", description: "병렬 attention projection의 수이다." },
          { symbol: "W_h^Q,W_h^K,W_h^V", name: "head-specific projections", description: "head마다 다른 comparison·content subspace를 만든다." },
          { symbol: "a_h", name: "head output", description: "h번째 projection에서 계산한 attention read이다." },
          { symbol: "W_O", name: "output projection", description: "concat된 head features를 model dimension으로 다시 혼합한다." },
        ]}
        assumptions={["기본 MHA 표기이다. MQA와 GQA는 query head가 key/value head를 공유하므로 KV projection 수가 다르다."]}
        interpretation="multi-head는 해석 가능한 역할 분담을 보장하지 않는다. 서로 다른 projection과 attention map을 학습할 capacity를 제공하는 구조일 뿐이다."
      />
      <CodeViewButton
        onClick={() =>
          onCodeRef("multi-head-split", codeRefs["multi-head-split"])
        }
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          각 head가 언제나 “문법 담당”, “공참조 담당”처럼 사람이 읽을 수 있는 기능 하나로 갈리지는 않는다. 다만 서로 다른 projection을 사용하므로 하나의
          attention map만 쓸 때보다 여러 관계를 병렬로 표현할 여지가 생긴다.
        </p>
      </div>

      <CausalScoreGridViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Training compute만 보면 score matrix 계산은 대략
          <code>O(n²d)</code>이고 attention probability의 materialization은
          <code>O(n²)</code> memory를 요구할 수 있다.
        </p>
        <p>
          Autoregressive decode에서는 새 query가 과거 key/value만 읽으므로 한 step
          score는 sequence length에 선형이다. 대신 과거 KV cache가 layer·KV
          head·head dimension과 함께 누적된다.
          따라서 “self-attention은 병렬화된다”와 “long-context serving이 싸다”는
          같은 말이 아니다.
        </p>

        <h3>병렬화와 긴 문맥 비용을 함께 봐야 한다</h3>
        <p>
          Recurrent model과 달리 한 layer 안의 모든 위치를 동시에 계산할 수
          있지만, dense self-attention의 score matrix는 sequence length
          <code>n</code>에 대해 <code>n × n</code>으로 커진다. Causal language
          model에서는 미래 위치를 mask하고, 긴 문맥 모델은 sliding window,
          sparse attention, linear attention 같은 변형으로 이 비용을 줄인다.
        </p>
        <p>
          이 글은 attention 연산 자체를 맡는다. Residual connection,
          normalization, feed-forward network와 함께 완전한 block을 만드는
          과정은 <Link to="/cs/ai/transformer-architecture">Transformer 구조 글</Link>
          에서 이어진다.
        </p>
      </div>

      <div id="paper-attention-all-you-need" className="not-prose my-8 border-l border-primary/50 pl-4 scroll-mt-24">
        <p className="text-xs font-bold text-primary">논문 읽기 · Scaled dot-product와 multi-head self-attention</p>
        <p className="mt-2 text-sm font-semibold">Attention Is All You Need</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Scaled dot-product attention을 multi-head로 병렬화하고 recurrence 없이 encoder–decoder sequence
            transduction 경로를 구성했다. 근거는 WMT 번역과 parsing을 포함한 논문의 설정에 한정된다. 모든 현대 LLM 구조나 긴 문맥 비용 해결책까지 원 논문
            하나가 제안했다고 읽을 수는 없다.
          </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline" href="https://arxiv.org/abs/1706.03762" target="_blank" rel="noreferrer">원 논문과 architecture 보기</a>
      </div>
    </section>
  );
}
