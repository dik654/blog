import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import SparseWindowedAttentionPatternsViz from "./sparse-windowed-attention-patterns/viz/SparseWindowedAttentionPatternsViz";
import ReceptiveFieldStackViz from "./sparse-windowed-attention-patterns/viz/ReceptiveFieldStackViz";
import RollingBufferViz from "./sparse-windowed-attention-patterns/viz/RollingBufferViz";
import HybridKvTotalViz from "./sparse-windowed-attention-patterns/viz/HybridKvTotalViz";
import NsaBranchesViz from "./sparse-windowed-attention-patterns/viz/NsaBranchesViz";
import { SPARSE_GLOBAL_HEAD_SHORT } from "./sparse-windowed-attention-patterns/viz/sectionHeads.shorts";
import { LlmArchitectureLocator, LlmArchitectureMapReturn } from "./shared/LlmArchitectureLocator";

/**
 * Sliding-window·sparse·hybrid attention은 mask가 어느 (query, key) 쌍을
 * 아예 계산하지 않을지 미리 정해 O(n²)을 O(n·w)로 낮추는 설계이다.
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md를 따른다.
 * 절 머리 그림: problem·window·hybrid·boundary는 절 안 기존 Viz를 h2 바로 아래에 두고, sparse-global만 viz/sectionHeads.shorts.ts의 그림을 둔다.
 */
export default function SparseWindowedAttentionPatternsArticle() {
  return (
    <div id="overview" className="space-y-16">
      <LlmArchitectureLocator
        current="sparse"
        question="n×n 어텐션에서 어떤 질의와 키의 쌍을 계산하지 않아도 될까?"
        fixture="10×10 인과 마스크에서 전체 55칸, 창 안의 27칸, 창에 전역 연결을 더한 34칸을 같은 좌표로 비교한다."
        parentHref="/cs/ai/attention-theory#self-attention"
        parentLabel="과거의 모든 키를 보는 셀프 어텐션 마스크"
      />
      <section id="problem" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          어텐션에서 볼 위치를 미리 정해 계산 비용을 줄인다
        </h2>
        <SparseWindowedAttentionPatternsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            위 그림에서 첫 토큰은 자기 자리 한 칸만 읽는다. 두 번째는 앞 토큰과 자기 자리 두 칸을 읽고, 열 번째는 열 칸을 읽는다.
            모두 더하면 55칸이다. 미래를 가리는 인과 마스크를 썼기 때문에 100칸 가운데 나머지 45칸은 처음부터 읽지 않는다.
          </p>
          <p>
            길이가 n일 때 각 질의가 자기 자리까지 모든 키를 읽으면 한 층에서 계산할 쌍은 1부터 n까지의 합인 n(n+1)/2개다.
            이처럼 전체 어텐션(full attention)의 계산량은 키의 차원이 같을 때 n의 제곱에 비례한다. 반면 이전 키와 값을 보관하는 KV 캐시의 크기는 n에 비례한다.
          </p>
          <p>
            각 위치에서 최근 세 칸만 읽으면 어떻게 될까? 처음 두 줄은 한 칸과 두 칸, 나머지 여덟 줄은 세 칸씩 읽어 모두 27칸이다.
            그런데 마지막 토큰은 첫 토큰을 직접 읽을 수 없다. 멀리 떨어진 정보를 어디에서 다시 연결할지가 다음 문제다.
          </p>
          <p>
            <Link to="/cs/ai/attention-kernel-anatomy-and-backends#anatomy">Attention kernel 글</Link>
            은 이 mask 안에 남은 tile을 GPU가 어떻게 빨리 계산하는지를 다뤘고,{" "}
            <Link to="/cs/ai/yarn-rope-extension#rope-foundation">YaRN 글</Link>은 각 위치가 어떤
            숫자로 표현되는지를 다뤘다. 그 앞 단계, 곧 n×n mask 가운데 어느 칸을 아예 비워 둘지가 여기서 풀 문제이다.
          </p>
          <p>
            최근 w개 토큰을 읽는 방식을 슬라이딩 윈도 어텐션(sliding-window attention)이라고 한다. 창 밖의 정보에 바로 닿으려면
            여러 위치에서 함께 읽는 전역 토큰을 둘 수 있다. Longformer와 BigBird는 이런 연결을 쓰는 희소 어텐션(sparse attention)의 예다.
          </p>
          <p>
            이어서 token이 아니라 layer 단위로 local과 global을 나누는 hybrid attention(Gemma)을 보고, 끝으로 이 고정 패턴들을 학습된
            sparsity를 쓰는 Native Sparse Attention과 견준다.
          </p>
        </div>
        <ContentBoundary article="sparse-windowed-attention-patterns" />
      </section>

      <section id="window" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          창이 좁아도 층을 쌓으면 멀리 본다
        </h2>
        <ReceptiveFieldStackViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            슬라이딩 윈도 어텐션(sliding-window attention)에서는 각 질의가 최근 키를 최대 w개까지 읽는다.
            앞 그림에서 창의 폭은 자기 자리까지 합쳐 3이다. 마지막 위치에서 키를 세 개 읽어도 과거로는 두 칸만 갈 수 있다.
            이처럼 <strong>읽는 키 수</strong>와 <strong>과거로 닿는 거리</strong>를 구분해야 한다.
          </p>
          <p>
            토큰 하나를 더 만들 때 한 층의 어텐션 계산량과 보관할 키·값의 양은 창의 폭 w에 비례한다.
            토큰 n개를 처리하면 이 계산을 n번 한다. 층을 쌓으면 한 층에서 읽은 위치를 거쳐 더 먼 곳에도 닿는다.
          </p>
          <p>
            Mistral 7B 논문의 예에서는 창의 폭이 4,096이고 층이 32개다.
            논문에서 수신 범위(receptive field)를 계산할 때는 한 층에서 과거로 최대 W=4,096칸까지 닿는다고 가정한다.
            k개 층을 거치면 최대 거리는 W×k칸이고, 32층이면 131,072칸이다.
            정보가 전달될 경로가 있어도 먼 곳의 사실을 실제로 찾아낸다는 보장은 없다.
          </p>
          <p>
            길이 32,768인 문맥의 마지막 위치는 32,767번이다. 한 층씩 거슬러 갈 때마다 4,096칸을 이동하면 8층에서 0번까지 닿는다.
            이번에는 아래 순환 버퍼처럼 <strong>현재 위치까지 합쳐</strong> w=4,096개의 키를 읽는다고 하자.
            한 층에서 과거로 갈 수 있는 거리는 최대 W=4,095칸이다.
            8층을 거쳐 닿는 가장 먼 위치는 32,767 − 8×4,095 = 7번이다. 자기 자리까지 32,761개를 볼 수 있다.
            0번까지 닿으려면 한 층이 더 필요하다. 다음 절에서는 이렇게 먼 위치를 한 번에 연결하는 방법을 살펴본다.
          </p>
        </div>
        <ExplainedFormula
          question="창의 폭 w는 어텐션 연산량에, 층 수 k는 수신 범위에 어떤 영향을 줄까?"
          idea="계산량을 비교할 때는 질의 n개가 각각 키 n개 또는 w개를 읽는다고 둔다. 수신 범위를 구할 때는 한 층에서 과거로 닿는 최대 거리 W에 층 수 k를 곱한다."
          formula={String.raw`\mathrm{FLOP}_{\text{dense}} = 4n^2d,\qquad \mathrm{FLOP}_{\text{window}} = 4nwd,\qquad R_k = Wk`}
          annotatedFormula={String.raw`\begin{aligned}\mathrm{FLOP}_{\text{dense}}&=\underbrace{4n^2d}_{\text{한 행에 키 }n\text{개}}\\[6pt]\mathrm{FLOP}_{\text{window}}&=\underbrace{4nwd}_{\text{한 행에 키 }w\text{개}}\\[6pt]R_k&=\underbrace{Wk}_{k\text{개 층을 거친 최대 거리}}\end{aligned}`} mobileFormula={String.raw`\begin{aligned}\mathrm{FLOP}_{\text{dense}}&=\underbrace{4n^2d}_{\text{키 }n\text{개씩}}\\[6pt]\mathrm{FLOP}_{\text{window}}&=\underbrace{4nwd}_{\text{키 }w\text{개씩}}\\[6pt]R_k&=\underbrace{Wk}_{k\text{층의 최대 거리}}\end{aligned}`}
          operations={[
            { expression: String.raw`4n^2d`, annotation: ["질의 n개가 키 n개씩 읽는다고 두고 두 행렬 곱의 연산량을 합한다."], calculation: "한 행에 키 32,768개" },
            { expression: String.raw`4nwd`, annotation: ["한 행에 키 4,096개씩만 읽으면 계산량이 얼마나 줄어들까?"], calculation: "4,096 ÷ 32,768 = 1/8" },
            { expression: String.raw`Wk`, annotation: ["현재를 포함해 4,096개를 읽으면 한 층에서 과거로 4,095칸 이동한다."], calculation: "4,095 × 8 = 32,760칸" },
          ]}
          terms={[
            { symbol: "n", name: "문맥 길이", description: "지금까지 처리한 전체 토큰 수다." },
            { symbol: "w, W", name: "창의 폭과 도달 거리", description: "w는 질의 하나가 읽는 키 수다. W는 한 층에서 과거로 닿는 최대 거리다. 현재 자리도 창에 포함하면 W는 w보다 한 칸 작다." },
            { symbol: "d", name: "헤드 차원", description: "어텐션 헤드 하나에서 질의와 키 하나를 각각 이루는 수의 개수다. 여기서는 값 벡터의 차원도 d로 둔다." },
            { symbol: "R_k", name: "k개 층을 거친 수신 범위", description: "정보가 k개 층을 거쳐 전달될 수 있는 이론상 최대 거리다." },
          ]}
          assumptions={["계산량은 앞부분에 빈칸이 없는 직사각형을 기준으로 비교한다. 인과 마스크에서 실제로 열린 칸 수와 구분한다. 간격을 띄운 창이나 층마다 다른 폭은 별도로 다룬다.", "연산량(FLOP)은 두 행렬 곱 QKᵀ와 PV만 센다. 내적에서 곱셈과 덧셈을 각각 한 번씩 세면 두 행렬 곱을 합쳐 칸마다 약 4d회다."]}
          interpretation="n=32,768, w=4,096인 직사각형 계산에서는 연산량이 전체 어텐션의 8분의 1이다. Mistral 7B 논문이 보고한 32K의 KV 캐시 절감과 같은 비율이다. 현재까지 4,096개씩 읽으면 8층에서 최대 32,760칸을 거슬러 간다. 32,767번에서 출발하면 7번이다. 논문처럼 과거로 닿는 거리 자체를 W=4,096으로 두면 이론상 최대 거리는 8층에서 32,768칸, 32층에서 131,072칸이다."
        />
        <h3 id="rolling-buffer" className="scroll-mt-20 text-xl font-bold">최근 네 자리를 다시 쓰는 순환 버퍼</h3>
        <RollingBufferViz />
        <AlgorithmBlock
          title="순환 버퍼에서 KV 캐시를 갱신하는 순서 (Mistral SWA)"
          input={["새 토큰의 위치 i와 그 위치의 키 K_i, 값 V_i", "크기가 W로 고정된 순환 버퍼 K_buf, V_buf. 이 코드에서 W는 버퍼의 칸 수다. 앞 식에서는 이 값을 소문자 w로 썼다."]}
          steps={[
            { code: "idx ← i mod W", note: "위치 i를 버퍼 크기로 나눈 나머지가 새 키와 값을 쓸 칸 번호다." },
            { code: "K_buf[idx] ← K_i;  V_buf[idx] ← V_i", note: "i ≥ W이면 그 칸의 오래된 키와 값을 덮어쓴다. 다른 칸은 옮기지 않는다." },
            { code: "valid ← min(i + 1, W)", note: "버퍼가 다 차기 전에는 실제로 채운 칸만 센다." },
            { code: "for j in (i − valid + 1) … i:  S_j ← Q_i · K_buf[j mod W] / √d", note: "현재 위치 i까지 최근 valid개 토큰의 키를 시간순으로 읽고 질의와 짝지어 점수를 구한다." },
            { code: "O_i ← softmax(S) · V_buf[해당 slot]", note: "키를 읽은 순서대로 값을 읽어 가중합을 구한다. 다음 토큰도 같은 K_buf와 V_buf에 쓴다." },
          ]}
          output="출력 O_i와 갱신한 K_buf, V_buf가 남는다. i가 커져도 각 버퍼는 W칸만 쓴다."
        />
        <div id="paper-mistral" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Jiang, Sablayrolles, Mensch, Bamford, Chaplot, de las Casas, Bressand, Lengyel, Lample, Saulnier, Lavaud, Lachaux, Stock, Le Scao, Lavril, Wang, Lacroix, El Sayed · Mistral 7B"
            citeKey={1}
            href="https://arxiv.org/abs/2310.06825"
          >
            2023년 논문은 causal sliding-window attention(W=4096, 32 layer)과 timestep i를
            i mod W 위치에 덮어쓰는 rolling buffer cache를 제시하고, 32K sequence에서 KV
            cache 메모리 8배 절감과 16K 길이·수정된 FlashAttention/xFormers 기준 2배 속도
            향상을 보고했다. 이론적 수신 범위 W×k=131K도 논문이 직접 계산한 값이다.
          </CitationBlock>
        </div>
      </section>

      <section id="sparse-global" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          전역 토큰 몇 개로 창 밖의 먼 위치까지 연결한다
        </h2>
        <ShortExplainer spec={SPARSE_GLOBAL_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            10×10 인과 마스크에서 0번을 전역 토큰으로 지정하면 모든 위치가 0번을 볼 수 있다. 0번도 자기 자리만 본다는 규칙은 그대로다.
            0번 열은 모두 열리지만 0번 행은 첫 칸만 열린다. 처음 세 행은 이미 0번을 읽는다. 그러므로 3번부터 9번까지 일곱 행에만 한 칸씩 더한다. 창으로 읽던 27칸에 7칸이 늘어 모두 34칸이다.
          </p>
          <p>
            양방향 어텐션에서는 전역 토큰 g개가 모든 위치를 읽고, 다른 위치도 가까운 창과 전역 토큰을 함께 읽을 수 있다.
            서로 직접 연결된 두 위치는 한 층에서 상대의 이전 값을 읽는다. 한 위치에서 전역 토큰을 거쳐 다른 위치로
            새 정보를 전달하려면 전역 토큰이 모으는 층과 그 결과를 읽는 층이 필요하다.
          </p>
          <p>
            Longformer는 이 global token을 task에 맞춰 고른다. 분류에는 [CLS] 하나,
            질문 답변에는 질문의 모든 token을 쓴다. HotpotQA 같은 multi-hop 질문에는 질문
            token에 문단 제목과 문장 시작 token까지 더한다.
          </p>
          <p>
            언어모델링 실험은 애초에 window 폭을 layer마다 다르게(아래층 32부터 위층 8192나 23040까지) 키워 global token 없이도 깊은 layer에서
            넓은 범위를 보게 한다.
          </p>
          <p>
            BigBird는 여기에 무작위로 고른 key r개를 더해 window·global·random 세 mask를
            한 attention에 합친다. 이 조합이 중요한 이유는 성능이 아니라 표현력이다.
          </p>
          <p>
            BigBird는 global token을 포함한 sparse attention이(은닉 차원이 조건을 만족하면)
            full attention과 같은 함수 근사력(universal approximator)과 Turing completeness
            를 갖는다는 정리를 증명했다.
          </p>
          <p>
            반대로 global token이 하나도 없는 순수 window+random 조합은, 한 중심 node가 모든
            다른 node와 연결되고 나머지는 중심과 자기 자신만 보는 star graph 도달 문제조차
            O(1) layer로 풀지 못한다는 것도 같은 논문의 결과이다.
          </p>
        </div>
        <ExplainedFormula
          question="전역 토큰 g개를 더해도 연산량이 O(n)일까? 비용은 얼마나 늘어날까?"
          idea="일반 위치의 질의는 창 안에서 키 w개를 읽고 창 밖에서 전역 키 g개를 더 읽는다. BigBird에서는 문맥 길이 n과 무관하게 전역 토큰을 O(1)개만 쓴다. 흔히 CLS 하나를 쓴다. 창의 폭도 고정하면 전체 연산량은 n에 비례한다."
          formula={String.raw`\mathrm{FLOP}_{\text{dense}} = 4n^2d,\qquad \mathrm{FLOP}_{\text{sparse}} = 4n(w+g)d`}
          annotatedFormula={String.raw`\begin{aligned}\mathrm{FLOP}_{\text{dense}}&=\underbrace{4n^2d}_{\text{전체를 읽는 비용}}\\[6pt]\mathrm{FLOP}_{\text{sparse}}&=4n\underbrace{(w+g)}_{\text{질의 하나가 읽는 키 수}}d\end{aligned}`} mobileFormula={String.raw`\begin{aligned}\mathrm{FLOP}_{\text{dense}}&=\underbrace{4n^2d}_{\text{전체를 읽음}}\\[6pt]\mathrm{FLOP}_{\text{sparse}}&=4n\underbrace{(w+g)}_{\substack{\text{한 행의}\\[2pt]\text{키 수}}}d\end{aligned}`}
          operations={[
            { expression: String.raw`4n^2d`, annotation: ["마스크를 씌우기 전에는 질의마다 모든 키를 읽는다."], calculation: "10 × 10 = 100칸" },
            { expression: String.raw`4n(w+g)d`, annotation: ["키 3개에 전역 키 하나를 더한다. 빈칸과 중복은 아래에서 뺀다."], calculation: "10 × (3 + 1) = 40칸" },
          ]}
          terms={[
            { symbol: "g", name: "전역 토큰 수", description: "모든 위치가 함께 읽는 전역 토큰의 수다." },
            { symbol: "w", name: "창의 폭", description: "앞 절처럼 질의 하나가 창 안에서 읽는 키 수다." },
            { symbol: "n", name: "문맥 길이", description: "어텐션에서 다루는 전체 토큰 수다." },
          ]}
          assumptions={["각 행에서 창 안의 키 w개와 창 밖의 전역 키 g개를 모두 읽는 직사각형을 가정한다. 그림에서는 10×(3+1)=40칸에서 첫 두 행의 빈자리 3칸과 0번 키를 두 번 센 3칸을 빼면 34칸이다.", "무작위로 더 고르는 키는 제외한다. 창의 폭과 전역 키 수를 고정하면 계산량은 길이 n에 비례한다. 전역 키 수가 n에 비례해 늘어나면 이 전제가 깨진다."]}
          interpretation="일반 위치 하나에서 w=4,096인 창 밖의 전역 토큰을 g=2개 더 읽으면 (w+g)/w ≈ 1.0005다. 전역 위치 자체가 전체를 읽는 양방향 방식에서는 그 계산도 별도로 더해야 한다. w와 g가 일정하면 이 항을 포함해도 계산량은 n에 비례한다."
        />
        <div id="paper-longformer" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Beltagy, Peters, Cohan · Longformer: The Long-Document Transformer"
            citeKey={2}
            href="https://arxiv.org/abs/2004.05150"
          >
            2020년 논문은 local sliding-window attention에 task별 global attention(분류는
            [CLS], QA는 질문 token)을 더해 O(n)을 유지하는 패턴을 제시하고, dilation을 일부
            head에만 줘 receptive field를 ℓ×d×w까지 늘리는 변형도 보고했다. 언어모델링
            실험은 window 폭을 layer마다 32에서 8192·23040까지 늘리는 설정을 썼다.
          </CitationBlock>
        </div>
        <div id="paper-bigbird" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Zaheer, Guruganesh, Dubey, Ainslie, Alberti, Ontanon, Pham, Ravula, Wang, Yang, Ahmed · Big Bird: Transformers for Longer Sequences"
            citeKey={3}
            href="https://arxiv.org/abs/2007.14062"
          >
            2020년 논문은 window·global·random 세 mask를 결합한 sparse attention이 full
            attention과 같은 universal approximation·Turing completeness를 갖는다는 정리와,
            global token 없이는 star graph 도달 문제를 O(1) layer로 풀 수 없다는 하한을
            증명했다. 실험 범위는 논문의 encoder 기반 QA·분류·요약 task로 한정된다.
          </CitationBlock>
        </div>
      </section>

      <section id="hybrid" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          층을 섞으면 얼마나 덜 저장할까?
        </h2>
        <HybridKvTotalViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 절에서는 한 층 안에서 0번 열을 더 열었다. 이번에는 층마다 범위를 바꾼다. 첫 그림의 마지막 장면을 다시 보자.
            최근 창만 보는 층은 27칸을 읽고, 전체 문맥을 보는 층은 55칸을 읽는다. 두 층을 한 번씩 쓰면 총 82칸, 한 층에 평균 41칸이다.
          </p>
          <p>
            전체 문맥을 읽는 층에서는 멀리 떨어진 두 위치도 한 번에 연결된다. 이 층이 일정한 비율로 남아 있으면 입력 길이가 늘어날 때 계산량에는 여전히 길이의 제곱에 비례하는 항이 남는다. 최근 창만 보는 층의 비율을 높이면 저장할 키와 값의 총량도 줄어든다.
          </p>
          <p>
            Gemma 2는 최근 4,096개를 보는 층과 최대 8,192개를 보는 층을 번갈아 쓴다.
            Gemma 3는 최근 1,024개를 보는 층 다섯 개마다 전체 문맥을 보는 층 하나를 둔다.
            이미 본 토큰의 키와 값을 보관하는 공간을 KV 캐시라고 한다. 최근 창만 보는 층에서는 창 밖으로 밀려난 토큰의 키와 값을 지울 수 있다.
          </p>
          <p>
            위 그림에서는 층마다 토큰 하나의 키와 값이 차지하는 바이트 수가 같다고 가정했다.
            30개 층 모두 32,768개를 보관하면 30×32,768 = 983,040칸이 필요하다.
            다섯 층만 전체를 보관하면 5×32,768 = 163,840칸, 나머지 스물다섯 층은 25×1,024 = 25,600칸이다.
            합하면 189,440칸이다. 처음에 필요했던 <strong>KV 캐시</strong>를 분모에 놓으면{" "}
            <code>189,440 / 983,040 ≈ 19.3%</code>다. 저장량을 약 80.7% 줄였다.
          </p>
          <p>
            창을 더 좁히면 15% 아래로도 내려갈까? 전체 문맥을 보관하는 다섯 층이 이미 처음 저장량의 5/30, 약 16.7%를 차지한다.
            이 조건에서는 창만 줄여서는 15%에 닿을 수 없다. Gemma 3 보고서 그림 5의 ‘15% 미만’은
            모델과 KV 캐시가 차지하는 추론 메모리를 비교한 별도 실험에서 나왔다.
          </p>
        </div>
        <div id="paper-gemma2" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Gemma Team · Gemma 2: Improving Open Language Models at a Practical Size"
            citeKey={4}
            href="https://arxiv.org/abs/2408.00118"
          >
            표 1과 모델 구조 설명에서 최근 창의 폭을 4,096, 전체 어텐션의 범위를 8,192로 두고 두 종류의 층을 번갈아 쓴다고 설명한다.
          </CitationBlock>
        </div>
        <div id="paper-gemma3" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Gemma Team · Gemma 3 Technical Report"
            citeKey={5}
            href="https://arxiv.org/abs/2503.19786"
          >
            7쪽 그림 5는 20억 매개변수 모델에 32K 토큰을 넣고 모델과 KV 캐시의 메모리 사용량을 비교한다.
            보고서는 추가 메모리 부담을 전체 어텐션만 쓸 때 60%, 그림의 ‘1:3 sw=1024’ 조건에서 15% 미만으로 기술한다.
            그림 6은 최근 창을 쓰는 층과 전체 문맥을 보는 층의 비율을 5:1로 두고 문맥 길이에 따라 KV 캐시 용량이 어떻게 변하는지 보여 준다.
          </CitationBlock>
        </div>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          고정 패턴은 설계자가 정하고 Native Sparse Attention은 모델이 학습해 고른다
        </h2>
        <NsaBranchesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 세 패턴의 공통점은 어느 (query, key) 쌍을 볼지가 학습 전에 이미 정해진다는
            것이다. window 폭, global token 위치, layer 비율은 모두 architecture 설정값이고
            입력 내용과 무관하다. Native Sparse Attention(NSA)은 이 결정을 학습 가능한
            연산으로 바꿔, 어떤 block을 볼지를 매 query마다 content 기반으로 고른다.
          </p>
          <p>
            NSA는 branch 셋을 함께 돌린다. 첫째는 길이 32 token짜리 block을 stride 16으로 묶는 압축 branch, 둘째는 압축 단계의 attention score로 중요도를
            매겨 크기 64인 block 16개를 고르는 선택 branch, 셋째는 최근 512 token을 보는 sliding-window branch이다.
          </p>
          <p>
            이 가운데 선택 branch만 놓고 보면 BigBird의 고정 random block 자리에 학습된 중요도 순위가 들어간 모습이다. 나머지 두 branch는 이 글의
            window·global 아이디어와 겹친다.
          </p>
          <p>
            논문은 64K 길이에서 forward 9.0배, backward 6.0배, decoding 최대 11.6배 속도를 보고했다. 다만 이 수치는 저자가 고른
            kernel·hardware·model 크기에서 잰 값이다. 고정 패턴과 달리 block 선택 자체가 추가 연산과 kernel 복잡도를 요구한다는 점은 이 글의
            window·hybrid 패턴에는 없는 비용이다.
          </p>
        </div>
        <TermBreakdown
          title="window·sparse·hybrid·NSA가 다르게 고정하는 축"
          description="네 방식은 읽을 위치를 고르는 기준이 다르다. 전체 문맥을 읽는 층이 있으면 그 층의 연산량은 길이의 제곱에 비례한다."
          items={[
            { term: "Sliding-window(local) attention", description: "모든 query가 최근 w개 key만 보도록 고정한다.", example: "Mistral 7B, W=4096", boundary: "한 layer만으로는 w 밖 정보를 전혀 보지 못한다." },
            { term: "Global attention", description: "소수 g개 token만 window 없이 전체를 본다.", example: "Longformer의 [CLS]·질문 token", boundary: "g가 n에 비례해 커지면 선형성이 깨진다." },
            { term: "Hybrid attention", description: "token이 아니라 layer를 local·global로 나눈다.", example: "Gemma 3, local:global=5:1", boundary: "가까운 창으로 한 번에 닿지 않는 먼 위치도 전체를 읽는 층에서는 직접 연결된다." },
            { term: "Native Sparse Attention", description: "볼 block을 query마다 학습된 중요도로 고른다.", example: "block 64, 상위 16개 선택", boundary: "선택 자체가 추가 연산이고 고정 패턴보다 kernel이 복잡하다." },
          ]}
        />
        <ProgressiveDetail
          title="고정 패턴을 그대로 써도 되는 경우와 학습된 sparsity가 필요한 경우"
          preview="입력 분포가 안정적이고 원거리 정보의 위치를 미리 알거나 task가 정해 줄 수 있으면 고정 패턴으로 충분하고, 어느 과거 token이 중요한지가 입력마다 달라지면 NSA 같은 학습된 선택이 필요하다."
        >
          <p>
            Longformer의 global token은 질문이 무엇인지 알기 때문에 사람이 정할 수 있는 경우이다. 반대로 어떤 과거 문장이 나중에 중요해질지 미리 알 수 없는
            일반적인 긴 문서 생성이라면 고정된 window나 global 위치는 우연히 중요한 token을 놓칠 수 있다.
          </p>
          <p>
            NSA의 선택 branch는 바로 이런 문서를 위해 매 query마다 다시 고른다. 대가로 압축·선택·window 세 branch를 함께 학습하고 서빙해야 하는 복잡도가
            붙는다.
          </p>
          <p>
            이 글이 다룬 mask가 정해진 뒤, 그 mask 안에 남은 tile을 GPU가 실제로 어떻게
            빨리 계산하는지는{" "}
            <Link to="/cs/ai/attention-kernel-anatomy-and-backends#anatomy">
              attention kernel 글
            </Link>
            의 몫이다. window·sparse mask는 causal mask처럼 대각선을 잘라내는 것이 아니라
            architecture가 정한 별도의 tile을 통째로 지우므로, 그 kernel이 이 mask 모양까지
            받아들이는지가 다음 판단이다.
          </p>
        </ProgressiveDetail>
        <div id="paper-nsa" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Yuan, Gao, Zhang, Xu, Chen, Xu, Zhu, Xie, Chen, Wang, Zheng, Liu, Ruan, Feng, Lu, Chen, Fu, Dai, Zhang, Zhang, Ruan, Liu, Zhang, Liang, Wang, Xiao · Native Sparse Attention"
            citeKey={6}
            href="https://arxiv.org/abs/2502.11089"
          >
            2025년 논문은 압축(block 32, stride 16), 선택(block 64, 상위 16개), 최근
            512 token을 보는 sliding-window 세 branch를 hardware-aligned kernel로 함께
            학습해, 고정 sparsity 패턴과 달리 어느 block을 볼지를 query마다 정한다. 64K
            길이에서 forward 9.0배·backward 6.0배·decoding 최대 11.6배는 저자 자기보고
            수치이다.
          </CitationBlock>
        </div>
      </section>
      <LlmArchitectureMapReturn
        title="Sparse attention은 점수가 작은 칸을 사후에 지우는 방식이 아니라, 계산 전에 허용된 연결만 mask로 정한다."
        detail="다음 글은 token 사이 연결이 아니라 층 사이의 전달 통로를 하나에서 여러 residual stream으로 확장한다."
        nextHref="/cs/ai/hyper-connections-residual-streams"
        nextLabel="다음: Residual stream"
      />
    </div>
  );
}
