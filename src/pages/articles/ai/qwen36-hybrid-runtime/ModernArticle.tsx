import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import TermBreakdown from "@/components/articles/term-breakdown";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import HybridRuntimeFlowViz from "./viz/HybridRuntimeFlowViz";
import RequestMemoryMixViz from "./viz/RequestMemoryMixViz";
import SpeculativeCommitViz from "./viz/SpeculativeCommitViz";
import TpRankSplitViz from "./viz/TpRankSplitViz";
import { Q36R_MEMORY_SHORT, Q36R_PREFIX_SHORT } from "./viz/sections.shorts";
import {
  HybridSequenceMapReturn,
  HybridSequenceSeriesLocator,
} from "../shared/HybridSequenceSeriesLocator";

const MEMORY_TERMS = [
  {
    symbol: String.raw`M_W`,
    name: "공유 model weights",
    description:
      "Active request들이 함께 쓰는 checkpoint weight가 차지하는 memory",
  },
  {
    symbol: "N",
    name: "Active request 수",
    description:
      "서로 독립된 KV와 recurrent state를 동시에 들고 있는 request의 수",
  },
  {
    symbol: String.raw`M_{KV}(T_r)`,
    name: "Request r의 KV",
    description: "해당 request의 context 길이 Tᵣ를 따라 늘어난다.",
  },
  {
    symbol: String.raw`M_\Delta`,
    name: "고정 recurrent state",
    description:
      "Context 길이와는 무관하지만 request마다 있어야 하는 Delta core·convolution state",
  },
  {
    symbol: String.raw`M_{work}`,
    name: "Runtime overhead",
    description:
      "Kernel temporary, CUDA graph, allocator padding·fragmentation, activation",
  },
] as const;

const PREFIX_TERMS = [
  {
    symbol: "a",
    name: "Accepted prefix length",
    description: "대상 모델이 승인한 구간의 길이. 이 구간의 확정 기록이 정본이다.",
  },
  {
    symbol: String.raw`K\!V_{:a}`,
    name: "승인된 KV prefix",
    description: "Attention layer가 token a까지 보존한 key/value block",
  },
  {
    symbol: String.raw`S_a`,
    name: "승인된 recurrent state",
    description:
      "같은 token a까지 DeltaNet update를 반영한 matrix state",
  },
  {
    symbol: String.raw`C_a`,
    name: "승인된 convolution history",
    description: "짧은 local history까지 같은 boundary에 맞춘 상태",
  },
  {
    symbol: String.raw`G_a`,
    name: "Request generation",
    description:
      "세 state가 동일한 accepted prefix를 가리키게 묶는 원자적 commit 단위",
  },
] as const;

export default function ModernArticle() {
  return (
    <article className="space-y-16">
      <HybridSequenceSeriesLocator current="runtime" />
      <section id="overview" className="scroll-mt-20 space-y-7">
        <h2 className="text-2xl font-bold">요청 하나에서 두 종류의 기억을 함께 관리한다</h2>
        <HybridRuntimeFlowViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <Link to="/cs/ai/qwen36-hybrid-architecture">앞 글</Link>에서
            Qwen3.6-27B의 Attention은 token마다 K/V를 남기고 DeltaNet은 고정
            matrix를 갱신한다는 사실을 확인했다. 그런데 scheduler가
            보기에 이 둘은 따로 굴러가는 cache가 아니라{" "}
            <strong>같은 accepted prefix를 설명하는 한 request state</strong>여서
            함께 관리해야 한다.
          </p>
          <p className="leading-8">
            Prefill은 prompt를 읽고, decode는 token 하나를 만들고, MTP는 여러 token을 미리 제안하니 셋은 계산 모양부터 다르다. 그래도
            Attention KV·Delta matrix·convolution history가 서로 다른 token 경계를 가리키는 순간 다음 출력은 하나의 과거에서 나온 결과가 아니게
            된다. 여기서는 그 state lifecycle 하나만 따라간다.
          </p>
        </div>

        <p className="font-semibold">그림을 보면서 먼저 답해 볼 물음이 있다.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>MTP가 네 token을 제안하고 두 개만 승인하면 KV와 recurrent state도 두 token까지만 commit해야 할까?</li>
          <li>Model weights와 달리 request state는 동시 요청마다 따로 필요할까?</li>
          <li>Delta state의 shape가 context 길이와 무관하면 request당 state 비용도 0일까?</li>
        </ol>
        <p>답은 <strong>예, 예, 아니요</strong>다. KV·Delta matrix·convolution history가 모두 같은 accepted prefix와 generation을 가리켜야 다음 token이 보는 과거가 일치하기 때문이다.</p>
        <ContentBoundary article="qwen36-hybrid-runtime" />

        <TermBreakdown
          title="실행 순서를 따라가기 전에 알아 둘 용어"
          items={[
            {
              term: "Request state",
              description:
                "한 사용자의 accepted prefix에서 이어 생성할 때 필요한 cache 묶음",
              example:
                "Attention KV, Delta core matrix, convolution history가 들어간다.",
              boundary:
                "Model weights와 달리 request끼리 그대로 나눠 쓰지 않는다.",
            },
            {
              term: "Prefill",
              description:
                "Prompt의 많은 token을 matrix·chunk 연산으로 한꺼번에 읽는 구간",
              example:
                "긴 prompt를 chunk로 나눠 처리하면서 chunk 끝마다 두 state를 이어 붙인다.",
              boundary: "DeltaNet이라고 prefill 계산이 0이 되지는 않는다.",
            },
            {
              term: "Decode",
              description:
                "현재 accepted state에서 다음 token 하나를 만들며 cache를 한 step 갱신하는 구간",
              example:
                "KV는 한 열이 늘고, Delta matrix는 shape이 그대로인 채 값만 바뀐다.",
              boundary: "O(1) in T여도 matrix traffic과 FFN 계산은 남는다.",
            },
            {
              term: "Accepted prefix",
              description:
                "대상 모델의 검증을 통과해 다음 토큰을 계산할 때 쓸 수 있는 앞부분",
              example:
                "MTP가 네 token을 제안했는데 두 개만 승인되면 state도 두 token까지만 commit한다.",
              boundary:
                "화면에 잠깐 생긴 draft 전체가 accepted prefix는 아니다.",
            },
          ]}
        />

      </section>

      <section id="hybrid-runtime" className="scroll-mt-20 space-y-7">
        <h2 className="text-2xl font-bold">길이에 비례하는 KV와 요청마다 크기가 고정된 상태를 따로 더한다</h2>
        <ShortExplainer spec={Q36R_MEMORY_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            긴 request 하나만 돌 때는 KV가 거의 전부지만, 짧은 request를 한꺼번에 많이 띄우면 request마다 되풀이되는 Delta state가 커진다. 그래서
            “context를 얼마까지 받을까”와 “동시에 몇 개를 받을까”는 같은 질문이 아니다.
          </p>
        </div>

        <ExplainedFormula
          question="Hybrid request memory는 어떤 성장축으로 나눠야 할까?"
          idea={
            <>
              공유 weight는 한 번만 더한다. 길이에 비례하는 KV와 고정 state는
              request마다 따로 합산하고, 실행해 봐야 드러나는 workspace는 별도
              항으로 둔다.
            </>
          }
          formula={String.raw`M_{runtime}=M_W+\sum_{r=1}^{N}[M_{KV}(T_r)+M_\Delta]+M_{work}`}
          annotatedFormula={String.raw`\begin{aligned}
m_r&=\underbrace{M_{KV}(T_r)}_{\substack{\text{request }r\text{의 길이에}\\\text{따라 증가}}}
 +\underbrace{M_\Delta}_{\substack{\text{길이와 무관하지만}\\\text{request마다 필요}}}\\
M_{runtime}&=\underbrace{M_W}_{\text{모든 request가 공유}}
 +\underbrace{\sum_{r=1}^{N}m_r}_{\text{active request별 state 합산}}
 +\underbrace{M_{work}}_{\substack{\text{kernel·graph·allocator}\\\text{실측 overhead}}}
\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}m_r=\underbrace{M_{KV}(T_r)}_{\substack{\text{request }r\text{의 길이에}\\[2pt]\text{따라 증가}}}\\[8pt]{}+\underbrace{M_\Delta}_{\substack{\text{길이와 무관하지만}\\[2pt]\text{request마다 필요}}}\\[9pt]M_{runtime}=\underbrace{M_W}_{\text{모든 request가 공유}}\\[8pt]{}+\underbrace{\sum_{r=1}^{N}m_r}_{\text{active request별 state 합산}}\\[8pt]{}+\underbrace{M_{work}}_{\substack{\text{kernel·graph·allocator}\\[2pt]\text{실측 overhead}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`M_{KV}(T_r)`,
              annotation: [
                "request마다 실제 token 길이를 넣어",
                "서로 다른 KV 크기를 계산",
              ],
            },
            {
              expression: String.raw`M_{KV}(T_r)+M_\Delta`,
              annotation: [
                "길이 비례 기록과 고정 작업판을",
                "한 request의 소유량으로 결합",
              ],
            },
            {
              expression: String.raw`\sum_{r=1}^{N}m_r`,
              annotation: [
                "동시에 살아 있는 request의 state를",
                "공유하지 않고 모두 합산",
              ],
            },
            {
              expression: String.raw`M_W+\sum m_r+M_{work}`,
              annotation: [
                "공유·request별·temporary memory를 분리해",
                "logical floor와 physical peak를 혼동하지 않음",
              ],
            },
          ]}
          terms={MEMORY_TERMS}
          assumptions={[
            "Prefix sharing·offload·beam branching과 TP/PP shard를 뺀 logical decomposition이다.",
            "M_Δ에는 실제 engine이 보존하는 core·convolution state가 들어가야 한다.",
            "Physical allocation은 cache block·alignment·kernel backend마다 다르다.",
          ]}
          interpretation="128K 하나와 32K 네 개는 logical KV 총량이 같을 수 있어도 고정 recurrent state는 뒤쪽이 네 배다. Scheduler는 실제 T₁…Tᴺ 분포를 보고 admission해야 한다."
          title="Hybrid request memory의 세 성장축"
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            같은 8 GiB의 KV를 request 1개·4개·32개에 나눠 담아 보면 Σ 안의 두
            항이 다르게 움직인다. KV 칸 수는 그대로인데 Delta state 조각만
            request 수만큼 늘어난다.
          </p>
        </div>
        <RequestMemoryMixViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            M_work에는 kernel temporary·allocator padding·activation이 들어가는데,
            <Link to="/cs/ai/cuda-graph-capture">CUDA graph</Link>의
            몫은 이들과 달리 shape마다 capture해 둔 graph 수가 정한다. request 길이 분포가
            다양할수록 capture해야 할 shape도 늘어난다.
          </p>
        </div>

        <div id="tp-split" className="prose prose-neutral max-w-none scroll-mt-20 dark:prose-invert">
          <h3>텐서 병렬화에서 두 항은 각각 어느 축으로 나뉠까?</h3>
          <p className="leading-8">
            위 식은 GPU 한 장을 가정한 것이다. 여러 장에 tensor parallel(TP)로 나누면 M_KV와 M_Δ는 나뉘는 축이 달라서 같은 비율로 줄지 않는다.
          </p>
          <p className="leading-8">
            vLLM main(커밋 4c45411, 2026-11-03)에서 Qwen3.6은 linear attention층에 Gated DeltaNet 구현을, full attention층에
            Qwen3-Next의 attention 구현을 쓴다. 두 구현이 TP를 어떻게 다루는지는 코드에서 직접 읽었다.
          </p>
        </div>
        <TpRankSplitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            Delta state는 value head 축으로 쪼갠다. state 모양이 (value head ÷ TP, 128, 128)이고 convolution state도 채널을 TP로
            나눈다. Qwen3.6-27B는 value head 48개, key head 16개라서 TP8이면 rank 하나가 value head 6개와 key head 2개를 맡는다.
          </p>
          <p className="leading-8">
            Full attention KV는 KV head 축으로 쪼개는데 그 head가 4개뿐이다. TP4까지는 rank마다 다른 head를 들 수 있지만, TP8에서는 rank마다 head 1개를 들되 두 rank가 같은 head를 복제한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="Qwen3.6-27B 한 request의 rank별 몫"
          question="TP4를 TP8로 늘리면 rank 한 장의 Delta state와 KV는 각각 얼마나 줄까?"
          scope="고정 config(64층 중 linear 48, full 16), Delta state float32, KV BF16. convolution state·MTP 여분 칸·block padding을 뺀 논리 용량이다."
          steps={[
            { label: "층 하나의 Delta state", expression: "48 head × 128 × 128", result: "786,432개", reason: "value head마다 128×128 행렬 state가 하나씩 있다." },
            { label: "linear층 전체를 byte로", expression: "786,432 × 48층 × 4byte", result: "144MiB", reason: "따로 지정하지 않으면 vLLM은 config의 mamba_ssm_dtype(float32)을 state dtype으로 삼는다. 숫자당 4byte다." },
            { label: "TP4와 TP8의 rank 몫", expression: "144MiB ÷ 4, 144MiB ÷ 8", result: "36MiB → 18MiB", reason: "value head 48개는 TP로 나누어떨어지므로 복제가 없다." },
            { label: "token 하나의 full attention KV", expression: "16층 × 4 head × 256 × 2 × 2byte", result: "64KiB", reason: "KV cache 기초 글 16절과 같은 계산" },
            { label: "TP4와 TP8의 rank 몫", expression: "64KiB ÷ 4, 그다음 head 1개에서 멈춤", result: "16KiB → 16KiB", reason: "KV head가 4개라서 TP8에는 더 나눠 줄 head가 없고, 두 rank가 같은 head를 든다." },
          ]}
          conclusion="TP8로 GPU를 두 배 늘리면 rank당 Delta state는 절반이 되지만 rank당 KV는 TP4 때와 같다. 긴 request가 많을수록 GPU를 더 넣은 효과가 KV 쪽에서 막히는 셈이다. (계산)"
          caveats={[
            "--mamba-ssm-cache-dtype을 직접 지정하면 그 값이 우선한다. 같은 커밋의 config.py에 이 규칙이 있다.",
            "TP 크기는 key head 16과 value head 48을 함께 나눠야 해서 1·2·4·8·16 중에서 고른다.",
          ]}
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            구조를 나란히 놓으면 차이가 드러난다. MLA는 KV head가 하나라 TP rank마다 KV 전체가 복제되고, GQA는 KV head 수까지만 나뉜다. Linear attention state는 head 축으로 깔끔하게 나뉘는 대신 request마다 붙고, sliding window층은 창 길이가 보존량을 묶는다.
          </p>
          <p className="leading-8">
            세 경우를 같은 GPU 8장 그림으로 비교한 내용은{" "}
            <Link to="/cs/ai/kv-cache-fundamentals#parallel-budget">KV cache 기초 글의 21절</Link>에 있다. MLA KV를 token 축으로
            다시 나누는 방법은{" "}
            <Link to="/cs/ai/mla-kv-replication-and-decode-context-parallel">decode context parallel 글</Link>에서 다룬다.
          </p>
        </div>
        <div id="code-vllm-tp-split" className="scroll-mt-20">
          <CitationBlock
            source="vLLM main 4c45411 · mamba_utils.py gated_delta_net_state_shape · qwen3_next.py Qwen3NextAttention"
            citeKey={3}
            type="code"
            href="https://github.com/vllm-project/vllm/blob/4c45411134e204346c8b0c8d8aafeafb9d8e7aae/vllm/model_executor/layers/mamba/mamba_utils.py#L272-L293"
          >
            <p>
              <strong>문제:</strong> Hybrid model의 state와 KV가 TP rank마다 얼마씩 놓이는지 확인한다.
            </p>
            <p>
              <strong>핵심 기여:</strong> Delta state는 divide(num_v_heads, tp_world_size)로, convolution state는
              divide(conv_dim, tp_world_size)로 나눈다. Full attention은 total_num_kv_heads가 tp_size보다 작으면 head를 복제한다.
            </p>
            <p>
              <strong>전제:</strong> Qwen3_5ForConditionalGeneration이 linear층에 QwenGatedDeltaNetAttention, full층에
              Qwen3NextAttention을 쓰는 같은 커밋이다.
            </p>
            <p>
              <strong>근거 범위:</strong> 할당 모양을 정하는 코드 경로다. 측정한 메모리 사용량은 아니다.
            </p>
            <p>
              <strong>비주장:</strong> 다른 engine(SGLang 등)이나 다른 커밋도 같은 규칙을 쓴다는 뜻은 아니다.
            </p>
          </CitationBlock>
        </div>
      </section>

      <section id="prefix-transaction" className="scroll-mt-20 space-y-7">
        <h2 className="text-2xl font-bold">프리필과 디코딩, MTP에서 확정한 토큰 구간을 어떻게 일치시킬까?</h2>
        <ShortExplainer spec={Q36R_PREFIX_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            Prefill chunk가 끝났을 때든 MTP draft가 일부만 승인됐을 때든 Attention KV만
            먼저 정본으로 만들어서는 안 되고, Delta state와 convolution history도
            정확히 같은 token까지 계산된 값이어야 한다. Request state는 tensor를
            하나씩 저장해 둔 것이 아니라{" "}
            <strong>accepted token boundary를 가진 generation</strong>이다.
          </p>
        </div>

        <div id="state-commit" className="scroll-mt-20">
          <ExplainedFormula
            question="MTP 후보 중 a개만 승인되면 무엇을 함께 commit해야 할까?"
            idea={
              <>
                승인 token a까지의 KV, recurrent matrix, convolution history를
                한 tuple로 묶은 다음 generation pointer를 한 번에 바꾼다.
              </>
            }
            formula={String.raw`G_a=\operatorname{commit}(KV_{:a},S_a,C_a)`}
            annotatedFormula={String.raw`\begin{aligned}
a&=\underbrace{\operatorname{verify}(\text{draft})}_{\substack{\text{target이 승인한}\\\text{연속 prefix 길이}}}\\
G_a&=\operatorname{commit}\!\left(
 \underbrace{KV_{:a}}_{\text{Attention 기록}},
 \underbrace{S_a}_{\text{Delta matrix}},
 \underbrace{C_a}_{\text{local history}}\right)\\
\text{rollback}&=\underbrace{\operatorname{discard}(KV_{>a},S_{>a},C_{>a})}_{\substack{\text{승인 뒤의 임시 분기를}\\\text{세 state에서 함께 제거}}}
\end{aligned}`}
            mobileFormula={String.raw`\begin{gathered}a=\underbrace{\operatorname{verify}(\text{draft})}_{\substack{\text{target이 승인한}\\[2pt]\text{연속 prefix 길이}}}\\[9pt]G_a=\operatorname{commit}\!\Big(\\[8pt]\underbrace{KV_{:a}}_{\text{Attention 기록}}, \underbrace{S_a}_{\text{Delta matrix}},\\[8pt]\underbrace{C_a}_{\text{local history}}\Big)\\[9pt]\text{rollback}\\[8pt]=\underbrace{\begin{gathered}\operatorname{discard}(\\[8pt]KV_{>a},S_{>a},C_{>a})\end{gathered}}_{\substack{\text{승인 뒤의 임시 분기를}\\[2pt]\text{세 state에서 함께 제거}}}\end{gathered}`}
            operations={[
              {
                expression: String.raw`\operatorname{verify}(\text{draft})`,
                annotation: [
                  "target output과 후보를 대조해",
                  "연속 승인 token 수를 결정",
                ],
              },
              {
                expression: String.raw`(KV_{:a},S_a,C_a)`,
                annotation: [
                  "서로 다른 cache tensor를",
                  "같은 token boundary의 tuple로 묶음",
                ],
              },
              {
                expression: String.raw`\operatorname{commit}(\cdots)`,
                annotation: [
                  "generation pointer를 한 번에 바꿔",
                  "부분 commit을 방지",
                ],
              },
              {
                expression: String.raw`\operatorname{discard}(KV_{>a},S_{>a},C_{>a})`,
                annotation: [
                  "거절된 후보의 모든 state를",
                  "같은 suffix 범위에서 폐기",
                ],
              },
            ]}
            terms={PREFIX_TERMS}
            assumptions={[
              "Draft state는 committed state와 분리해 둔 copy-on-write 또는 복구 가능한 representation이다.",
              "a는 target이 승인한 연속 prefix 길이이고, 중간 token을 건너뛰지 않는다.",
              "Restart한 뒤 generation pointer와 세 state의 token boundary를 검증할 receipt가 있어야 한다.",
            ]}
            interpretation="KV만 rollback하면 Delta state는 거절된 token까지 본 미래에 남고, Delta만 rollback하면 Attention 쪽이 더 긴 과거를 본다. 다음 token이 보는 과거를 맞추려면 원자적 commit이 있어야 한다."
            title="승인한 구간의 기록을 한꺼번에 확정하는 이유"
          />
          <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
            <p>
              세 state를 같은 token 축 위에 올려 놓으면 승인 경계가 한 줄로 맞아야 하는 까닭이 보인다. 마지막 장면은 한 state를
              되돌리지 않아 G가 갈라지는 경우다.
            </p>
          </div>
          <SpeculativeCommitViz />
        </div>

        <TermBreakdown
          title="한 transaction이 잇는 세 가지 실행 형태"
          items={[
            {
              term: "Chunked prefill",
              description:
                "각 prompt chunk의 KV와 final Delta state를 이전 accepted generation에 이어 붙인다.",
              example: "두 번째 16K chunk는 첫 chunk가 남긴 state에서 시작한다.",
              boundary:
                "Chunk 사이에서 state를 초기화하면 prompt 하나가 여러 sequence로 쪼개진다.",
            },
            {
              term: "Recurrent decode",
              description:
                "새 token마다 KV 한 열을 더하고 fixed matrix를 한 step 갱신한다.",
              example:
                "Attention read는 길어져도 Delta matrix shape은 같다.",
              boundary: "O(1) in T가 절대 연산량이 1이라는 뜻은 아니다.",
            },
            {
              term: "Speculative branch",
              description:
                "MTP 후보가 만든 cache는 target 검증이 끝날 때까지 임시 generation에 둔다.",
              example: "4개 중 2개가 승인되면 token 2 경계까지만 승격한다.",
              boundary:
                "Draft length와 accepted length를 같은 throughput 숫자로 쓰지 않는다.",
            },
          ]}
        />

        <div id="paper-vllm-hybrid" className="scroll-mt-20">
          <CitationBlock
            source="vLLM · Hybrid KV Cache Manager design"
            citeKey={1}
            type="code"
            href="https://docs.vllm.ai/en/stable/design/hybrid_kv_cache_manager/"
          >
            <p>
              <strong>문제:</strong> 서로 다른 cache spec을 같은 allocator와
              request lifecycle 안에서 관리해야 한다.
            </p>
            <p>
              <strong>핵심 기여:</strong> Cache group의 physical memory per
              block을 맞추는 방법과 grouping·padding trade-off를 설명한다.
            </p>
            <p>
              <strong>전제:</strong> 확인한 vLLM stable revision과 지원 cache
              spec이 기준이다.
            </p>
            <p>
              <strong>근거 범위:</strong> Hybrid cache group의 allocator
              설계까지다.
            </p>
            <p>
              <strong>비주장:</strong> Logical bytes와 physical cache block이
              정확히 같다는 뜻은 아니다.
            </p>
          </CitationBlock>
        </div>

        <div id="paper-transformers-runtime" className="scroll-mt-20">
          <CitationBlock
            source="Hugging Face Transformers · Qwen3.5/Qwen3.6 reference"
            citeKey={2}
            type="code"
            href="https://huggingface.co/docs/transformers/model_doc/qwen3_5"
          >
            <p>
              <strong>문제:</strong> Hybrid layer의 chunk prefill·recurrent
              decode와 cache state shape를 실행 가능한 reference에서 확인한다.
            </p>
            <p>
              <strong>핵심 기여:</strong> Layer dispatch, DeltaNet
              fast-kernel/fallback과 cache API 경계를 문서로 남겼다.
            </p>
            <p>
              <strong>전제:</strong> Transformers·optional kernel·GPU·dtype
              revision을 함께 고정해야 한다.
            </p>
            <p>
              <strong>근거 범위:</strong> Reference recurrence와 cache
              lifecycle을 구현하는 경계까지다.
            </p>
            <p>
              <strong>비주장:</strong> Reference fallback 성능이 모든 serving
              engine의 production throughput을 대표하지 않는다.
            </p>
          </CitationBlock>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            State lifecycle 다음에는{" "}
            <Link to="/cs/ai/qwen36-long-context-deployment">
              Qwen3.6 long-context deployment
            </Link>
            에서 native·extended context, multimodal position과 48 GiB profile을
            별도의 release 문제로 다룬다.
          </p>
        </div>
      </section>
      <HybridSequenceMapReturn current="runtime" />
    </article>
  );
}
