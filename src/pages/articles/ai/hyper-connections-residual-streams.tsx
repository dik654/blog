import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import HyperConnectionsResidualStreamsViz from "./hyper-connections-residual-streams/viz/HyperConnectionsResidualStreamsViz";
import ReadMixWriteViz from "./hyper-connections-residual-streams/viz/ReadMixWriteViz";
import SinkhornStepsViz from "./hyper-connections-residual-streams/viz/SinkhornStepsViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BOUNDARY_HEAD_SHORT, PROBLEM_HEAD_SHORT, STREAMS_HEAD_SHORT } from "./hyper-connections-residual-streams/viz/sectionHeads.shorts";
import { LlmArchitectureLocator, LlmArchitectureMapReturn } from "./shared/LlmArchitectureLocator";

/**
 * Hyper-connection은 residual stream 하나를 n개로 늘려 신호를 나눠 옮긴다
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 */
export default function HyperConnectionsResidualStreamsArticle() {
  return (
    <div id="overview" className="space-y-16">
      <LlmArchitectureLocator
        current="residual"
        question="층 사이 신호 통로를 여러 갈래로 늘릴 때 깊이가 커져도 크기를 어떻게 안정적으로 유지할까?"
        fixture="두 경로를 섞는 행렬을 1·8·16·32회 곱한다. 이중 확률 행렬로 제한했을 때와 제한하지 않았을 때의 노름을 비교한다."
        parentHref="/cs/ai/resnet#skip-connection"
        parentLabel="입력을 그대로 보존하는 잔차 연결"
      />
      <section id="problem" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          잔차 경로가 하나라면 모든 층이 같은 통로로 신호를 주고받는다
        </h2>
        <ShortExplainer spec={PROBLEM_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            표준 residual connection에서 층의 update는 stream 하나에 더해진다. 층 사이를 지나는 신호의 통로가 하나뿐인 셈이다. Hyper-connection(HC)은
            이 통로를 n개의 병렬 residual stream으로 늘려, 각 층이 n개 stream 중 필요한 부분만 읽고 결과를 다시 나눠 쓰게 한다.
          </p>
          <p>
            <Link to="/cs/ai/transformer-architecture#transformer-block">Pre-LN</Link>은 층 안에서
            normalization을 어디에 두느냐로 이 신호 전달을 다듬은 결과다. Xiong 등은 Post-LN
            에서 마지막 층 근처 gradient 크기가 O(d√ln d)로 깊이와 무관하게 크게 남는 반면, Pre-LN
            은 O(d√(ln d/L))로 깊을수록 오히려 작아진다는 것을 증명했다.
          </p>
          <p>
            이 차이는 학습이 실제로 되는지를 가른다. IWSLT14 번역 실험에서 warm-up 없이 학습한 Post-LN Transformer는 BLEU 8.45에 그쳤고
            warm-up을 쓴 모델은 34 근처까지 올라갔다. 층을 지나는 신호가 하나뿐인 residual stream에 어떻게 실리느냐가 학습
            성패를 가른다는 뜻이다. Pre-LN은 stream을 하나로 둔 채 normalization 위치만 옮겼고, hyper-connection은 stream의 개수 자체를
            늘린다는 점에서 다른 축을 건드린다.
          </p>
          <p>
            먼저 stream을 늘린 hyper-connection의 구조를 보고, 층마다 stream을 읽고 섞고 쓰는 식을 거쳐, 섞는 행렬에 제약을 거는 mHC로 넘어간다.
            바로 앞 글에서는 attention 내부에서 signal과 noise를 가르는 differential attention을 다뤘다.
          </p>
        </div>
        <div id="paper-hyper-connections" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Zhu, Wang, Zhu, Wei 외 · Hyper-Connections"
            citeKey={1}
            href="https://arxiv.org/abs/2409.19606"
          >
            2024년에 나온 ICLR 2025 논문은 residual stream을 n개로 늘리고 층마다 읽기(Am)·쓰기(B)·
            섞기(Ar) 행렬로 재구성하는 hyper-connection을 제시한다. OLMoE-1B-7B에 확장률
            n=4를 적용한 모델은 baseline보다 1.8배 빠르게 수렴했는데, 저자가 같은 데이터·
            예산으로 학습한 대조군과 비교한 결과다.
          </CitationBlock>
        </div>
        <div id="paper-pre-ln" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Xiong, Yang, He, Zheng, Zheng, Xing, Zhang, Lan, Wang, Liu · On Layer Normalization in the Transformer Architecture"
            citeKey={2}
            href="https://arxiv.org/abs/2002.04745"
          >
            2020년 ICML 논문은 mean-field 이론으로 Post-LN의 gradient가 초기화 시점부터 깊이와
            무관하게 크게 유지된다는 것을 증명하고, Pre-LN이 이 문제를 없애 warm-up 단계를 제거할
            수 있음을 보였다. 수치는 IWSLT14·WMT14 번역 실험의 저자 자기보고다.
          </CitationBlock>
        </div>
        <ContentBoundary article="hyper-connections-residual-streams" />
      </section>

      <section id="streams" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          하이퍼 연결은 은닉 벡터를 n개로 복제해 나란히 전달한다
        </h2>
        <ShortExplainer spec={STREAMS_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Multiple residual streams는 layer 입력 h를 n번 복제해 만든 hyper hidden matrix H ∈ R^(n×d)다. n을
            expansion rate(확장률)라 부르며, n=1이고 읽기·섞기·쓰기 가중치가 모두 1이면 표준 residual connection과 같아진다. n이 커질수록 stream 사이에 정보를 나눠 옮길 여지가
            늘어난다.
          </p>
          <p>
            늘어난 stream은 공짜가 아니다. Batch 1에서 sequence 2,048위치마다 hidden 값 4,096개를
            BF16 2바이트로 두면 stream 하나는 2,048위치 × 위치마다 4,096개 × 값마다 2바이트 = 16MiB다. n=4이면 층마다 이 hyper hidden
            matrix가 64MiB가 되어, 표준 residual의 네 배를 메모리에 들고 있어야 한다.
          </p>
          <p>
            mixing 행렬 자체의 연산량은 작다. Am, Ar, B는 각각 n×1, n×n, 1×n 크기라 n=4에서도 원소가 몇십 개 수준이고, 저자들은 이 추가 연산이 층
            전체의 FLOPs에 비하면 무시할 만하다고 보고한다. 비용은 메모리 쪽에 있고 연산 쪽에는 거의 없다.
          </p>
        </div>
        <TermBreakdown
          title="확장률 n이 결정하는 것"
          description="n은 하나의 숫자지만 메모리·표현력·안정성 세 가지를 동시에 바꾼다."
          items={[
            {
              term: "n=1",
              description: "가중치 세 개를 모두 1로 두면 표준 residual connection과 같다.",
              example: "H 는 R^(1×d), Am=Ar=B=1",
              boundary: "Stream 사이에 나눠 옮길 정보 자체가 없다.",
            },
            {
              term: "n=4 (저자 기본값)",
              description: "저자들이 실험에서 가장 좋은 결과를 얻은 확장률이다.",
              example: "OLMo-1B 500B token 학습에서 baseline 대비 validation loss 0.034 감소",
              boundary: "n=8로 더 늘려도 개선 폭은 작아, 이 지점부터는 이득이 줄어든다.",
            },
          ]}
        />
      </section>

      <section id="mixing" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          각 층은 n개의 경로에서 신호를 어떻게 읽고 섞고 다시 쓸까?
        </h2>
        <ReadMixWriteViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            층 T(attention이나 FFN)는 여전히 벡터 하나를 입력으로 받는다. read 단계에서 Am이 n개 stream을 가중합해 그 입력을 만들고, T를 통과한 출력은
            write 단계에서 B가 다시 n개 stream에 나눠 쓴다. 그 사이 residual mixing이 기존 stream끼리 Ar로 섞는다.
          </p>
          <p>
            Residual mixing은 이 세 단계 중 유일하게 층 T를 거치지 않는 부분이다. read가 모든 stream을 합쳐 write가 다시 모든 stream에 쓰므로 T를 거치는 경로로도 정보가 오가지만, T를 건너뛰고 stream끼리 직접 정보를 교환하는 길은 Ar 행렬 하나뿐이다. 다음
            절에서 보듯 이 행렬에 제약이 없으면 층을 쌓을수록 문제가 생긴다.
          </p>
        </div>
        <ExplainedFormula
          question="한 층에서 n개 stream을 어떻게 읽고 섞고 다시 쓰나?"
          idea="n개 stream을 가중합해 층 하나가 받을 입력을 만들고, 층 출력은 다시 n개 stream에 나눠 쓴다. 그와 별도로 기존 stream끼리도 섞는다."
          formula={String.raw`h_0^\top=A_m^\top H,\qquad \hat H = B^\top\big(T(h_0)\big)^\top + A_r^\top H`}
          annotatedFormula={String.raw`\hat H = \underbrace{B^\top\big(T(\underbrace{A_m^\top H}_{\text{read: n개 stream을 가중합}})\big)^\top}_{\text{write: 층 출력을 n개 stream에 배분}} + \underbrace{A_r^\top H}_{\text{mix: 기존 stream끼리 섞기}}`} mobileFormula={String.raw`\begin{gathered}\hat H\\[8pt]= \underbrace{B^\top\big(T(\underbrace{A_m^\top H}_{\substack{\text{read: n개 stream을}\\[2pt]\text{가중합}}})\big)^\top}_{\substack{\text{write: 층 출력을}\\[2pt]\text{n개 stream에 배분}}}\\[8pt]+ \underbrace{A_r^\top H}_{\substack{\text{mix: 기존}\\[2pt]\text{stream끼리 섞기}}}\end{gathered}`}
          operations={[
            { expression: String.raw`A_m^\top H`, annotation: ["n×1 가중치로 n개 stream을 하나로 합쳐", "층 T가 받을 입력 h0를 만든다(read)"] },
            { expression: String.raw`B^\top(T(h_0))^\top`, annotation: ["층 출력을 1×n 가중치로 나눠", "다시 n개 stream에 되쓴다(write)"] },
            { expression: String.raw`A_r^\top H`, annotation: ["층 T를 거치지 않고 기존 stream끼리", "n×n 행렬로 직접 섞는다(mix)"] },
          ]}
          terms={[
            { symbol: "H", name: "hyper hidden matrix", description: "R^(n×d)로, n개 residual stream을 쌓은 행렬이다." },
            { symbol: String.raw`A_m`, name: "read 가중치", description: "R^(n×1)로 n개 stream을 층 입력 하나로 합친다." },
            { symbol: String.raw`A_r`, name: "residual mixing 행렬", description: "R^(n×n)으로 기존 stream끼리 직접 섞는다." },
            { symbol: "B", name: "write 가중치", description: "R^(1×n)으로 층 출력을 n개 stream에 나눠 쓴다." },
            { symbol: "T", name: "sublayer", description: "attention이나 FFN처럼 원래 있던 layer 계산이다." },
          ]}
          assumptions={["Static HC에서 Am, Ar, B는 학습되지만 입력에 의존하지 않는 고정 행렬이다.", "Dynamic HC(DHC)는 이 값들을 현재 H의 함수로 다시 계산해 층마다 다르게 만든다."]}
          interpretation="n=1에서 Am, Ar, B를 모두 스칼라 1로 두면 표준 residual connection과 같아진다. n>1에서는 이 세 행렬이 늘어난 자유도를 어떻게 쓰는지가 성능을 가른다."
        />
        <AlgorithmBlock
          title="한 layer의 stream 읽기 · 섞기 · 쓰기"
          input={["H ∈ R^(n×d) (이전 layer의 n개 stream)", "sublayer T", "학습된 Am ∈ R^(n×1), Ar ∈ R^(n×n), B ∈ R^(1×n)"]}
          steps={[
            { code: "h0 ← Amᵀ H", note: "n개 stream을 가중합해 T가 받을 입력 하나를 만든다(read)." },
            { code: "y ← T(h0)", note: "attention이나 FFN을 원래 방식 그대로 한 번 통과시킨다." },
            { code: "Ĥ ← Bᵀ yᵀ + Arᵀ H", note: "층 출력을 n개 stream에 나눠 쓰고(write), 동시에 기존 stream끼리 섞는다(mix)." },
          ]}
          repeatUntil="네트워크의 L개 layer 모두가 자신의 Am, Ar, B(static이면 고정, dynamic이면 H의 함수)로 이 절차를 반복할 때까지."
          output="Ĥ ∈ R^(n×d), 다음 layer의 입력"
        />
      </section>

      <section id="stability" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          여러 층에서 신호를 섞을 때 크기가 지나치게 커지는 일을 어떻게 막을까?
        </h2>
        <HyperConnectionsResidualStreamsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Ar을 제약 없이 학습하면 L개 층을 지나는 신호는 Ar을 L번 곱한 행렬을 통과한다. 행렬에 따라 신호가 특정 방향으로 커지거나 작아질 수 있다.
            mHC는 Ar에 doubly-stochastic 제약을 걸어 혼합 경로에서 신호가 커지는 일을 막는다.
          </p>
          <p>
            Doubly-stochastic 행렬은 원소가 모두 0 이상이고 모든 행과 열의 합이 1인 행렬이다. 이런 행렬은 spectral norm이 1을 넘지 않고 행렬곱에 대해
            닫혀 있어서, L개를 곱해도 같은 성질이 유지된다. mHC는 Sinkhorn-Knopp 알고리즘으로 이 제약 위에 투영한다. 학습된 행렬을 지수화한 뒤 행과 열을 번갈아
            정규화하는 방식이다.
          </p>
        </div>
        <SinkhornStepsViz />
        <ExplainedFormula
          question="학습된 mixing 행렬을 어떻게 doubly-stochastic 행렬로 만드나?"
          idea="모든 원소를 지수화해 양수로 만든 뒤, 행 합과 열 합으로 번갈아 나누는 과정을 여러 번 반복해 행·열 합이 모두 1인 행렬로 수렴시킨다."
          formula={String.raw`H_{res}=\mathrm{Sinkhorn}\big(\exp(\tilde H_{res})\big),\qquad H_{res}\mathbf 1_n=\mathbf 1_n,\ \ \mathbf 1_n^\top H_{res}=\mathbf 1_n^\top`}
          annotatedFormula={String.raw`H_{res}=\mathrm{Sinkhorn}\big(\underbrace{\exp(\tilde H_{res})}_{\text{모든 원소를 양수로}}\big),\qquad \underbrace{H_{res}\mathbf 1_n=\mathbf 1_n,\ \ \mathbf 1_n^\top H_{res}=\mathbf 1_n^\top}_{\text{행·열 합이 모두 1(doubly-stochastic)}}`} mobileFormula={String.raw`\begin{gathered}H_{res}\\[8pt]=\mathrm{Sinkhorn}\big(\underbrace{\exp(\tilde H_{res})}_{\text{모든 원소를 양수로}}\big),\\[10pt]\underbrace{\begin{gathered}H_{res}\mathbf 1_n=\mathbf 1_n,\\[5pt]\mathbf 1_n^\top H_{res}=\mathbf 1_n^\top\end{gathered}}_{\substack{\text{행·열 합이 모두}\\[2pt]\text{1(doubly-stochastic)}}}\end{gathered}`}
          operations={[
            { expression: String.raw`\exp(\tilde H_{res})`, annotation: ["학습된 원 행렬의 모든 원소를 지수화해", "Sinkhorn 반복이 시작할 양수 행렬을 만든다"] },
            { expression: String.raw`\mathrm{Sinkhorn}(\cdot)`, annotation: ["행 합으로 나누고 열 합으로 나누는 과정을 20회 반복해", "행·열 합이 모두 1인 행렬로 수렴시킨다"] },
            { expression: String.raw`\begin{gathered}H_{res}\mathbf 1_n=\mathbf 1_n,\\[4pt]\mathbf 1_n^\top H_{res}=\mathbf 1_n^\top\end{gathered}`, annotation: ["행 합과 열 합이 함께 1이 되어", "spectral norm이 1을 넘지 않게 제한한다"] },
          ]}
          terms={[
            { symbol: String.raw`\tilde H_{res}`, name: "투영 전 행렬", description: "학습된 R^(n×n) 원 행렬로, 아직 doubly-stochastic이 아니다." },
            { symbol: String.raw`H_{res}`, name: "투영된 mixing 행렬", description: "Sinkhorn-Knopp을 거쳐 얻은 doubly-stochastic 행렬이다." },
            { symbol: String.raw`\mathbf 1_n`, name: "n차원 전부 1 벡터", description: "행·열 합 제약을 표현하는 데 쓴다." },
          ]}
          assumptions={["Sinkhorn 반복은 t_max=20에서 실용적으로 수렴한다고 저자들이 보고한다.", "n=1이면 이 제약이 스칼라 1로 퇴화해 원래 identity mapping과 같아진다."]}
          interpretation="원소가 0 이상이고 각 행과 열의 합이 1인 행렬은 여러 번 곱해도 이 성질을 유지한다. 이 혼합 경로에서 신호의 크기는 커지지 않지만, 통로 사이의 차이는 줄어들 수 있다."
        />
        <div id="paper-mhc" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Xie, Wei, Cao 외(DeepSeek-AI) · mHC: Manifold-Constrained Hyper-Connections"
            citeKey={3}
            href="https://arxiv.org/abs/2512.24880"
          >
            2026년 논문은 제약 없는 hyper-connection이 27B 모델 학습에서 12k step 근처에 loss가
            급등하고, 층을 지나는 합성 mixing 행렬의 이득(Amax Gain Magnitude)이 최대 3000
            배까지 벌어진다는 것을 관측했다. Sinkhorn-Knopp으로 doubly-stochastic 제약을 걸어
            이 문제를 없애면서, n=4 구현에서 추가 학습 비용은 6.7%로 보고한다.
          </CitationBlock>
        </div>
        <ProgressiveDetail
          title="mHC는 벤치마크에서 얼마나 개선됐을까?"
          preview="27B 모델의 zero-shot 평균 점수가 baseline 43.8에서 HC 48.9, mHC 51.0으로 올랐다. mHC가 HC보다도 더 나은 것은 안정성 덕에 더 큰 학습률·더 오래 학습이 가능해졌기 때문이다."
        >
          <p>
            저자들은 3B, 9B, 27B로 모델 크기를 늘려 가며 mHC의 이득이 규모가 커져도 유지되는지 확인했다. 이 비교는 DeepSeek-V3 계열 설정을 전제로 하며, 다른
            아키텍처·다른 tokenizer 조합에서 같은 폭의 개선이 나온다는 근거는 아니다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          이중 확률 행렬로 신호 전달을 안정시켜도 최적화가 잘된다고 보장할 수 없다
        </h2>
        <ShortExplainer spec={BOUNDARY_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Deep network signal propagation은 forward의 activation 크기와 backward의
            gradient 크기가 층을 지나며 어떻게 변하는지를 함께 가리키는 말이다.
          </p>
          <p className="leading-8">
            He 등은
            <Link to="/cs/ai/resnet#skip-connection">shortcut을 순수 identity로 유지</Link>할 때만
            1001-layer 규모에서도 신호가 깨끗이 전달된다는 것을 보였고, hyper-connection의
            activation explosion 문제는 이 원칙이 여러 stream으로 확장되며 다시 나타난 것이다.
          </p>
        </div>
        <div id="paper-resnet-identity" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="He, Zhang, Ren, Sun · Identity Mappings in Deep Residual Networks"
            citeKey={4}
            href="https://arxiv.org/abs/1603.05027"
          >
            2016년 논문은 shortcut과 post-add mapping이 항등이어야 임의로 깊은 network에서도
            신호가 그대로 전파된다는 것을 대수적으로 보이고, shortcut에 상수 scaling이나 gating
            을 섞으면 층이 깊어질수록(예: 1001-layer) 학습이 나빠진다는 것을 확인했다.
          </CitationBlock>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            mHC의 혼합 제약은 행렬의 스펙트럼 노름이 1을 넘지 않게 한다. 입력 신호의 크기는 줄어들 수 있다. 여러 층에 걸친 doubly-stochastic 행렬의 곱은 정보를 점점 고르게 섞는 방향으로도
            움직일 수 있어서, stream 사이 표현이 지나치게 비슷해지지 않는지는 별도로 확인해야 한다.
          </p>
          <p>
            비용도 분명하다. n배의 활성값 메모리는 그대로 남고, Sinkhorn 반복 20회가 층마다 추가되어 저자 보고 기준 6.7%의 학습 비용이 더 든다. Static HC
            가 아니라 dynamic HC(DHC)를 쓰면 이 위에 입력 의존 행렬을 계산하는 비용이 더 붙는다.
          </p>
          <p>
            <Link to="/cs/ai/motif-3-architecture#mhc">Motif 3의 modified mHC</Link>는 이 mechanism
            위에 post multiplier를 학습 중 2에서 1로 낮추는 annealing을 더한 것이고, 원 mHC
            가 제안한 것은 doubly-stochastic 제약까지다.
          </p>
          <p>
            Attention 내부의 signal·noise 분리를
            다룬 <Link to="/cs/ai/differential-attention">differential attention</Link>과 이 residual
            stream 확장은 서로 다른 층위의 문제이며, GDLA·modified mHC는 그 둘을 각각 가져와
            한 model 안에서 조합한 결과다.
          </p>
        </div>
      </section>
      <LlmArchitectureMapReturn
        title="Hyper-connection은 층 계산을 여러 번 복제하지 않고, 여러 residual stream을 읽고 섞고 다시 쓰는 행렬을 추가한다."
        detail="다음 글은 층 사이 전달이 아니라 FFN 내부를 여러 expert로 나누고 token마다 일부 경로만 활성화한다."
        nextHref="/cs/ai/mixture-of-experts"
        nextLabel="다음: Mixture of Experts"
      />
    </div>
  );
}
