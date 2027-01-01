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
 * 창 안의 키만 읽으면 한 층에서 계산할 쌍은 최대 n·w개다.
 * 전체를 읽는 층이 일정 비율 남는 혼합 방식에는 n²에 비례하는 항이 남는다.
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
          질의에 따라 읽을 블록이 달라진다
        </h2>
        <NsaBranchesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞에서 미리 정한 것은 읽을 위치를 고르는 규칙이다. 창의 폭이 같아도 질의가 한 칸 옮겨 가면 창도 한 칸 옮겨 간다.
            Longformer에서 질문 전체를 전역 토큰으로 쓰기로 해도 질문이 길어지면 전역 토큰 수가 늘어난다.
            혼합 어텐션에서는 어느 층에 창을 쓸지 미리 정한다.
          </p>
          <p>
            긴 문서에서 지금 필요한 문장이 어디에 나올지 모른다면 어떻게 할까?
            Native Sparse Attention(NSA)은 먼저 문맥을 압축해 훑는다. 그때 얻은 어텐션 점수로 어느 블록을 자세히 읽을지 고른다.
            질의 위치가 같아도 입력 내용에 따라 점수 순위가 바뀌면 선택한 블록이 달라질 수 있다.
          </p>
          <p>
            그림은 논문의 실험 설정을 토큰 4,096개에 적용한 예다(가정).
            <strong>압축</strong>할 때는 토큰 32개를 한 블록으로 묶고 시작점을 16칸씩 옮긴다.
            첫 블록을 포함하면 요약이 (4,096 − 32) ÷ 16 + 1 = 255개다.
          </p>
          <p>
            <strong>선택</strong>할 때는 원래 토큰을 64개씩 묶는다. 그림의 가운데 줄은 4,096 ÷ 64 = 64칸이다.
            논문에서는 첫 블록 1개와 질의 근처 2개를 항상 읽는다. 그림에서는 맨 앞 칸과 현재까지 읽은 마지막 두 칸이 여기에 해당한다.
            나머지 블록에서 점수가 높은 순으로 16 − 1 − 2 = 13개를 고른다. 이들을 합쳐 16개 블록에서 토큰 1,024개를 읽는다.
          </p>
          <p>
            블록 번호는 0부터 센다. 토큰 4,096개를 읽은 시점에는 0번과 62번, 63번을 항상 읽는다.
            마지막 장면처럼 2,560개를 읽은 시점에는 블록이 2,560 ÷ 64 = 40개이므로 0번과 38번, 39번을 항상 읽는다.
          </p>
          <p>
            <strong>최근 창</strong>에서는 현재까지 512개를 따로 읽는다. 선택한 블록과 창에 같은 토큰이 들어갈 수도 있다.
            NSA는 압축, 선택, 최근 창에서 얻은 세 결과에 각각 가중치를 곱해 더한다.
            먼 위치와 연결을 추가할 때 BigBird는 무작위로 위치를 고르고 NSA는 블록별 점수를 쓴다.
          </p>
          <p>
            블록을 고르는 계산이 더 들고 커널 구현도 복잡해진다. 그 비용을 감수하고도 얼마나 빨라졌을까?
            논문 저자들은 A100 8장을 쓴 64K 문맥 실험에서 전체 어텐션보다 순전파는 최대 9.0배, 역전파는 최대 6.0배 빨랐다고 보고했다.
            디코딩에서는 메모리 접근량이 속도를 좌우한다고 가정했다. 토큰 수로 환산한 접근량을 비교해 65,536 ÷ 5,632 ≈ 11.6배로 추정했다.
          </p>
        </div>
        <TermBreakdown
          title="어디를 읽을지 정하는 네 가지 방법"
          description="네 방식은 읽을 위치를 고르는 기준이 다르다. 전체 문맥을 읽는 층이 있으면 그 층의 연산량은 길이의 제곱에 비례한다."
          items={[
            { term: "Sliding-window(local) attention", description: "질의마다 최근 키를 최대 w개까지 읽는다.", example: "Mistral 7B의 폭 4,096인 창", boundary: "한 층에서는 창 밖의 위치를 직접 읽을 수 없다." },
            { term: "Global attention", description: "여러 위치에서 함께 읽을 전역 토큰 g개를 지정한다.", example: "Longformer의 [CLS]나 질문 토큰", boundary: "g가 n에 비례해 커지면 계산량도 더 이상 n에 비례하지 않는다." },
            { term: "Hybrid attention", description: "최근 창을 읽는 층과 전체를 읽는 층을 섞는다.", example: "Gemma 3의 최근 창과 전체 문맥을 읽는 층의 비율은 5:1이다.", boundary: "전체를 읽는 층에서는 창 밖의 먼 위치에 바로 닿는다." },
            { term: "Native Sparse Attention", description: "압축한 요약을 읽을 때 얻은 점수로 블록을 고른다.", example: "논문 실험에서는 64토큰짜리 블록 3개를 고정하고 13개를 점수로 고른다.", boundary: "선택에 추가 연산이 들고 커널 구현이 복잡해진다." },
          ]}
        />
        <ProgressiveDetail
          title="어떤 경우에 블록을 점수로 고를까?"
          preview="멀리 있는 정보의 위치를 미리 짚을 수 있으면 고정 규칙으로 충분할 수 있다. 중요한 위치가 입력마다 달라지면 NSA처럼 점수를 써서 고르는 방법을 고려한다."
        >
          <p>
            질문 답변에서는 질문이 어디까지인지 알 수 있어 Longformer처럼 그 구간을 전역 토큰으로 지정할 수 있다.
            긴 문서를 생성할 때는 앞에서 쓴 어떤 문장이 나중에 중요해질지 몰라 창과 전역 토큰만으로는 필요한 정보를 놓칠 수 있다.
          </p>
          <p>
            NSA는 질의마다 블록의 중요도를 다시 계산한다. 학습할 때도 서비스에서 실행할 때도 압축, 선택, 최근 창을 함께 처리해야 한다.
          </p>
          <p>
            마스크에서 읽을 칸이 정해지면 GPU가 한 번에 계산할 칸 묶음인 타일을 살펴본다.{" "}
            <Link to="/cs/ai/attention-kernel-anatomy-and-backends#anatomy">
              어텐션 커널 글
            </Link>
            에서 다룬 인과 마스크는 미래의 키를 가린다. 여기에 최근 창을 적용하면 먼 과거도 가린다.
            이때 커널이 창 밖의 타일을 통째로 건너뛸 수 있는지 확인해야 한다.
          </p>
        </ProgressiveDetail>
        <div id="paper-nsa" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Yuan, Gao, Zhang, Xu, Chen, Xu, Zhu, Xie, Chen, Wang, Zheng, Liu, Ruan, Feng, Lu, Chen, Fu, Dai, Zhang, Zhang, Ruan, Liu, Zhang, Liang, Wang, Xiao · Native Sparse Attention"
            citeKey={6}
            href="https://arxiv.org/abs/2502.11089"
          >
            2025년 논문 10쪽의 실험에서는 압축 블록을 32토큰씩 16칸 간격으로 두고 최근 창은 512토큰으로 정했다.
            선택 블록은 각각 64토큰이다. 총 16개에 첫 블록 1개와 질의 근처 2개가 포함되므로 점수로 고르는 수는 13개다.
            그림 6은 64K에서 저자들이 측정한 순전파와 역전파 속도를, 표 4는 메모리 접근량으로 추정한 디코딩 속도를 보여 준다.
          </CitationBlock>
        </div>
      </section>
      <LlmArchitectureMapReturn
        title="희소 어텐션은 읽을 쌍을 추린 뒤 계산한다. NSA는 압축한 요약을 먼저 읽어 블록을 고를 점수를 얻는다."
        detail="다음 글은 token 사이 연결이 아니라 층 사이의 전달 통로를 하나에서 여러 residual stream으로 확장한다."
        nextHref="/cs/ai/hyper-connections-residual-streams"
        nextLabel="다음: Residual stream"
      />
    </div>
  );
}
