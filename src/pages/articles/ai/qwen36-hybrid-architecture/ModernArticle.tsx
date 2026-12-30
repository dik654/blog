import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import CacheStateViz from "./viz/CacheStateViz";
import DeltaUpdateViz from "./viz/DeltaUpdateViz";
import GqaKvBytesViz from "./viz/GqaKvBytesViz";
import HybridScheduleViz from "./viz/HybridScheduleViz";
import { Q36_DELTANET_SHORT } from "./viz/deltanet.shorts";
import {
  HybridSequenceMapReturn,
  HybridSequenceSeriesLocator,
} from "../shared/HybridSequenceSeriesLocator";

const KV_TERMS = [
  {
    symbol: String.raw`L_{attn}`,
    name: "Attention layer 수",
    description:
      "과거 token의 K/V를 실제로 저장하는 layer만 센다. Qwen3.6-27B에서는 64가 아니라 16이다.",
  },
  {
    symbol: "T",
    name: "Context token 수",
    description:
      "Text token에 image·video를 변환한 visual token까지 합친 sequence 길이다.",
  },
  {
    symbol: String.raw`H_{KV}`,
    name: "KV head 수",
    description:
      "과거 token마다 저장하는 K/V 표현의 수. Query head 24가 아니라 KV head 4를 넣는다.",
  },
  {
    symbol: String.raw`d_h`,
    name: "Head dimension",
    description:
      "K 또는 V head 하나에 든 scalar 원소 수로, 공식 config 값은 256이다.",
  },
  {
    symbol: String.raw`B_{KV}`,
    name: "원소당 byte",
    description:
      "BF16·FP16이면 2 byte다. KV quantization을 쓰면 scale metadata까지 따로 계산한다.",
  },
] as const;

const DELTA_TERMS = [
  {
    symbol: String.raw`S_{t-1},S_t`,
    name: "이전·현재 state",
    description:
      "한 head의 key→value association을 담는, shape이 고정된 matrix.",
  },
  {
    symbol: String.raw`\gamma_t`,
    name: "Retention gate",
    description: "새 token을 쓰기 전에 이전 state를 얼마나 남길지 정한다.",
  },
  {
    symbol: String.raw`k_t`,
    name: "현재 key",
    description: "State의 어느 방향을 읽고 고칠지 가리키는 주소 vector.",
  },
  {
    symbol: String.raw`v_t`,
    name: "현재 value",
    description: "현재 key 방향에 기록하려는 내용 vector.",
  },
  {
    symbol: String.raw`\beta_t`,
    name: "Correction strength",
    description: "Prediction error를 얼마나 세게 다시 쓸지 조절한다.",
  },
  {
    symbol: String.raw`q_t`,
    name: "현재 query",
    description: "갱신된 state에서 이번 token에 필요한 내용을 읽는다.",
  },
] as const;

const STATE_TERMS = [
  {
    symbol: String.raw`L_\Delta`,
    name: "DeltaNet layer 수",
    description:
      "공식 layer_types에 linear attention으로 적힌 48개 layer.",
  },
  {
    symbol: String.raw`H_S`,
    name: "State head 수",
    description: "Value head layout에 맞춘 48개 state head.",
  },
  {
    symbol: String.raw`d_k,d_v`,
    name: "Matrix의 두 축",
    description: "Key 주소 방향과 value 내용 방향이며 둘 다 128이다.",
  },
  {
    symbol: String.raw`B_S`,
    name: "State 원소당 byte",
    description:
      "Reference recurrent state가 FP32라서 core 계산에는 4 byte를 쓴다.",
  },
] as const;

export default function ModernArticle() {
  return (
    <article className="space-y-16">
      <HybridSequenceSeriesLocator current="structure" />
      <section id="overview" className="scroll-mt-20 space-y-7">
        <h2 className="text-2xl font-bold">64층이 모두 같은 방식으로 과거를 기억하지는 않는다</h2>
        <HybridScheduleViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            공식 공개 모델 <strong>Qwen3.6-27B</strong>는 mixer 네 개를 한
            묶음으로 쌓는다. 앞 세 칸은 과거를 고정 크기 state에 눌러 담는{" "}
            <strong>Gated DeltaNet</strong>, 마지막 칸은 과거 token의 key와
            value를 그대로 남기는 <strong>Gated Attention</strong>이다. 이 묶음이
            16번 반복되면 DeltaNet 48층, Attention 16층, 합쳐서 64층이다.
          </p>
          <p className="leading-8">
            그러니 “64층 모델”이라는 숫자 하나로 KV cache를 계산하면 틀린다.
            KV는 Attention 16층에만 생기고, DeltaNet 48층에는 token history
            대신 request마다 크기가 고정된 recurrent matrix가 생긴다.
          </p>
          <p className="leading-8">
            여기서 따지는 것은 두 기억의 <em>형태</em>와, token 하나를 처리할
            때 각각이 <em>갱신되는 연산</em>까지다. Scheduler와 VRAM
            admission은 다음 런타임 글에서 조합한다.
          </p>
        </div>

        <p className="font-semibold">그림을 볼 때 먼저 품어 볼 물음 셋.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>DeltaNet 세 층과 Attention 한 층을 16번 반복하면 각각 48층과 16층이 될까?</li>
          <li>총 64층이라는 숫자를 KV cache layer 수로 그대로 써도 될까?</li>
          <li>DeltaNet의 state 크기가 고정이면 과거 token 원본이 손실 없이 전부 남을까?</li>
        </ol>
        <p>답은 차례로 <strong>예, 아니요, 아니요</strong>다. Attention 16층은 token별 KV를 남기고, DeltaNet 48층은 shape이 같은 recurrent state를 계속 고쳐 쓴다.</p>
        <ContentBoundary article="qwen36-hybrid-architecture" />

        <TermBreakdown
          title="처음 필요한 네 용어"
          items={[
            {
              term: "Token",
              description:
                "모델이 sequence의 한 위치로 처리하는 단위다. Text만이 아니라 vision encoder가 만든 visual token도 여기에 든다.",
              example:
                "Text 30K와 visual token 2K가 함께 들어오면 attention이 읽는 T는 대략 32K다.",
              boundary:
                "Token 수는 글자 수·단어 수·원본 pixel 수와 같지 않다.",
            },
            {
              term: "Mixer",
              description:
                "현재 hidden state에 다른 위치의 정보를 섞는 sublayer. Qwen3.6에서는 이 자리에 DeltaNet 아니면 Attention이 온다.",
              example:
                "DeltaNet→FFN을 세 번 거친 다음 Attention→FFN을 한 번 거친다.",
              boundary:
                "Mixer가 64개라고 해서 full attention이 64개인 것은 아니다.",
            },
            {
              term: "Explicit token memory",
              description:
                "과거 token마다 만든 key와 value를 sequence 축에 차곡차곡 붙여 두는 기록 방식.",
              example:
                "Context가 4K에서 8K로 늘면 dtype이 같을 때 KV도 두 배가 된다.",
              boundary:
                "FlashAttention은 이 기록을 효율적으로 읽는 구현일 뿐, 고정 state로 바꾸는 방법이 아니다.",
            },
            {
              term: "Recurrent state",
              description:
                "지금까지 들어온 입력을 매 step 같은 shape의 matrix에 반영해 기억하는 방식.",
              example:
                "4K를 읽든 262K를 읽든 core state matrix의 shape은 그대로다.",
              boundary:
                "크기가 고정이라는 말이 과거 token 원본이 손실 없이 남는다는 뜻은 아니다.",
            },
          ]}
        />

      </section>

      <section id="attention-kv" className="scroll-mt-20 space-y-7">
        <h2 className="text-2xl font-bold">어텐션에서는 현재 질의로 과거 토큰의 기록을 직접 읽는다</h2>
        <GqaKvBytesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            현재 token은 query를 만들고 과거 token은 key와 value를 남긴다.
            Query와 각 key가 얼마나 닮았는지로 읽을 위치를 정한 뒤 그 value들을
            합치는 것이 attention이다.
          </p>
          <p className="leading-8">
            Autoregressive decode는 과거 K/V를 매번 새로 만들지 않으려고 cache에
            보존하므로, context가 길어지는 만큼 memory도 자란다. Q·K·V가
            낯설다면 <Link to="/cs/ai/attention-theory">Attention 기초</Link>의
            score와 value 합부터 읽으면 된다.
          </p>
        </div>

        <TermBreakdown
          title="GQA: 바라보는 관점 수와 저장하는 기록 수는 따로다"
          items={[
            {
              term: "Query head · 24개",
              description:
                "현재 token이 과거를 바라보는 learned 관점. 다음 step을 위해 history로 저장하지는 않는다.",
              example:
                "24개 Q head가 score를 계산해도 cache 폭이 24가 되는 것은 아니다.",
              boundary: "Query 수만 보고 KV 크기를 계산하면 안 된다.",
            },
            {
              term: "KV head · 4개",
              description:
                "과거 token마다 실제로 남기는 key와 value 표현의 수.",
              example:
                "24÷4=6이니 Query head 여섯 개가 KV head 하나를 나눠 쓴다.",
              boundary:
                "공유하면 memory는 줄지만, 모든 task에서 KV head 24개와 같은 품질을 낸다는 보장은 없다.",
            },
            {
              term: "Head dimension · 256",
              description:
                "K 또는 V head 하나가 token마다 남기는 scalar 원소 수.",
              example:
                "한 layer에서 token 하나가 K 4×256개와 V 4×256개를 남긴다.",
              boundary: "DeltaNet state의 128차원 축과 헷갈리면 안 된다.",
            },
          ]}
        />

        <div id="kv-bytes" className="scroll-mt-20">
          <ExplainedFormula
            question="Qwen3.6-27B에서 token 하나가 늘면 BF16 attention KV는 몇 byte 늘까?"
            idea={
              <>
                K/V를 저장하는 16개 layer만 고른 다음, K와 V 두 기록, KV head
                4개, head당 256개 원소, BF16 2 byte를 차례로 곱한다.
              </>
            }
            formula={String.raw`M_{KV}(T)=L_{attn}\times2\times T\times H_{KV}\times d_h\times B_{KV}`}
            annotatedFormula={String.raw`\begin{aligned}
M_{KV}(T)
 &=\underbrace{16}_{\substack{\text{K/V를 남기는}\\\text{Attention layer}}}
   \times\underbrace{2}_{\text{K와 V}}\\
 &\quad\times\underbrace{T}_{\text{과거 token 수}}
   \times\underbrace{(4\times256)}_{\substack{\text{token 하나의}\\\text{KV head 폭}}}\\
 &\quad\times\underbrace{2\ \mathrm{byte}}_{\text{BF16 원소 폭}}
 =\underbrace{64\ \mathrm{KiB}\times T}_{\text{context와 함께 증가}}
\end{aligned}`}
            mobileFormula={String.raw`\begin{gathered}M_{KV}(T)\\[8pt]=\underbrace{16}_{\substack{\text{K/V를 남기는}\\[2pt]\text{Attention layer}}} \times\underbrace{2}_{\text{K와 V}}\\[9pt]\;\times\underbrace{T}_{\text{과거 token 수}} \times\underbrace{(4\times256)}_{\substack{\text{token 하나의}\\[2pt]\text{KV head 폭}}}\\[9pt]\;\times\underbrace{2\ \mathrm{byte}}_{\text{BF16 원소 폭}}\\[8pt]=\underbrace{64\ \mathrm{KiB}\times T}_{\text{context와 함께 증가}}\end{gathered}`}
            operations={[
              {
                expression: String.raw`16`,
                annotation: ["64층 전체에서", "KV를 남기는 층만 선택"],
              },
              {
                expression: String.raw`2\times T`,
                annotation: ["K와 V 두 기록을", "과거 token마다 반복"],
              },
              {
                expression: String.raw`4\times256`,
                annotation: ["저장하는 KV head 수와", "head 하나의 폭을 결합"],
              },
              {
                expression: String.raw`16\times2\times4\times256\times2`,
                annotation: [
                  "token 하나의 모든 KV 원소를 byte로 바꿔",
                  "65,536 byte = 64 KiB를 얻음",
                ],
              },
            ]}
            terms={KV_TERMS}
            assumptions={[
              "Batch 1이며, prefix sharing과 allocator padding을 뺀 unsharded logical cache다.",
              "Attention layer 16개가 모두 KV head 4·head dimension 256을 쓴다.",
              "Tensor parallel에서 rank별 physical allocation은 shard 방식마다 다르다.",
            ]}
            interpretation="32K·128K·262K에서는 각각 약 2·8·16 GiB다. Layer 수에 64를 넣으면 네 배 과대계산이 되고, 올바른 logical 값을 얻어도 실제 GPU peak까지 확정되지는 않는다."
            title="Attention KV 곱셈의 인수가 각각 세는 것"
          />
        </div>

        <CacheStateViz />

        <div id="paper-qwen36-config" className="scroll-mt-20 space-y-5">
          <CitationBlock
            source="Qwen · Qwen3.6-27B model card"
            citeKey={1}
            href="https://huggingface.co/Qwen/Qwen3.6-27B"
          >
            <p>
              <strong>문제:</strong> 공개 checkpoint의 모델명·layer pattern·context·modalities를 식별한다.
            </p>
            <p>
              <strong>핵심 기여:</strong> 27B dense, 64 layers, 16×(3 Gated DeltaNet+1 Gated Attention), native 262,144와 별도 extended context를 공개한다.
            </p>
            <p>
              <strong>전제:</strong> 확인한 공식 repository revision과 model card다.
            </p>
            <p>
              <strong>근거 범위:</strong> 공개 model identity와 지원 범위를 확인한다.
            </p>
            <p>
              <strong>비주장:</strong> 모든 runtime의 1M 품질·latency·VRAM을 보장하지 않는다.
            </p>
          </CitationBlock>
          <CitationBlock
            source="Qwen3.6-27B · official config.json"
            citeKey={2}
            type="code"
            href="https://huggingface.co/Qwen/Qwen3.6-27B/blob/main/config.json"
          >
            <p>
              <strong>문제:</strong> 이름이 아니라 실제 layer_types와 head shape를 읽는다.
            </p>
            <p>
              <strong>핵심 기여:</strong> 48 linear·16 full attention, Q 24/KV 4/head 256, Delta QK 16/V 48/head 128과 FP32 state를 고정한다.
            </p>
            <p>
              <strong>전제:</strong> Config와 weights·runtime implementation revision이 서로 호환돼야 한다.
            </p>
            <p>
              <strong>근거 범위:</strong> 이 글의 logical tensor shape와 byte 계산이다.
            </p>
            <p>
              <strong>비주장:</strong> Allocator·workspace·throughput은 config만으로 확정하지 않는다.
            </p>
          </CitationBlock>
        </div>
      </section>

      <section id="deltanet-state" className="scroll-mt-20 space-y-7">
        <h2 className="text-2xl font-bold">DeltaNet은 크기가 같은 행렬을 예측이 틀린 만큼만 고친다</h2>
        <ShortExplainer spec={Q36_DELTANET_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            단순 누적은 새 key·value가 올 때마다 outer product를 계속 더한다.
            그런데 같은 key 방향에 알맞은 value가 이미 적혀 있다면 또 더할
            이유가 없다.
          </p>
          <p className="leading-8">
            Delta rule은 현재 state가 그 key에서 무엇을 예측하는지 먼저 읽고,
            실제 value와 어긋난 차이만 다시 쓴다. 이름의 delta가 “새 value
            전체”가 아니라 “현재 예측에서 벗어난 양”을 가리키는 까닭이다.
          </p>
        </div>

        <TermBreakdown
          title="한 step은 감쇠 → 오차 → 수정 → 읽기"
          items={[
            {
              term: "Retention",
              description:
                "이전 state에 γₜ를 곱해 오래된 association을 얼마나 남길지 정한다.",
              example: "γₜ=.9면 이번 write에 앞서 이전 성분의 90%를 남긴다.",
              boundary:
                "한 step의 .9가 긴 sequence 전체에서 90%가 보존된다는 뜻은 아니다.",
            },
            {
              term: "Prediction error",
              description:
                "감쇠한 state를 현재 key로 읽어 얻은 예측을 실제 value에서 뺀다.",
              example: "예측이 3인데 실제 value가 5라면 error는 2다.",
              boundary: "Value 5를 통째로 다시 더하는 단순 누적과는 다르다.",
            },
            {
              term: "Delta write",
              description: "Error에 βₜ를 곱해 현재 key 방향으로 다시 쓴다.",
              example: "βₜ=.25, error=2라면 correction content는 .5다.",
              boundary:
                "서로 비슷한 key 방향은 같은 matrix 좌표에서 간섭할 수 있다.",
            },
          ]}
        />

        <div id="delta-update" className="scroll-mt-20">
          <ExplainedFormula
            question="왜 새 value를 그대로 더하지 않고, 기존 prediction을 뺀 오차를 쓸까?"
            idea={
              <>
                이미 맞는 association은 겹쳐 키우지 않고, 현재 key에서 틀린
                부분만 겨냥해 고치려는 것이다.
              </>
            }
            formula={String.raw`\bar S_t=\gamma_tS_{t-1},\ e_t=v_t-\bar S_t^\top k_t,\ S_t=\bar S_t+k_t(\beta_te_t)^\top,\ y_t=S_t^\top q_t`}
            annotatedFormula={String.raw`\begin{aligned}
\bar S_t&=\underbrace{\gamma_tS_{t-1}}_{\substack{\text{오래된 association을}\\\text{먼저 감쇠}}}\\
e_t&=\underbrace{v_t}_{\text{실제 새 내용}}-\underbrace{\bar S_t^\top k_t}_{\substack{\text{현재 key에서}\\\text{이미 예측한 내용}}}\\
S_t&=\underbrace{\bar S_t}_{\text{남긴 state}}+\underbrace{k_t(\beta_te_t)^\top}_{\substack{\text{key 방향에}\\\text{오차만 기록}}}\\
y_t&=\underbrace{S_t^\top q_t}_{\substack{\text{현재 query로}\\\text{갱신 state를 읽기}}}
\end{aligned}`}
            mobileFormula={String.raw`\begin{gathered}\bar S_t=\underbrace{\gamma_tS_{t-1}}_{\substack{\text{오래된 association을}\\[2pt]\text{먼저 감쇠}}}\\[9pt]e_t=\underbrace{v_t}_{\substack{\text{실제 새}\\[2pt]\text{내용}}}-\underbrace{\bar S_t^\top k_t}_{\substack{\text{현재 key에서}\\[2pt]\text{이미 예측한 내용}}}\\[9pt]S_t=\underbrace{\bar S_t}_{\text{남긴 state}}+\underbrace{k_t(\beta_te_t)^\top}_{\substack{\text{key 방향에}\\[2pt]\text{오차만 기록}}}\\[9pt]y_t=\underbrace{S_t^\top q_t}_{\substack{\text{현재 query로}\\[2pt]\text{갱신 state를 읽기}}}\end{gathered}`}
            operations={[
              {
                expression: String.raw`\gamma_tS_{t-1}`,
                annotation: ["이전 association을", "retention gate만큼 보존"],
              },
              {
                expression: String.raw`v_t-\bar S_t^\top k_t`,
                annotation: [
                  "실제 value에서 이미 아는 값을 빼",
                  "중복 대신 prediction error 계산",
                ],
              },
              {
                expression: String.raw`k_t(\beta_te_t)^\top`,
                annotation: [
                  "오차의 크기를 조절한 뒤",
                  "현재 key 방향에만 다시 기록",
                ],
              },
              {
                expression: String.raw`S_t^\top q_t`,
                annotation: ["갱신이 끝난 state를", "현재 query 방향으로 읽음"],
              },
            ]}
            terms={DELTA_TERMS}
            assumptions={[
              "한 request·한 head만 본 직관식이며, 실제 tensor에는 batch와 여러 head가 있다.",
              "Reference path에는 q/k normalization, causal convolution과 output gate가 더 있다.",
              "이 식은 recurrent decode form이고, prefill은 같은 recurrence를 chunkwise parallel form으로 계산한다.",
            ]}
            interpretation="State shape은 context T가 늘어도 그대로다. 그 대가로 과거 token 원본이 남지 않아, exact UUID·needle retrieval에서는 explicit attention과 다른 trade-off가 생긴다."
            title="Delta update의 연산마다 있는 까닭"
          />
          <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
            <p>
              네 줄의 식을 작은 행렬 하나에 차례로 적용해 보면 어느 칸이 언제
              바뀌는지가 보인다. 마지막 장면에서는 오차 대신 value 전체를
              더하는 단순 누적과 견준다.
            </p>
          </div>
          <DeltaUpdateViz />
        </div>

        <div id="state-bytes" className="scroll-mt-20">
          <ExplainedFormula
            question="48개 DeltaNet core matrix는 request 하나에 몇 byte일까?"
            idea={
              <>
                Layer마다 state head가 48개, head마다 128×128 FP32 matrix가
                하나씩이니 layer·head·matrix의 두 축·원소 byte를 곱하면 된다.
              </>
            }
            formula={String.raw`M_\Delta=L_\Delta\times H_S\times d_k\times d_v\times B_S`}
            annotatedFormula={String.raw`\begin{aligned}
M_\Delta
 &=\underbrace{48}_{\Delta\text{ layers}}\times\underbrace{48}_{\text{state heads}}\\
 &\quad\times\underbrace{(128\times128)}_{\substack{\text{key 주소}\times\text{value 내용}\\\text{association matrix}}}\\
 &\quad\times\underbrace{4\ \mathrm{byte}}_{\text{FP32 state}}
 =\underbrace{144\ \mathrm{MiB}}_{\text{request당 core state}}
\end{aligned}`}
            mobileFormula={String.raw`\begin{gathered}M_\Delta =\underbrace{48}_{\Delta\text{ layers}}\times\underbrace{48}_{\text{state heads}}\\[9pt]\quad\times\underbrace{(128\times128)}_{\substack{\text{key 주소}\times\text{value 내용}\\[2pt]\text{association matrix}}}\\[9pt]\quad\times\underbrace{4\ \mathrm{byte}}_{\text{FP32 state}}\\[8pt]=\underbrace{144\ \mathrm{MiB}}_{\text{request당 core state}}\end{gathered}`}
            operations={[
              {
                expression: String.raw`48\times48`,
                annotation: [
                  "모든 DeltaNet layer에서",
                  "각 state head를 하나씩 예약",
                ],
              },
              {
                expression: String.raw`128\times128`,
                annotation: [
                  "key 주소와 value 내용을",
                  "2차원 association으로 결합",
                ],
              },
              {
                expression: String.raw`37{,}748{,}736\times4`,
                annotation: ["전체 core 원소 수에", "FP32 byte 폭을 적용"],
              },
            ]}
            terms={STATE_TERMS}
            assumptions={[
              "Hugging Face reference의 repeated head layout과 FP32 state가 기준이다.",
              "짧은 causal-convolution history는 따로 든다.",
              "Packed layout·TP partition·alignment에 따라 physical allocation은 달라질 수 있다.",
            ]}
            interpretation="4K든 262K든 core shape은 144 MiB로 같지만, active request가 열 개면 이 고정 state도 대략 열 배가 된다. O(1)은 context 길이 T를 두고 하는 말이지 연산 비용이 1이라는 뜻이 아니다."
            title="고정 recurrent state의 shape와 dtype"
          />
        </div>

        <div id="division-of-labor" className="scroll-mt-20 space-y-7">
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>DeltaNet은 키와 값의 관계를 상태에 압축한다</h3>
            <p className="leading-8">
              48개 state head는 각각 128×128 association matrix 하나만 붙들고
              있다. 새 token이 오면 그 위에 prediction error만 덧써 표현을
              고치는데, 눌러 담는 대상은 token 원본 하나하나가 아니라 key가
              가리키는 value의 연관 자체다.
            </p>
            <p className="leading-8">
              그래서 저장 방식부터 attention layer의 explicit token memory와
              갈린다. Explicit token memory는 token마다의 key와 value를 그대로
              늘어놓은 기록이다.
            </p>
            <p className="leading-8">
              역할 분담은 이 차이에서 나온다. Attention 16층은 그 기록을 남겨
              두므로 어떤 token이든 압축되지 않은 원본으로 다시 참조할 수 있다.
              다만 원본이 남아 있다는 것이지, 모델이 필요한 token을 늘
              골라낸다는 보장은 아니다.
            </p>
            <p className="leading-8">
              DeltaNet 48층은 compressed state로 문맥 대부분을 요약해 memory와
              연산을 아낀다. 한쪽은 정확한 조회를, 다른 쪽은 압축을 맡는 셈이고,
              두 state를 합쳐야 request 하나가 실제로 쓰는 memory가 된다.
            </p>
          </div>
          <TermBreakdown
            title="두 기억이 나눠 맡는 일"
            description="같은 request 안에서 서로 다른 실패 모드를 하나씩 떠맡는다."
            items={[
              {
                term: "Explicit token memory (attention)",
                description:
                  "Token마다의 key와 value를 그대로 남겨, 압축하지 않은 채 다시 조회하게 해 준다.",
                example: "16개 layer, context에 비례해 계속 자란다",
                boundary:
                  "정확하지만 context가 길어질수록 저장 비용과 조회 비용이 함께 는다.",
              },
              {
                term: "Compressed state memory (DeltaNet)",
                description:
                  "Key-value 연관을 128×128 matrix에 눌러 담아 request당 크기를 고정한다.",
                example: "48개 layer, 4K에서도 262K에서도 144 MiB",
                boundary:
                  "크기는 고정이지만, 연관 수가 matrix 용량을 넘으면 서로 다른 연관이 겹쳐 써질 수 있다.",
              },
            ]}
          />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-8">
              추론할 때의 memory는 두 state를 더한 값이다. Context 32K라면
              attention KV가 약 2 GiB이고 DeltaNet core state는 request마다
              144 MiB로 고정이니 합이 약 2.14 GiB다.
            </p>
            <p className="leading-8">
              262K까지 늘려도 DeltaNet 쪽은 그대로인데 attention KV만 16 GiB로
              자란다. 크기 규칙이 서로 다른 cache 여럿을 한 device 메모리에 함께
              앉히는 일반 원리는{" "}
              <Link to="/cs/ai/hybrid-kv-cache-allocation">
                hybrid KV-cache allocation
              </Link>
              에서 다룬다.
            </p>
          </div>
        </div>

        <div id="paper-gated-deltanet" className="scroll-mt-20">
          <CitationBlock
            source="Yang et al. · Gated Delta Networks"
            citeKey={3}
            href="https://arxiv.org/abs/2412.06464"
          >
            <p>
              <strong>문제:</strong> 고정 state의 효율은 유지하면서 associative recall과 parallel training 효율을 개선한다.
            </p>
            <p>
              <strong>핵심 기여:</strong> Adaptive forgetting gate와 delta update, hardware-efficient parallel algorithm과 hybrid 구성을 제시한다.
            </p>
            <p>
              <strong>전제:</strong> 논문의 model scale·data·benchmark·kernel과 recurrence 조건이다.
            </p>
            <p>
              <strong>근거 범위:</strong> Gating과 prediction-error correction의 method·평가 근거다.
            </p>
            <p>
              <strong>비주장:</strong> Qwen의 3:1 비율이 보편적 최적이라거나, fixed state가 모든 exact retrieval을 대신한다는 뜻은 아니다.
            </p>
          </CitationBlock>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            두 기억의 shape을 알았으니, prefill·decode가 이를 어떻게
            commit하고 native·extended context와 MTP rollback을 어떻게
            검증하는지는{" "}
            <Link to="/cs/ai/qwen36-hybrid-runtime">
              Qwen3.6 하이브리드 런타임
            </Link>
            에서 이어진다. 가중치와 GPU capacity를 계산하는 일반 절차는{" "}
            <Link to="/cs/ai/model-vram-budgeting">모델 VRAM 계산</Link>에
            있다.
          </p>
        </div>
      </section>
      <HybridSequenceMapReturn current="structure" />
    </article>
  );
}
