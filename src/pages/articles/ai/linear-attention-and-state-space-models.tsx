import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import LinearAttentionAndStateSpaceModelsViz from "./linear-attention-and-state-space-models/viz/LinearAttentionAndStateSpaceModelsViz";
import KernelOrderViz from "./linear-attention-and-state-space-models/viz/KernelOrderViz";
import RankOneUpdateViz from "./linear-attention-and-state-space-models/viz/RankOneUpdateViz";
import CapacityOverlapViz from "./linear-attention-and-state-space-models/viz/CapacityOverlapViz";
import { SSM_HEAD_SHORT, HYBRID_HEAD_SHORT } from "./linear-attention-and-state-space-models/viz/sectionHeads.shorts";
import { LlmArchitectureLocator, LlmArchitectureMapReturn } from "./shared/LlmArchitectureLocator";

/**
 * Linear attention과 SSM은 고정 크기 state로 attention의 KV 성장을 없앤다
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 * 절 머리 그림: problem(4장면 Viz)·kernel-trick(곱셈 순서 Viz)·recurrent-state(rank-1 Viz)·tradeoff(겹침 Viz)는 기존 Viz를 h2 바로 아래에 두고,
 * 기존 Viz가 없는 ssm·hybrid 절은 viz/sectionHeads.shorts.ts의 작은 흐름 그림을 둔다.
 */
export default function LinearAttentionAndStateSpaceModelsArticle() {
  return (
    <div id="overview" className="space-y-16">
      <LlmArchitectureLocator
        current="linear"
        question="지난 토큰을 다시 읽지 않고 고정된 크기의 상태 하나로 계산을 어떻게 이어 갈까?"
        fixture="d=128, 토큰 64K개일 때 어텐션의 키·값 기록 32 MiB와 상태 행렬 64 KiB를 비교한다."
        parentHref="/cs/ai/attention-theory#self-attention"
        parentLabel="토큰별 기록을 직접 읽는 셀프 어텐션"
      />
      <section id="problem" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          시퀀스 믹서는 과거의 정보를 크기가 고정된 상태에 저장할 수 있다
        </h2>
        <LinearAttentionAndStateSpaceModelsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            전체 어텐션(full attention)은 토큰마다 키(key)와 값(value)을 저장한다. 토큰을 하나 읽을 때마다 현재 질의(query)를 저장된 키들과 비교해 값의 가중합을 구한다.
            선형 어텐션(linear attention)과 상태 공간 모델(SSM)은 지금까지 읽은 정보를 크기가 고정된 상태에 담아 둔다.
            문맥이 길어져도 상태의 크기와 토큰 하나를 처리하는 비용은 그대로다.
          </p>
          <p>
            과거의 정보를 저장하고 읽는 방법은 달라도 세 방식 모두 다른 위치의 정보를 현재 위치의 표현에 섞는다.
            모델에서 이 일을 맡는 하위 층을 시퀀스 믹서(sequence mixer)라고 한다. 질의와 키, 값의 역할은{" "}
            <Link to="/cs/ai/attention-theory">어텐션의 Q, K, V</Link>에서 살펴볼 수 있다.
          </p>
          <p>
            먼저 질의 Q와 키 K에 커널 특징 사상 φ를 적용한다. 값 V는 그대로 쓴다. 곱셈 순서를 바꾸면 앞에서 계산한 상태를 다음 토큰에 이어 쓸 수 있다.
            이어서 상태 공간 모델과 Mamba가 상태를 갱신하는 방법을 살펴본다. 마지막으로 기록을 압축할 때 잃는 정보와 일부 층에만 원래 기록을 남기는 이유를 알아본다.
          </p>
          <p>
            위 그림에서 전체 어텐션은 토큰이 늘 때마다 키와 값의 기록(KV)에 한 쌍씩 덧붙인다.
            선형 어텐션과 상태 공간 모델은 같은 크기의 상태에 새 토큰의 정보를 반영한다.
          </p>
        </div>
        <ContentBoundary article="linear-attention-and-state-space-models" />
      </section>

      <section id="kernel-trick" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          커널 특징 사상으로 φ(K)ᵀV를 먼저 묶으면 어텐션 계산량이 길이에 비례한다
        </h2>
        <KernelOrderViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            선형 어텐션에서는 질의와 키에 커널 특징 사상(kernel feature map) φ를 적용한다.
            softmax(QKᵀ)에서는 지수 함수를 쓰지만, 여기서는 두 특징 벡터의 내적으로 유사도를 구한다.
            유사도 similarity(q, k)를 φ(q)·φ(k)로 정하면 곱셈의 결합법칙에 따라 φ(K)ᵀ와 V를 먼저 곱할 수 있다.
          </p>
          <p>
            그림의 순서 A에서는 질의 n개를 각각 키 n개와 비교하므로 전체 계산량은 O(n²)이다.
            순서 B에서는 φ(K)ᵀV를 먼저 만들고 모든 질의가 이 행렬을 함께 쓴다. 특징과 값의 차원을 고정하면 전체 계산량은 O(n)으로 줄어든다.
          </p>
          <p>
            한 헤드에서 두 차원이 모두 d=128이면 φ(K)ᵀV는 원소가 16,384개인 128×128 행렬이다.
            질의 수 n이 1,000에서 100만으로 늘어도 행렬의 크기는 같다. 이 행렬에 더할 키와 값의 쌍만 늘어난다.
          </p>
        </div>
        <ExplainedFormula
          question="φ(Q)(φ(K)ᵀV)로 묶으면 어떻게 직전 계산을 이어 쓸 수 있을까?"
          idea="φ(K)ᵀV에는 질의가 들어가지 않는다. 키와 값이 들어올 때마다 이 행렬에 한 항씩 더해 둔다. 그러면 질의를 받았을 때 마지막 곱셈만으로 정규화 전 출력을 얻는다."
          formula={String.raw`O = \phi(Q)\big(\phi(K)^\top V\big),\qquad S_t = S_{t-1} + \phi(k_t)v_t^\top,\ \ o_t = \phi(q_t)^\top S_t`}
          annotatedFormula={String.raw`\begin{gathered}O = \underbrace{\phi(Q)}_{\text{query 사상}}\;\underbrace{\big(\phi(K)^\top V\big)}_{\text{query 와 무관한 누적}},\\[12pt]\underbrace{S_t = S_{t-1} + \phi(k_t)v_t^\top}_{\text{위치마다 rank-1 누적}},\\[12pt]\underbrace{o_t = \phi(q_t)^\top S_t}_{\text{현재 state 를 읽음}}\end{gathered}`} mobileFormula={String.raw`\begin{gathered}O = \underbrace{\phi(Q)}_{\text{query 사상}}\underbrace{\big(\phi(K)^\top V\big)}_{\substack{\text{query 와}\\[2pt]\text{무관한 누적}}},\\[10pt]\underbrace{S_t = S_{t-1} + \phi(k_t)v_t^\top}_{\text{위치마다 rank-1 누적}},\\[10pt]\underbrace{o_t = \phi(q_t)^\top S_t}_{\text{현재 state 를 읽음}}\end{gathered}`}
          operations={[
            { expression: String.raw`\phi(K)^\top V`, annotation: ["변환한 키와 원래 값의 외적을 더해", "질의와 무관한 d×d 행렬을 만든다."] },
            { expression: String.raw`\phi(Q)\big(\phi(K)^\top V\big)`, annotation: ["결합법칙에 따라 질의를 마지막에 쓴다.", "변환한 질의에 앞서 구한 행렬을 곱한다."] },
            { expression: String.raw`S_t = S_{t-1} + \phi(k_t)v_t^\top`, annotation: ["미래의 토큰을 볼 수 없을 때는", "현재 토큰의 rank-1 항만 새로 더한다."] },
            { expression: String.raw`o_t=\phi(q_t)^\top S_t`, annotation: ["갱신한 상태를 현재 질의로 읽으면", "정규화 전 출력 하나를 얻는다."] },
          ]}
          terms={[
            { symbol: String.raw`\phi`, name: "커널 특징 사상", description: "질의와 키를 성분이 양수인 특징 벡터로 바꾼다. 두 벡터의 내적으로 유사도를 구한다." },
            { symbol: "Q, K, V", name: "질의·키·값", description: "질의 Q와 키 K에는 φ를 적용한다. 값 V는 그대로 사용한다." },
            { symbol: String.raw`S_t`, name: "d×d 상태 행렬", description: "위치 t까지의 키와 값으로 구한 φ(K)ᵀV다. 이 예에서는 특징과 값의 차원이 모두 d다." },
          ]}
          assumptions={[
            "위 식은 소프트맥스(softmax)의 분모에 해당하는 정규화 항을 생략했다. 실제로는 φ(k)의 합도 별도 벡터에 모은다.",
            "모든 위치를 참조할 때는 합을 한 번에 구한다. 현재 위치까지만 참조할 때는 위치별로 합을 누적한다.",
          ]}
          interpretation="지금까지의 키와 값을 모은 행렬을 현재 질의로 읽으면 정규화 전 출력을 얻는다. d=128이면 이 행렬의 원소 수는 16,384개로 고정된다."
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            비인과적 선형 어텐션에서는 모든 위치의 키를 쓸 수 있으므로 φ(K)ᵀV를 한 번만 구한다.
            다음 토큰을 예측할 때는 미래의 키를 볼 수 없다는 인과 조건(causal)이 붙는다.
            이때는 현재 위치까지 더한 결과를 순환 상태(recurrent state)로 저장해 다음 위치에서 이어 쓴다.
          </p>
        </div>
        <div id="paper-linear-attention" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Katharopoulos, Vyas, Pappas, Fleuret · Transformers are RNNs: Fast Autoregressive Transformers with Linear Attention"
            citeKey={1}
            href="https://arxiv.org/abs/2006.16236"
          >
            2020년 ICML 논문에서 저자들은 커널 특징 사상을 써서 softmax(QKᵀ)V의 유사도 계산을 바꿨다.
            이렇게 하면 셀프 어텐션을 O(n)에 계산할 수 있다.
            이 선형 어텐션을 순환 신경망처럼 쓰면 자기회귀 추론에 필요한 상태의 크기가 일정하다.
            저자들은 매우 긴 시퀀스를 자기회귀 방식으로 생성할 때 최대 4,000배 빨라졌다고 보고했다.
            이 배율은 논문에서 정한 실험 조건에 해당한다.
          </CitationBlock>
        </div>
      </section>

      <section id="recurrent-state" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          크기가 고정된 상태 하나로 다음 토큰의 출력을 어떻게 계산할까?
        </h2>
        <RankOneUpdateViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            현재 위치까지만 참조하는 선형 어텐션은 φ(K)ᵀV의 누적값을 d×d 상태 행렬 S에 저장한다. 새 토큰이 들어오면 변환한 키와 원래 값의 외적(outer product)을 S에 더한다.
            정규화에 쓰는 벡터 z에는 변환한 키를 더한다. 행렬과 벡터의 크기는 모두 문맥 길이 n과 무관하다.
          </p>
          <p>
            헤드 하나를 기준으로 KV와 상태 행렬의 크기를 비교한다. d=128이고 키와 값을 FP16으로 저장하면 토큰 하나당
            2종류 × 128개 × 2바이트 = 512바이트가 든다. 토큰 65,536개의 기록은 65,536 × 512바이트 = 32 MiB다.
          </p>
          <p>
            같은 차원에서 FP32 상태 행렬은 128행 × 128열 × 4바이트 = 65,536바이트, 곧 64 KiB다.
            키와 값의 기록은 이 행렬의 512배다. 여기서 뺀 정규화 벡터 z까지 FP32로 저장하면 128 × 4바이트가 더 들어 총 64.5 KiB다.
          </p>
          <p>
            전체 어텐션은 토큰이 늘수록 한 단계에서 읽어야 할 키와 값의 기록도 길어진다.
            선형 어텐션은 단계마다 같은 크기의 상태를 읽고 다시 쓴다.
          </p>
          <p>
            토큰 하나를 처리하는 비용이 일정하므로 시퀀스 전체를 처리하는 시간은 토큰 수 n에 비례한다.
            이처럼 전체 계산량이 O(n)인 방식을 선형 시간 시퀀스 모델링(linear-time sequence modeling)이라고 한다.
          </p>
        </div>
        <AlgorithmBlock
          title="순환 상태를 쓰는 선형 어텐션이 토큰 하나를 처리하는 과정"
          input={["이전 상태 행렬 S_{t-1} (d×d)와 정규화 벡터 z_{t-1}", "현재 토큰의 q_t, k_t, v_t", "커널 특징 사상 φ"]}
          steps={[
            { code: "k̃_t ← φ(k_t);  q̃_t ← φ(q_t)", note: "키와 질의에 φ를 적용해 특징 벡터로 바꾼다." },
            { code: "S_t ← S_{t-1} + k̃_t v_tᵀ", note: "변환한 키와 원래 값의 외적(rank-1 항)을 d×d 상태 행렬에 더한다. 지수 함수는 계산하지 않는다." },
            { code: "z_t ← z_{t-1} + k̃_t", note: "정규화에 쓸 벡터에 변환한 키를 더한다." },
            { code: "o_t ← (q̃_tᵀ S_t) / (q̃_tᵀ z_t)", note: "현재 질의로 읽은 값을 분모 q̃_tᵀ z_t로 나눠 정규화한다." },
          ]}
          output="현재 출력 o_t와 다음 단계에서 쓸 S_t, z_t"
          repeatUntil="마지막 토큰까지 반복한다. 위치 t가 바뀌어도 상태 행렬의 크기는 d×d로 일정하다."
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            소프트맥스는 유사도 표의 각 행에서 정규화에 쓸 분모를 구한다.
            여기서는 변환한 키를 벡터 z_t에 모은 다음, 이 벡터와 변환한 질의의 내적으로 분모를 구한다.
            다음 절의 선택적 상태 공간 모델은 이전 상태를 이어 쓰되 새 입력을 반영하는 방식을 바꾼다.
          </p>
        </div>
      </section>

      <section id="ssm" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          상태 공간 모델은 같은 순환 계산을 행렬과 벡터의 곱으로 일반화한다
        </h2>
        <ShortExplainer spec={SSM_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            상태 공간 모델(state space model, SSM)은 연속 시간 신호 처리에서 나온 순환 계산을 쓴다.
            앞에서 본 선형 어텐션은 상태 행렬에 외적 하나를 더했다. 상태 공간 모델에서는 이전 상태 x_{"{t-1}"}에 행렬 A를 곱하고 현재 입력 u_t에는 행렬 B를 곱한다.
            두 결과를 더해 새 상태 x_t를 구하고 여기에 행렬 C를 곱해 출력 y_t를 얻는다.
          </p>
          <p>
            초기 상태 공간 모델인 S4는 학습한 행렬 A, B, C를 추론할 때 고정한다.
            이처럼 선형 계산의 규칙이 시간에 따라 바뀌지 않는 성질을 선형 시불변(linear time-invariant, LTI)이라 한다.
            덕분에 시퀀스 전체를 합성곱(convolution)으로 한 번에 계산할 수 있다.
            다만 모든 위치에 같은 규칙을 쓰므로 토큰의 내용을 보고 기억할 정보를 고르기는 어렵다.
          </p>
          <p>
            Mamba에서는 현재 입력에 따라 B, C와 이산화 간격 Δ가 달라진다. Δ가 바뀌면 행렬 A가 이전 상태에 미치는 영향도 달라진다.
            가령 정보가 적은 토큰에서 Δ가 작으면 이전 상태를 거의 그대로 유지한다. 새 사실을 담은 토큰에서 Δ가 크면 그 내용을 상태에 더 많이 반영한다.
            입력에 따라 갱신할 내용을 고른다는 뜻에서 선택적 상태 공간 모델(selective SSM)이라고 부른다.
          </p>
          <p>
            이렇게 갱신 규칙이 위치마다 달라지면 S4처럼 시퀀스 전체에 같은 합성곱을 적용할 수 없다.
            Mamba는 대각 행렬 A를 써서 채널별로 상태를 독립적으로 갱신한다.
            GPU에 맞춘 병렬 스캔(hardware-aware parallel scan)으로 순환 계산을 나눠 긴 시퀀스도 빠르게 처리한다.
          </p>
        </div>
        <TermBreakdown
          title="토큰마다 상태 갱신 규칙을 바꿀 수 있을까?"
          description="두 모델은 x_t = Ax_{t-1}+Bu_t, y_t=Cx_t를 기본식으로 쓴다. S4는 모든 위치에 같은 규칙을 쓰고 Mamba는 입력에 맞춰 규칙을 바꾼다."
          items={[
            {
              term: "S4 · 선형 시불변 모델",
              description: "추론할 때 A, B, C를 고정하므로 시퀀스 전체를 합성곱 한 번으로 계산한다.",
              example: "Long Range Arena에서 길이가 16K인 Path-X 문제를 풀었다.",
              boundary: "모든 위치에서 같은 방식으로 이전 상태를 반영한다.",
            },
            {
              term: "Mamba · 선택적 상태 공간 모델",
              description: "입력에 따라 B, C와 Δ가 바뀐다. 토큰마다 새 정보를 얼마나 반영할지 조절할 수 있다.",
              example: "Δ가 작으면 이전 상태를 거의 그대로 두고, Δ가 크면 새 사실을 더 많이 반영한다.",
              boundary: "위치마다 규칙이 달라져 하나의 합성곱을 쓸 수 없다. Mamba는 병렬 스캔으로 계산한다.",
            },
          ]}
        />
        <div id="paper-s4" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Gu, Goel, Ré · Efficiently Modeling Long Sequences with Structured State Spaces"
            citeKey={2}
            href="https://arxiv.org/abs/2111.00396"
          >
            2021년 논문에서 저자들은 구조화된 상태 공간 모델 S4를 제시하고 HiPPO 이론에 따라 초기화했다.
            행렬 A를 대각 성분과 저계수 보정 항으로 나눠 안정적으로 대각화하고, 계산을 코시 커널(Cauchy kernel) 형태로 바꿨다.
            저자들은 Long Range Arena의 모든 과제에서 당시 최고 성능을 냈고 길이가 16K인 Path-X 문제도 풀었다고 보고했다.
            추론할 때 A, B, C를 고정한 선형 시불변 조건에서 얻은 결과다.
          </CitationBlock>
        </div>
        <div id="paper-mamba" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Gu, Dao · Mamba: Linear-Time Sequence Modeling with Selective State Spaces"
            citeKey={3}
            href="https://arxiv.org/abs/2312.00752"
          >
            2023년 논문에서 저자들은 입력에 따라 상태 공간 모델의 매개변수를 정하는 선택 방식을 제시했다.
            합성곱 대신 하드웨어에 맞춘 병렬 스캔을 썼다.
            저자들의 실험에서 Mamba-3B는 같은 크기의 트랜스포머보다 성능이 높았고 크기가 2배인 트랜스포머와 같은 수준의 성능을 냈다.
            어텐션이나 다층 퍼셉트론(MLP) 없이도 언어·오디오·유전체 데이터에서 좋은 성능을 냈다고 보고했다.
          </CitationBlock>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Mamba 저자들은 후속 연구에서 선택적 상태 공간 모델과 선형 어텐션을 같은 형태의 행렬 곱으로 나타냈다.
            두 방식 모두 준분리 행렬(semiseparable matrix)을 쓴다.
            이 관계를 상태 공간 쌍대성(state space duality, SSD)이라고 한다.
            이렇게 표현한 상태 공간 모델도 크기가 고정된 상태를 갱신하며 길이 n인 시퀀스를 O(n)에 처리한다.
          </p>
        </div>
        <div id="paper-mamba2-ssd" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Dao, Gu · Transformers are SSMs: Generalized Models and Efficient Algorithms Through Structured State Space Duality"
            citeKey={4}
            href="https://arxiv.org/abs/2405.21060"
          >
            2024년 ICML 논문에서 저자들은 상태 공간 모델을 준분리 행렬 곱으로 표현하는 SSD를 제시했다.
            이 틀에서 선택적 상태 공간 모델과 선형 어텐션이 이론적으로 같은 계산을 표현한다는 점을 보였다.
            이를 바탕으로 구현한 Mamba-2는 저자들의 실험에서 Mamba보다 2~8배 빨랐다.
            이 배율은 소규모와 중간 규모의 언어 모델을 비교한 결과로, 다른 규모에서도 같다고 볼 수는 없다.
          </CitationBlock>
        </div>
      </section>

      <section id="tradeoff" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          문맥이 상태의 저장 용량을 넘어서면 서로 다른 정보가 겹친다
        </h2>
        <CapacityOverlapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            선형 어텐션은 토큰마다 변환한 키와 원래 값의 외적을 같은 행렬에 더한다. 여기서 특정 키에 해당하는 값만 꺼내려면 어떤 조건이 필요할까?
            그림처럼 키들이 서로 직교한다고 가정하면 다른 값이 섞이지 않는다. d차원에서 이렇게 구분할 수 있는 키와 값의 쌍은 대략 d개다.
            쌍이 더 많아지면 모든 키가 서로 직교할 수 없다. 두 값이 섞이면 한쪽이나 양쪽 모두 정확히 읽어 내기 어려워진다.
          </p>
          <p>
            d=128이면 상태 행렬에 숫자 16,384개를 저장하지만, 서로 간섭하지 않게 구분할 수 있는 쌍은 128개 정도다.
            서로 다른 사실이 이보다 훨씬 적으면 거의 손실 없이 문맥을 요약할 수 있다.
            긴 문서에서 특정 사실 하나를 정확히 찾아야 할 때는 값이 조금만 섞여도 문제가 된다.
          </p>
          <p>
            전체 어텐션은 키와 값을 토큰마다 따로 저장하므로 같은 행렬에 여러 쌍을 더할 때 생기는 간섭을 피한다.
            대신 문맥이 길어질수록 기록도 커진다. 두 방식 중 무엇을 쓸지는 저장 공간을 얼마나 줄여야 하는지, 기록을 얼마나 정확히 찾아야 하는지에 달려 있다.
          </p>
        </div>
        <ProgressiveDetail
          title="어떤 문맥을 압축할 때 손실이 적을까?"
          preview="서로 다른 사실의 수가 상태의 저장 용량보다 훨씬 적으면 값이 섞일 일이 드물다. 이때는 고정된 크기의 상태로도 전체 어텐션과 비슷한 답을 얻을 수 있다."
        >
          <p>
            자연어에는 반복되는 표현과 앞뒤로 짐작할 수 있는 내용이 많다.
            토큰이 많아도 독립적인 사실이 적어 상태에 여유가 있으면 요약한 내용만으로도 원문을 읽었을 때와 거의 같은 답을 얻는다.
          </p>
          <p>
            문맥만 봐서는 상태에 얼마나 여유가 있는지 가늠하기 어렵다.
            긴 글에서 특정 정보를 찾는 평가(needle-in-a-haystack)가 이 한계를 드러낸다.
            가령 무작위 UUID나 서로 무관한 사실을 글에 촘촘히 넣는다.
            중복이 적은 정보로 상태의 용량을 거의 채우면 압축 과정에서 값이 서로 섞이기 쉽다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="hybrid" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          일부 층에만 토큰별 기록을 남기고 나머지 층에서는 압축한다
        </h2>
        <ShortExplainer spec={HYBRID_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            한 모델에서 층마다 두 방식을 나눠 쓰는 방법을 혼합 구조(hybrid sequence architecture)라고 한다.
            대부분의 층은 선형 어텐션이나 상태 공간 모델로 과거의 정보를 압축한다. 일부 층은 전체 어텐션으로 키와 값을 토큰마다 따로 남겨 둔다.
          </p>
          <p>
            Jamba 논문에서 공개한 어텐션 층과 Mamba 층의 비율은 1:7이다. 1절의 마지막 그림처럼 여덟 층 중 한 층에만 토큰별 기록을 남긴다.
            같은 비율로 32층을 구성한다고 가정하면 여덟 층씩 네 묶음이 된다. 네 층은 기록을 남기고 나머지 28층은 상태를 갱신한다.
          </p>
          <p>
            토큰 65,536개로 이뤄진 입력 하나를 처리할 때 각 층에서 128차원 헤드 하나씩만 비교한다.
            키와 값은 FP16으로 저장한다. 압축하는 층에서는 3절의 선형 어텐션처럼 FP32 상태 행렬만 세고 정규화 벡터는 뺀다.
            32층 모두 전체 어텐션을 쓰면 KV에 32×32 MiB = 1 GiB가 든다.
          </p>
          <p>
            여덟 층 중 한 층에만 기록을 남기면 한 묶음에 KV 32 MiB와 상태 행렬 7×64 KiB = 448 KiB가 필요하다.
            네 묶음을 합치면 KV는 4×32 MiB = 128 MiB, 상태 행렬은 28×64 KiB = 1.75 MiB다.
            둘을 더한 129.75 MiB는 약 130 MiB로, 1 GiB의 약 8분의 1이다.
          </p>
          <p>
            기록을 남기는 층은 전체의 8분의 1이지만, 이 네 층에서는 모든 토큰의 키와 값을 다시 읽을 수 있다.
            전체의 7/8을 차지하는 나머지 28층에서는 정보를 압축해 시간과 메모리를 아낀다.
          </p>
          <p>
            토큰별 기록을 다시 읽을 수 있어도 검색 성능이 얼마나 유지되는지는 모델과 과제마다 다르다. 이 글에서는 검색 성능을 측정하지 않았다.
          </p>
          <p>
            저장량만으로 어텐션을 어느 깊이에 얼마나 자주 넣어야 할지 정할 수는 없다.
            실제 모델이 두 종류의 층을 어떻게 섞는지는{" "}
            <Link to="/cs/ai/qwen36-hybrid-architecture">Qwen3.6의 3:1 층 배치</Link>와{" "}
            <Link to="/cs/ai/kimi-k3-sequence-mixer">Kimi K3의 시퀀스 믹서</Link>에서 살펴볼 수 있다.
          </p>
        </div>
        <div id="paper-jamba" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Lieber et al. (AI21 Labs) · Jamba: A Hybrid Transformer-Mamba Language Model"
            citeKey={5}
            href="https://arxiv.org/abs/2403.19887"
          >
            저자들은 2024년 논문에서 트랜스포머의 어텐션 블록과 Mamba 블록을 함께 쓰는 Jamba를 공개했다.
            일부 층에는 전문가 혼합(mixture-of-experts)을 적용했다.
            저자들은 어텐션 한 층당 Mamba 일곱 층을 둔 구성에서 80GB GPU 한 장으로 256K 토큰의 문맥을 지원한다고 보고했다.
            위 계산에는 논문에서 공개한 1:7 비율만 적용했다. 전체 층수는 예시로 32층을 가정했다.
          </CitationBlock>
        </div>
      </section>
      <LlmArchitectureMapReturn
        title="선형 어텐션과 상태 공간 모델은 문맥이 길어져도 같은 크기의 상태를 갱신한다."
        detail="다음 글에서는 상태에서 읽은 값과 새 목표값의 차이를 어떻게 기록하는지 계산한다. 이어서 토큰을 묶음(청크) 단위로 병렬 처리하는 방법을 살펴본다."
        nextHref="/cs/ai/fast-weight-memory-and-chunkwise-recurrence"
        nextLabel="다음 글 · 빠른 가중치 메모리(Fast weight memory)"
      />
    </div>
  );
}
