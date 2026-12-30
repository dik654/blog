import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import MultiHeadLatentAttentionMechanicsViz from "./multi-head-latent-attention-mechanics/viz/MultiHeadLatentAttentionMechanicsViz";
import CacheCellCountViz from "./multi-head-latent-attention-mechanics/viz/CacheCellCountViz";
import LatentBottleneckViz from "./multi-head-latent-attention-mechanics/viz/LatentBottleneckViz";
import RotationFoldViz from "./multi-head-latent-attention-mechanics/viz/RotationFoldViz";
import PositionPathViz from "./multi-head-latent-attention-mechanics/viz/PositionPathViz";
import ConcatDotViz from "./multi-head-latent-attention-mechanics/viz/ConcatDotViz";
import AbsorptionRegroupViz from "./multi-head-latent-attention-mechanics/viz/AbsorptionRegroupViz";
import TradeoffPathViz from "./multi-head-latent-attention-mechanics/viz/TradeoffPathViz";
import { LlmArchitectureLocator, LlmArchitectureMapReturn } from "./shared/LlmArchitectureLocator";

/**
 * MLA 는 latent 로 압축한 KV 를 흡수한 weight 로 곧장 소비합니다
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 */
export default function MultiHeadLatentAttentionMechanicsArticle() {
  return (
    <div id="overview" className="space-y-16">
      <LlmArchitectureLocator
        current="mla"
        question="과거 토큰의 키와 값을 모두 저장하지 않고 같은 어텐션 결과를 어떻게 계산할까?"
        fixture="DeepSeek-V2가 512차원 잠재 벡터와 64차원 위치 키로 토큰 하나를 생성하는 과정을 본다."
        parentHref="/cs/ai/kv-cache-fundamentals#kv-shape"
        parentLabel="Q·K·V와 토큰별 KV 기록"
      />
      <section id="problem" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">MLA는 토큰을 생성할 때 키와 값을 복원하지 않고 압축한 잠재 벡터를 쓴다
        </h2>
        <MultiHeadLatentAttentionMechanicsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <Link to="/cs/ai/motif-3-architecture#gdla">MLA latent KV compression</Link> 은 token 마다 key·value 를 저차원 latent 하나로 눌러 담아 KV cache 를 줄인다. 먼저 볼 것은 그 압축을 구체적으로 이루는 두 행렬이다. 이어서 decode 에서 latent 를 다시 펼치지 않고 바로 소비하려면 weight 를 어떻게 미리 접어야 하는지, 그 접기가 위치 정보(RoPE)를 왜 별도 경로로 빼내야만 성립하는지를 따라간다.
          </p>
          <p>
            <Link to="/cs/ai/kv-cache-fundamentals#kv-shape">KV cache</Link> 는 decode 마다 과거 token 의 key·value 를 다시 계산하지 않으려고 들고 있는 상태다. 표준 multi-head attention 은 head 마다 독립된 key·value 를 저장하므로 head 수와 head 차원에 비례해 cache 가 커진다. <Link to="/cs/ai/kv-cache-fundamentals#kv-shape-sharing">GQA</Link> 는 head 를 묶어 이 크기를 줄이는 대신 공유된 head 만큼 표현력을 나눠 쓰는 셈이다.
          </p>
          <p>
            MLA는 다른 축을 택한다. head별로 key·value를 따로 두는 대신 모든 head가 공유하는 저차원 latent 벡터 하나만 캐시하고, 필요할 때 head별 up- projection으로 복원하는 방식이다. 그런데 decode에서 매 step마다 이 복원을 다시 하면 압축한 의미가 없어지므로, DeepSeek-V2는 복원 행렬을 query·output 쪽으로 옮겨 접어 두는 방법을 함께 제시했다.
          </p>
        </div>
        <CacheCellCountViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            수치로 보자. DeepSeek-V2(236B)는 d_model=5120, head 128개, head 차원 128을 쓴다. 표준 방식이라면 layer 하나가 token 하나마다 128 head × head마다 128개 값 × K·V 2종류 = 32,768개 원소를 cache해야 한다. MLA는 이것을 latent 차원 512와 위치 전용 차원 64를 더한 576개 원소로 줄인다. 원소 수 기준으로 약 56.9배다.
          </p>
        </div>
        <div id="paper-deepseek-v2" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="DeepSeek-AI · DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model"
            citeKey={1}
            href="https://arxiv.org/abs/2405.04434"
          > 2024년 논문 §2.1이 Multi-head Latent Attention 을 제시한다. Low-rank joint key-value compression 과 decoupled RoPE 로 KV cache 를 GQA 2.25 group 수준까지 줄이면서 MHA 보다 나은 품질을 보였다고 저자가 보고한다. 수치는 236B 모델, 자체 벤치마크 기준이다.
          </CitationBlock>
        </div>
        <ContentBoundary article="multi-head-latent-attention-mechanics" />
      </section>

      <section id="kv-projection" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">차원을 줄였다가 다시 늘리는 사이에 저차원 잠재 벡터를 둔다
        </h2>
        <LatentBottleneckViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8"> MLA는 압축을 두 단계로 나눈다. token의 hidden state h_t를 작은 latent c_t^KV로 내리는 단계가 down-projection이다. 그 latent에서 head별 key·value를 다시 만드는 단계는 up-projection이라 부른다. 이 content 경로에서 캐시에 남는 것은 첫 단계의 결과 하나뿐이며, 위치 전용 64개는 다음 절에서 더한다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            KV down projection은 W^DKV라는 하나의 행렬로 h_t를 d_c 차원 latent로 내린다. K와 V를 따로 내리지 않고 같은 latent를 공유한다. 그 latent가 head별이 아니라 token당 하나라는 것이 핵심이라, 압축률이 head 수만큼 곱으로 커진다.
          </p>
          <p>
            KV up projection은 W^UK, W^UV 두 행렬로 이 latent를 head별 key·value로 되돌린다. prefill처럼 모든 token을 병렬로 처리할 때는 이 복원을 실제로 수행해 표준 attention과 같은 모양으로 계산한다.
          </p>
        </div>
        <ExplainedFormula
          question="h_t 하나에서 어떻게 저차원 latent 하나로 key 와 value 를 함께 표현할까?"
          idea="먼저 모든 head 가 공유하는 좁은 통로로 내려 압축하고, head 가 필요한 순간에만 각자의 up-projection 으로 원래 크기를 되찾는다."
          formula={String.raw`\mathbf{c}_t^{KV}=W^{DKV}\mathbf{h}_t,\qquad \mathbf{k}_t^{C}=W^{UK}\mathbf{c}_t^{KV},\qquad \mathbf{v}_t^{C}=W^{UV}\mathbf{c}_t^{KV}`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{\mathbf{c}_t^{KV}=W^{DKV}\mathbf{h}_t}_{\text{모든 head 공유 latent 로 압축}},\\[8pt]\underbrace{\mathbf{k}_t^{C}=W^{UK}\mathbf{c}_t^{KV}}_{\text{head 별 content key 복원}},\\[8pt]\underbrace{\mathbf{v}_t^{C}=W^{UV}\mathbf{c}_t^{KV}}_{\text{head 별 content value 복원}}\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}\underbrace{\mathbf{c}_t^{KV}=W^{DKV}\mathbf{h}_t}_{\text{모든 head 공유 latent 로 압축}},\\[8pt]\underbrace{\mathbf{k}_t^{C}=W^{UK}\mathbf{c}_t^{KV}}_{\text{head 별 content key 복원}},\\[8pt]\underbrace{\mathbf{v}_t^{C}=W^{UV}\mathbf{c}_t^{KV}}_{\text{head 별 content value 복원}}\end{gathered}`}
          operations={[
            { expression: String.raw`W^{DKV}\mathbf{h}_t`, annotation: ["d_model 차원 hidden state 를 d_c 차원으로 내려", "K 와 V 가 같은 latent 를 공유하게 만듦"] },
            { expression: String.raw`W^{UK}\mathbf{c}_t^{KV}`, annotation: ["latent 를 head 수만큼 넓혀 content key 를 복원", "prefill 처럼 병렬 계산일 때 실제로 수행"] },
            { expression: String.raw`W^{UV}\mathbf{c}_t^{KV}`, annotation: ["같은 latent 에서 content value 를 복원", "key 와 다른 weight 지만 입력은 같은 벡터"] },
          ]}
          terms={[
            { symbol: String.raw`\mathbf{h}_t`, name: "token hidden state", description: "d_model 차원 벡터다. DeepSeek-V2 는 5120." },
            { symbol: String.raw`\mathbf{c}_t^{KV}`, name: "KV latent", description: "d_c 차원으로 압축된 벡터로, content 경로에서 캐시에 남는 유일한 것이다. DeepSeek-V2 는 512." },
            { symbol: String.raw`W^{UK},\,W^{UV}`, name: "up-projection", description: "d_c 를 n_h·d_h 차원으로 넓히는 head 별 복원 행렬이다." },
          ]}
          assumptions={["K와 V는 서로 다른 up-projection 을 쓰지만 입력 latent 는 같은 c_t^KV 하나다.", "Query 쪽도 같은 모양의 down/up 쌍(W^DQ, W^UQ)을 따로 두지만 latent 를 캐시하지는 않는다."]}
          interpretation="캐시 대상이 head 수·head 차원에 비례하던 key·value 에서 head 와 무관한 latent 하나로 바뀌는 것이다. 복원은 필요할 때만, 필요한 쪽에서만 일어난다."
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            latent 차원 d_c는 좁은 통로 하나를 만든다. 이 통로 자체를 low-rank KV bottleneck이라고 부른다. 128개 head가 각자 128차원 key를 가지면 head를 이어 붙인 차원은 16384인데, 이 정보 전부가 512차원 latent 하나를 거쳐야 한다.
          </p>
          <p>
            압축률을 세어 보면 latent 자체는 16384/512=32배 좁다. 그런데 실제 캐시 바이트는 K와 V가 같은 latent를 공유하고 위치 항까지 더한 뒤에 정해지므로, 바로 다음 절의 decoupled RoPE를 더하면 비율이 달라진다.
          </p>
          <p>
            d_c를 얼마로 잡을지가 rank–compression tradeoff다. d_c를 줄이면 캐시와 up-projection 행렬이 함께 작아지지만, 512차원 통로에 16384차원 정보를 우겨넣는 부담도 커져 head들이 서로 구분해야 할 정보가 겹치기 쉬워진다. DeepSeek-V2는 512를 실험으로 골랐다고 밝혔을 뿐, 이 값이 최적이라는 증명은 논문에 없다.
          </p>
          <p>
            <Link to="/cs/ai/math-matrices-svd#low-rank">Low-rank approximation</Link> 이 일반적으로 말하는 절충과 같다. Latent 차원이 실제 정보의 rank 보다 작으면 reconstruction 오차가 생기고, 그 오차가 attention 품질로 새어 나간다.
          </p>
        </div>
      </section>

      <section id="decoupled-rope" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">압축한 키에 RoPE를 바로 적용할 수 없어 위치만 따로 처리한다
        </h2>
        <RotationFoldViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <Link to="/cs/ai/yarn-rope-extension#rope-foundation">RoPE</Link> 는 query 와 key 를 위치에 비례한 각도로 회전시켜 상대 위치만 dot product 에 남기는 방법이다. 그런데 이 회전을 k_t^C 에 바로 적용하면 뒤에서 볼 weight absorption 이 깨진다. 그래서 MLA 는 위치 정보를 압축 경로 밖의 작은 벡터로 따로 만든다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            이유는 회전 자체가 위치 t마다 달라지는 행렬이라는 데 있다. k_t^C=W^UK c_t^KV에 RoPE 회전 R(t)를 곱하면 결과는 R(t)W^UK c_t^KV가 된다. 이 R(t)W^UK는 t마다 다른 행렬이라 미리 한 번 W^Q 쪽으로 접어 재사용할 수 없다. 매 위치마다 다시 곱해야 하면 absorption의 이득이 사라진다.
          </p>
        </div>
        <PositionPathViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            해법은 위치 항을 KV latent를 거치지 않는 별도 경로로 빼는 것이다. query 쪽은 query latent c_t^Q에서 head마다 다른 작은 벡터를, key 쪽은 모든 head가 공유하는 벡터 하나를 hidden state에서 직접 만들고 여기에만 RoPE를 적용한다.
          </p>
        </div>
        <ExplainedFormula
          question="위치 정보는 어디서 따로 만들어져 어떻게 RoPE 를 적용받을까?"
          idea="Query 의 위치 벡터는 query latent c_t^Q 에서 head 별로, key 의 위치 벡터는 모든 head 가 공유하는 하나로 hidden state 에서 직접 만들고, 이 작은 벡터에만 회전을 적용한다."
          formula={String.raw`\mathbf{q}_t^{R}=\operatorname{RoPE}\!\big(W^{QR}\mathbf{c}_t^{Q}\big),\qquad \mathbf{k}_t^{R}=\operatorname{RoPE}\!\big(W^{KR}\mathbf{h}_t\big)`}
          annotatedFormula={String.raw`\underbrace{\mathbf{q}_t^{R}=\operatorname{RoPE}\!\big(W^{QR}\mathbf{c}_t^{Q}\big)}_{\text{head 별 위치 query, 회전 적용}},\qquad \underbrace{\mathbf{k}_t^{R}=\operatorname{RoPE}\!\big(W^{KR}\mathbf{h}_t\big)}_{\text{head 공유 위치 key, }h_t\text{에서 직접}}`}
          mobileFormula={String.raw`\begin{gathered}\underbrace{\mathbf{q}_t^{R}=\operatorname{RoPE}\!\big(W^{QR}\mathbf{c}_t^{Q}\big)}_{\text{head 별 위치 query, 회전 적용}},\\[8pt]\underbrace{\mathbf{k}_t^{R}=\operatorname{RoPE}\!\big(W^{KR}\mathbf{h}_t\big)}_{\text{head 공유 위치 key, }h_t\text{에서 직접}}\end{gathered}`}
          operations={[
            { expression: String.raw`W^{QR}\mathbf{c}_t^{Q}`, annotation: ["query latent 에서 head 별 위치 벡터를 만들어", "content query 와 나란히 이어 붙일 준비"] },
            { expression: String.raw`W^{KR}\mathbf{h}_t`, annotation: ["압축 latent 를 거치지 않고 h_t 에서 직접 만들어", "모든 head 가 이 벡터 하나를 공유"] },
            { expression: String.raw`\operatorname{RoPE}(\cdot)`, annotation: ["위치 t 에 비례한 각도로 좌표쌍을 회전시켜", "회전이 latent 압축 경로 밖에서만 일어나게 함"] },
          ]}
          terms={[
            { symbol: String.raw`\mathbf{q}_t^{R},\,\mathbf{k}_t^{R}`, name: "위치 query/key", description: "차원 d_h^R. DeepSeek-V2 는 64로, content 차원 128의 절반이다." },
            { symbol: String.raw`W^{QR}`, name: "위치 query projection", description: "query latent c_t^Q 에서 head 별 위치 벡터를 만드는 행렬이다." },
            { symbol: String.raw`W^{KR}`, name: "위치 key projection", description: "h_t 에서 직접 위치 벡터 하나를 만드는 행렬로, 모든 head 가 같은 결과를 쓴다." },
          ]}
          assumptions={["k_t^R 은 head 사이에 공유되므로 캐시에는 head 수와 무관하게 한 벡터만 늘어난다.", "q_t^R 은 head 마다 다르지만 decode 매 step 새로 계산될 뿐 캐시되지는 않는다."]}
          interpretation="위치 정보가 압축·복원 경로 밖에 있으므로 회전 R(t) 는 이 작은 벡터에만 곱해지고, content 쪽 up-projection W^UK 는 위치와 무관한 고정 행렬로 남아 뒤의 absorption 이 성립한다."
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            수치로 보면 위치 경로가 얼마나 얇은지 드러난다. d_h^R=64를 head마다 따로 뒀다면 128개 head가 64×128=8192개 원소를 캐시해야 하지만, key 쪽을 공유해 토큰당 64개만 늘어난다. 앞 절의 576은 여기에 content latent 512를 합친 값이다.
          </p>
        </div>
      </section>

      <section id="content-position" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">내용 벡터끼리의 내적과 위치 벡터끼리의 내적을 더해 어텐션 점수를 구한다
        </h2>
        <ConcatDotViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8"> query와 key는 각각 content 부분과 위치 부분을 이어 붙인 벡터다. 두 벡터를 이어 붙이고 내적을 하면 결과는 이어 붙인 부분끼리의 내적을 각각 구해 더한 값과 같으므로, attention 점수는 자동으로 두 항의 합으로 갈라진다.
          </p>
          <p>
            content query는 q_t^C=W^UQ c_t^Q, content key는 k_t^C=W^UK c_t^KV로 앞 절까지 나온 두 latent에서 만들어진다. positional query·key는 방금 만든 q_t^R, k_t^R이다. 최종 벡터는 각각 [q_t^C; q_t^R], [k_t^C; k_t^R]이다.
          </p>
          <p>
            score = q_t^C·k_t^C + q_t^R·k_t^R이며, 앞 항은 512차원 latent를 거친 content 유사도, 뒷 항은 64차원 위치 유사도다. 두 항은 서로 다른 weight와 서로 다른 차원에서 독립적으로 계산되고 마지막에 더해질 뿐이다.
          </p>
          <p>
            decoupled content/position attention이라는 이름이 가리키는 것이 바로 이 분리다. 표준 RoPE 적용 attention은 이 둘을 애초에 나누지 않아 회전이 content 계산 속으로 섞여 들어가지만, MLA는 둘을 끝까지 분리해 둔다.
          </p>
        </div>
        <TermBreakdown
          title="MLA 의 query·key 를 이루는 네 조각"
          description="이어 붙여진 두 벡터 안에서 서로 다른 역할을 하는 부분들이다."
          items={[
            { term: "Content query", description: "q_t^C=W^UQ c_t^Q. Query latent 에서 복원된, 위치와 무관한 부분이다.", example: "차원 128", boundary: "회전이 걸리지 않으므로 이 부분만 따로 weight absorption 대상이 된다." },
            { term: "Content key", description: "k_t^C=W^UK c_t^KV. KV latent 에서 복원된, 위치와 무관한 부분이다.", example: "차원 128", boundary: "decode 에서는 실제로 복원하지 않고 흡수된 형태로만 등장한다." },
            { term: "Positional query", description: "q_t^R=RoPE(W^QR c_t^Q). Head 별로 다른 위치 전용 부분이다.", example: "차원 64", boundary: "매 decode step 마다 새로 계산되고 캐시되지 않는다." },
            { term: "Positional key", description: "k_t^R=RoPE(W^KR h_t). 모든 head 가 공유하는 위치 전용 부분이다.", example: "차원 64, head 공유", boundary: "head 별로 따로 두면 캐시가 head 수만큼 커져 목적이 무너진다." },
          ]}
        />
      </section>

      <section id="weight-absorption" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          결합법칙으로 차원을 늘리는 투영 행렬을 다른 가중치에 합친다
        </h2>
        <AbsorptionRegroupViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8"> 학습이 끝나면 W^UK, W^UV는 고정된다. 이 두 행렬을 다른 행렬과 미리 곱해 접어 두는 재결합이 weight absorption이다. content 점수와 출력은 행렬곱의 결합 순서를 바꿔도 같은 값이라는 사실만으로 성립하며, 추가 학습은 필요 없다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            query-side absorption은 content 점수 계산에 쓴다. q_t^C·k_t^C = q_t^C·(W^UK c_j^KV)인데, 이를 (W^UK^T q_t^C)·c_j^KV로 다시 묶으면 과거 token마다 k_j^C를 만들 필요 없이 캐시된 c_j^KV를 latent 공간에서 바로 상대할 수 있다.
          </p>
          <p>
            value-side absorption은 출력 쪽이다. 가중합 결과를 W^UV로 복원한 뒤 W^O를 곱하는 대신, W^O W^UV를 먼저 곱해 둔 하나의 행렬로 latent 가중합을 바로 model 차원으로 보낸다. v_j^C도 끝까지 만들어지지 않는다.
          </p>
        </div>
        <ExplainedFormula
          question="decode 에서 과거 latent 를 다시 펼치지 않고 어떻게 점수와 출력을 계산할까?"
          idea="내적과 가중합은 결합법칙을 따르므로 W^UK 는 query 쪽으로, W^UV 는 W^O 쪽으로 미리 옮겨 곱해 두면 계산 순서만 바뀌고 값은 같다."
          formula={String.raw`\text{score}^{C}_{t,j}=(\mathbf{q}_t^{C})^{\!\top}W^{UK}\mathbf{c}_j^{KV}=\big((W^{UK})^{\!\top}\mathbf{q}_t^{C}\big)^{\!\top}\mathbf{c}_j^{KV},\qquad \mathbf{o}_t=(W^{O}W^{UV})\sum_j p_{t,j}\,\mathbf{c}_j^{KV}`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{(W^{UK})^{\!\top}\mathbf{q}_t^{C}}_{\text{query-side absorption, 새 토큰마다 한 번}}\!{}^{\top}\underbrace{\mathbf{c}_j^{KV}}_{\text{캐시된 latent, 복원 없이 그대로}},\\[8pt] \mathbf{o}_t=\underbrace{(W^{O}W^{UV})}_{\text{value-side absorption, 미리 접어 둔 상수}}\underbrace{\sum_j p_{t,j}\,\mathbf{c}_j^{KV}}_{\text{latent 공간에서의 가중합}}\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}\underbrace{(W^{UK})^{\!\top}\mathbf{q}_t^{C}}_{\substack{\text{query-side}\\[2pt]\text{absorption,}\\[2pt]\text{새 토큰마다 한 번}}}\!{}^{\top}\underbrace{\mathbf{c}_j^{KV}}_{\substack{\text{캐시된 latent,}\\[2pt]\text{복원 없이 그대로}}},\\[8pt]\mathbf{o}_t=\\[8pt]\underbrace{(W^{O}W^{UV})}_{\substack{\text{value-side}\\[2pt]\text{absorption,}\\[2pt]\text{미리 접어 둔 상수}}}\;\underbrace{\sum_j p_{t,j}\,\mathbf{c}_j^{KV}}_{\substack{\text{latent 공간에서의}\\[2pt]\text{가중합}}}\end{gathered}`}
          operations={[
            { expression: String.raw`(W^{UK})^{\!\top}\mathbf{q}_t^{C}`, annotation: ["현재 query 를 head 별 up-projection 의 전치로 접어", "512차원 latent 공간의 벡터로 바꿈 — 새 token 마다 head당 한 번"] },
            { expression: String.raw`\sum_j p_{t,j}\,\mathbf{c}_j^{KV}`, annotation: ["attention 가중치로 과거 latent 를 그대로 가중합해", "v_j^C 를 한 번도 만들지 않음"] },
            { expression: String.raw`W^{O}W^{UV}`, annotation: ["value up-projection 과 output projection 을 미리 곱해", "가중합 결과를 latent 공간에서 model 차원으로 한 번에 보냄"] },
          ]}
          terms={[
            { symbol: String.raw`p_{t,j}`, name: "attention 가중치", description: "content 점수와 위치 점수를 더한 score 에 softmax 를 적용한 값이다." },
            { symbol: String.raw`(W^{UK})^{\!\top}`, name: "흡수된 query 쪽 행렬", description: "d_h×d_c 행렬의 전치로, 행렬 자체는 고정이고 새 token 마다 head 별로 q_t^C 에 한 번 곱한다." },
            { symbol: String.raw`W^{O}W^{UV}`, name: "흡수된 output 쪽 행렬", description: "학습 후 고정된 두 행렬의 곱으로, 추론 내내 상수다." },
          ]}
          assumptions={["W^UK, W^UV, W^O 사이에 비선형이 없어야 결합법칙으로 순서를 바꿀 수 있다.", "content 부분에만 적용된다. 위치 부분은 RoPE 회전이 t 마다 달라 같은 방식으로 접을 수 없다."]}
          interpretation="Content 점수의 내적 차원이 128에서 512로 늘어 head당 곱셈은 늘지만, 캐시에서 읽는 바이트는 head 차원과 무관한 latent 512개와 위치 key 64개, 합쳐 576개 원소로 고정된다. Decode 는 메모리 대역폭에 묶여 있어 이 교환이 순이익이 된다."
        />
        <AlgorithmBlock
          title="MLA decode: 새 token 하나가 흡수된 weight 로 latent 캐시와 만나는 한 step"
          input={[
            "h_t ∈ R^{d_model} (현재 token hidden state)",
            "캐시 C=[c_1^KV,…,c_{t-1}^KV] ∈ R^{(t-1)×d_c}, K^R=[k_1^R,…,k_{t-1}^R] ∈ R^{(t-1)×d_h^R}",
            "흡수된 상수 행렬 (W^UK)^T (head 별), W^O W^UV, 그리고 W^DQ, W^UQ, W^QR, W^KR",
          ]}
          steps={[
            { code: "c_t^KV ← W^DKV h_t;  C.append(c_t^KV)", note: "새 token 의 latent 만 압축해 캐시에 더한다. k_t^C, v_t^C 는 만들지 않는다." },
            { code: "k_t^R ← RoPE(W^KR h_t);  K^R.append(k_t^R)", note: "위치 key 는 head 공유이므로 벡터 하나만 캐시에 더한다." },
            { code: "c_t^Q ← W^DQ h_t", note: "query 쪽 latent 를 압축한다. 이 값은 캐시하지 않는다." },
            { code: "for head i: q_t^{C,i} ← W^UQ_i c_t^Q;  q_t^{R,i} ← RoPE(W^QR_i c_t^Q)", note: "head 별 content query 와 위치 query 를 만든다." },
            { code: "for head i: q'^i_t ← (W^UK_i)^T q_t^{C,i}", note: "query-side absorption. Head 당 한 번이며, 과거 token 수와 무관하다." },
            { code: "for head i, j=1..t: score_{i,j} ← q'^i_t · c_j^KV + q_t^{R,i} · k_j^R", note: "content 내적과 위치 내적을 각각 구해 더한다." },
            { code: "p_i ← softmax(score_i / sqrt(d_h + d_h^R))", note: "표준 attention 과 같은 scaling 을 두 항 합의 차원으로 적용한다." },
            { code: "for head i: o_i ← Σ_j p_{i,j} c_j^KV", note: "latent 공간에서 가중합을 구한다. v_j^C 는 등장하지 않는다." },
            { code: "out ← Σ_i (W^O_i W^UV_i) o_i", note: "value-side absorption. 마지막에 한 번만 model 차원으로 투영한다." },
          ]}
          repeatUntil="다음 token 이 생성될 때마다 캐시 C, K^R 에 한 줄씩 더하며 반복한다."
          output="attention 출력 out ∈ R^{d_model}, 갱신된 캐시 C, K^R (k_t^C, v_t^C 는 어느 step 에서도 저장되지 않는다)"
        />
      </section>

      <section id="boundary" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">가중치를 합치면 메모리를 덜 오가고 헤드당 곱셈은 늘어난다
        </h2>
        <TradeoffPathViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8"> MLA 는 공짜가 아니다. Content 점수의 내적을 128차원에서 512차원으로 늘려 head당 곱셈이 네 배 늘어난 대가로 캐시 바이트를 56.9배 줄인다. Decode 가 <Link to="/cs/ai/kv-cache-fundamentals#kv-shape">메모리 대역폭에 묶여 있다는 전제</Link> 아래에서만 이 교환이 이득이다.
          </p>
          <p>
            그래서 실제 구현은 경로를 나눈다. vLLM의 MLA kernel은 prefill처럼 query·key 비율이 1에 가까울 때는 흡수하지 않은(naive) 경로로 head별 key·value를 실제로 복원해 계산량을 아끼고, decode처럼 비율이 작을 때만 흡수된 경로를 쓴다.
          </p>
          <p>
            둘째 한계는 absorption이 선형 재결합이라는 점이다. W^UK, W^UV 사이에 비선형이나 위치 의존 행렬이 끼면 결합법칙이 깨져 접을 수 없다. decoupled RoPE가 있는 이유가 바로 이 한계를 피하기 위해서다.
          </p>
          <p>
            셋째, d_c 를 더 줄이는 선택은 이 글의 범위가 아니다. Rank–compression tradeoff 가 어디까지 버티는지는 구현마다 다른 실험 질문이고, 이어지는 <Link to="/cs/ai/qwen36-hybrid-architecture#deltanet-state"> Gated DeltaNet 계열의 recurrent state</Link> 처럼 latent 크기를 완전히 고정 shape 으로 바꾸는 접근도 있다.
          </p>
        </div>
        <div id="paper-deepseek-v3" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="DeepSeek-AI · DeepSeek-V3 Technical Report"
            citeKey={2}
            href="https://arxiv.org/abs/2412.19437"
          > 2024년 후속 보고서는 671B 모델에 같은 MLA 설계를 그대로 채택했다고 밝혀, 이 글의 압축·absorption 설계가 DeepSeek-V2 한 세대의 실험이 아니라 이어지는 구성임을 확인해 준다. 세부 dimension 은 두 보고서가 조금 다를 수 있다.
          </CitationBlock>
        </div>
        <div id="paper-vllm-mla" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="vLLM Project · MLA attention 구현 (mla_attention)"
            citeKey={3}
            href="https://docs.vllm.ai/en/v0.22.0/api/vllm/model_executor/layers/attention/mla_attention/"
            type="code"
          > 공식 구현 문서는 prefill 을 compute-friendly naive 경로로, decode 를 data-movement-friendly absorbed 경로로 나눈다고 설명한다. 캐시된 latent (kv_c)와 위치 key(k_pe)를 분리해 저장한다는 서술도 이 문서를 따른다.
          </CitationBlock>
        </div>
        <ProgressiveDetail
          title="MHA·GQA·MLA 의 token당 KV cache 원소 수를 어떻게 비교할까?"
          preview="MHA는 2·n_h·d_h, GQA는 2·n_g·d_h, MLA는 d_c+d_h^R 개 원소다. DeepSeek-V2 숫자를 넣으면 MLA 는 GQA의 group 2.25개와 같은 크기다."
        >
          <p>
            MHA는 K·V 2종류 × 128 head × head마다 128개 값 = 32,768개다. GQA를 KV group 8개로 예로 들면 K·V 2종류 × 8 group × group마다 128개 값 = 2,048개가 되고, MLA에서는 내용 latent 512개와 위치 전용 64개를 합친 576개로 끝난다. 576을 K·V 두 종류와 head 폭 128의 곱으로 나누면 2.25가 나와, 논문이 말한 "GQA 2.25 group과 같은 크기"라는 문장이 그대로 재현된다.
          </p>
          <p>
            이 비교는 원소 수 기준이며 실제 byte 는 <Link to="/cs/ai/kv-cache-fundamentals#kv-shape-formula">dtype</Link> 에 곱해진다. Query 쪽 압축(d_c'=1536)은 캐시되지 않으므로 이 비교에 들어가지 않는다.
          </p>
        </ProgressiveDetail>
      </section>
      <LlmArchitectureMapReturn
        title="MLA는 문맥 전체를 고정 크기로 만들지 않고, token마다 저장하는 KV 폭을 latent로 줄인다."
        detail="다음 글은 한 단계 더 나아가 token별 기록 자체를 고정 크기 recurrent state 하나로 바꾸는 계열을 비교한다."
        nextHref="/cs/ai/linear-attention-and-state-space-models"
        nextLabel="다음: Linear attention과 SSM"
      />
    </div>
  );
}
