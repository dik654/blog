import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { Q36L_THREE_SHORT, Q36L_RELEASE_SHORT } from "./viz/sections.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import VramGridViz from "./viz/VramGridViz";
import ContextEnvelopeViz from "./viz/ContextEnvelopeViz";
import PartialRopeHeadViz from "./viz/PartialRopeHeadViz";
import {
  InferenceDeploymentMapReturn,
  InferenceDeploymentSeriesLocator,
} from "../shared/InferenceDeploymentSeriesLocator";

const ROPE_TERMS = [
  {
    symbol: String.raw`d_h`,
    name: "Attention head dimension",
    description: "Full-attention head 하나의 전체 width로, 256이다.",
  },
  {
    symbol: String.raw`\rho`,
    name: "Rotary 적용 비율",
    description:
      "Head 중 위치 회전을 적용하는 비율이다. config 값은 0.25다.",
  },
  {
    symbol: String.raw`d_{rope}`,
    name: "Rotary dimension",
    description: "실제로 위치 회전을 적용하는 64개 좌표다.",
  },
] as const;

const FLOOR_TERMS = [
  {
    symbol: String.raw`M_W`,
    name: "Mixed-FP8 weights",
    description:
      "공식 checkpoint의 FP8·BF16 tensor payload를 합치면 약 28.75 GiB다.",
  },
  {
    symbol: String.raw`M_{KV}`,
    name: "Attention KV",
    description: "262,144 token·BF16·batch 1에서 logical 16 GiB다.",
  },
  {
    symbol: String.raw`M_\Delta`,
    name: "Delta core state",
    description: "Request 하나가 갖는 FP32 recurrent matrix로 약 0.14 GiB다.",
  },
  {
    symbol: String.raw`M_{free}`,
    name: "미확정 여유",
    description:
      "Known floor를 빼고 남지만 workspace와 headroom이 서로 차지하려는 후보 공간이다.",
  },
] as const;

export default function ModernArticle() {
  return (
    <article className="space-y-16">
      <InferenceDeploymentSeriesLocator current="long-context" />
      <section id="overview" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>긴 문맥을 쓸 때는 위치와 메모리, 검색을 따로 확인한다</h2>
        </div>

        <ShortExplainer spec={Q36L_THREE_SHORT} />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Qwen3.6-27B가 긴 sequence를 처리하려면 <strong>위치를 표현</strong>하고,{" "}
            <strong>KV와 recurrent state를 메모리에 담고</strong>, 마지막 위치에서도{" "}
            <strong>필요한 정보를 실제로 찾아와야</strong> 한다. RoPE scaling은 첫 문제를,
            hybrid architecture는 두 번째 문제의 일부를 다룰 뿐이라 어느 쪽도 셋을 저절로 풀어 주지는 않는다.
          </p>
          <p className="leading-8">
            길이부터 둘로 갈린다. 공식 native 262,144 token이 있고, extended 1,010,000 token
            profile은 따로 있다. 먼저 partial multimodal RoPE가 어느 좌표에 위치를 넣는지,
            text·image·video가 같은 context budget을 어떻게 나눠 쓰는지 본 다음, 공식 mixed-FP8 가중치를
            48 GiB에 올리면 어떤 미지수가 남는지 따진다.
          </p>
        </div>

        <ContextEnvelopeViz />

        <p className="font-semibold">아래 답을 읽기 전에 세 가지를 먼저 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Head width 256의 25%에 RoPE를 적용하면 rotary dimension은 64일까?</li>
          <li>Text와 image·video token은 같은 context budget을 나눠 쓸까?</li>
          <li>최대 위치 설정을 1,010,000으로 키우면 끝 위치의 retrieval 품질도 자동으로 보장될까?</li>
        </ol>
        <p>답은 <strong>예, 예, 아니요</strong>다. 위치 표현, 메모리 수용, 실제 정보 회수는 서로 다른 조건이라서 release profile은 길이·modality·runtime별로 하나씩 검증해야 한다.</p>
        <ContentBoundary article="qwen36-long-context-deployment" />

        <TermBreakdown
          title="context support를 이루는 네 항목"
          items={[
            {
              term: "Context token",
              description:
                "Language backbone이 한 sequence position으로 처리하는 단위다.",
              example:
                "Text token과 vision encoder가 만든 visual token을 합쳐 T를 센다.",
              boundary: "원본 글자·pixel·video frame 수와 같지 않다.",
            },
            {
              term: "Native context",
              description:
                "공식 학습·평가 범위로 공개된 262,144 token profile이다.",
              example:
                "Text-only와 multimodal fixture를 같은 native budget 안에서 짠다.",
              boundary:
                "지원 길이라고 해서 모든 위치의 exact retrieval이 보장되지는 않는다.",
            },
            {
              term: "Extended context",
              description:
                "별도 scaling·runtime 설정으로 제시되는 1,010,000 token profile이다.",
              example:
                "Native와 같은 위치별 retrieval·latency·peak fixture로 다시 검증한다.",
              boundary:
                "max position 설정을 키운 것만으로 native 품질이 유지되지는 않는다.",
            },
            {
              term: "Release profile",
              description:
                "Model·runtime·dtype·입력 modality·length·quality threshold를 승인 단위 하나로 묶은 것이다.",
              example:
                "128K text profile과 262K video profile은 따로 승인한다.",
              boundary:
                "한 profile이 load됐다는 사실을 다른 GPU·kernel·modality로 넓히지 않는다.",
            },
          ]}
        />

      </section>

      <section id="position-modal" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>어텐션 헤드의 어느 칸에 위치 정보를 넣을까?</h2>
        </div>

        <PartialRopeHeadViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            RoPE는 query와 key의 일부 좌표를 위치에 따라 회전시켜, 상대 위치가 내적에 드러나게
            한다. Qwen3.6의 partial multimodal RoPE는 256차원인 full-attention head 가운데 25%,
            곧 64차원에만 rotary position을 적용하고 visual token에는 temporal·height·width 축을
            나눠 넣는다. 여기서 정해지는 것은 위치 표현의 폭일 뿐 memory 절감량이 아니다.
          </p>
        </div>

        <div id="partial-rope" className="scroll-mt-20">
          <ExplainedFormula
            question="Partial RoPE는 head의 몇 차원에 위치 회전을 적용할까?"
            idea={
              <>
                Head 전체 width에 config의 partial factor를 곱하면 rotary subspace가 나온다. 나머지
                좌표는 회전하지 않는 content feature로 남는다.
              </>
            }
            formula={String.raw`d_{rope}=\rho d_h=0.25\times256=64`}
            annotatedFormula={String.raw`\begin{aligned}
d_{rope}
 &=\underbrace{\rho}_{\substack{\text{위치 회전을 적용할}\\\text{head 비율 }0.25}}
  \times\underbrace{d_h}_{\substack{\text{Attention head의}\\\text{전체 폭 }256}}\\
 &=\underbrace{64}_{\text{rotary coordinates}},\qquad
 \underbrace{256-64=192}_{\text{회전하지 않는 coordinates}}
\end{aligned}`}
            mobileFormula={String.raw`\begin{gathered}d_{rope} =\underbrace{\rho}_{\substack{\text{위치 회전을 적용할}\\[2pt]\text{head 비율 }0.25}}\\[8pt]\times\underbrace{d_h}_{\substack{\text{Attention head의}\\[2pt]\text{전체 폭 }256}}\\[9pt]=\underbrace{64}_{\text{rotary coordinates}},\\[8pt]\underbrace{256-64=192}_{\text{회전하지 않는 coordinates}}\end{gathered}`}
            operations={[
              {
                expression: String.raw`0.25\times256`,
                annotation: [
                  "전체 head 폭에서",
                  "위치 회전을 맡을 좌표만 선택",
                ],
              },
              {
                expression: String.raw`256-64`,
                annotation: [
                  "position rotation 밖에 남는",
                  "content 좌표를 분리",
                ],
              },
            ]}
            terms={ROPE_TERMS}
            assumptions={[
              "공식 attention head dim 256과 partial_rotary_factor 0.25를 적용한다.",
              "Multimodal layout은 temporal·height·width axes를 추가로 나눈다.",
              "이 식이 구하는 것은 position width이며, context memory나 품질 계산이 아니다.",
            ]}
            interpretation="64 rotary dimensions와 hybrid cache가 푸는 문제는 서로 다르다. Rotary width만 보고 native 262K나 extended 1.01M의 retrieval 품질을 결론낼 수는 없다."
            title="Head width에서 위치 subspace를 고르는 연산"
          />
        </div>

        

        <TermBreakdown
          title="Text·image·video: budget은 같고 위치 축은 다르다"
          items={[
            {
              term: "Text position",
              description:
                "Tokenizer가 만든 sequence 순서를 한 축으로 전달한다.",
              example: "문장 token 30K는 T 가운데 30K를 쓴다.",
              boundary: "글자 30K가 token 30K라는 뜻은 아니다.",
            },
            {
              term: "Image position",
              description:
                "Vision patch의 세로·가로 위치를 visual token representation에 전달한다.",
              example:
                "Patch token 2K가 text 30K 사이에 interleave되면 T는 약 32K다.",
              boundary:
                "Raw pixel 수가 그대로 context token이 되지는 않는다.",
            },
            {
              term: "Video position",
              description: "시간 축과 각 frame의 공간 축을 함께 표현한다.",
              example:
                "Sampling·patch merge가 만든 visual token 수를 startup receipt에 남긴다.",
              boundary:
                "video는 길이(초)가 같아도 해상도·sampling 설정이 다르면 token budget이 다르다.",
            },
          ]}
        />

        <div id="paper-qwen36-model-context" className="scroll-mt-20">
          <CitationBlock
            source="Qwen · Qwen3.6-27B model card"
            citeKey={1}
            href="https://huggingface.co/Qwen/Qwen3.6-27B"
          >
            <p>
              <strong>문제:</strong> Native·extended context와 multimodal·MTP는 어디까지 공개됐는가.
            </p>
            <p>
              <strong>핵심 기여:</strong> Native 262,144와 별도 extended 1,010,000 token profile, image·video 입력을 명시한다.
            </p>
            <p>
              <strong>전제:</strong> 확인한 공식 repository revision과 model card 기준이다.
            </p>
            <p>
              <strong>근거 범위:</strong> 공개된 context·modality support claim까지다.
            </p>
            <p>
              <strong>비주장:</strong> Target runtime의 위치별 retrieval·latency·peak memory는 보장하지 않는다.
            </p>
          </CitationBlock>
        </div>

        <div id="paper-transformers-qwen35-context" className="scroll-mt-20">
          <CitationBlock
            source="Hugging Face Transformers · Qwen3.5/Qwen3.6 reference"
            citeKey={2}
            type="code"
            href="https://huggingface.co/docs/transformers/model_doc/qwen3_5"
          >
            <p>
              <strong>문제:</strong> Hybrid·multimodal checkpoint의 position layout과 cache를 실제 API로 어떻게 실행하는가.
            </p>
            <p>
              <strong>핵심 기여:</strong> Layer dispatch, kernel fallback, multimodal RoPE와 cache reference path를 문서로 남긴다.
            </p>
            <p>
              <strong>전제:</strong> Transformers·optional kernel·GPU·dtype revision을 함께 고정한다.
            </p>
            <p>
              <strong>근거 범위:</strong> Reference implementation과 지원 API의 경계까지다.
            </p>
            <p>
              <strong>비주장:</strong> Reference fallback의 성능은 production throughput을 대표하지 않는다.
            </p>
          </CitationBlock>
        </div>
      </section>

      <section id="memory-profile" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>48 GiB에 가중치를 넣으면 얼마나 남을까?</h2>
        </div>

        <VramGridViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            Qwen3.6 공식 BF16(숫자당 2byte) payload는 51.75 GiB라서 48 GiB 한 장에는 KV를 따지기도
            전에 들어가지 않는다. 공식 mixed-FP8 payload라면 약 28.75 GiB다. 가중치 byte와
            GB와 GiB로 용량을 계산하는 방법은{" "}
            <Link to="/cs/ai/model-vram-budgeting">모델 VRAM 계산</Link>에서 다룬다.
          </p>
        </div>

        <div id="qwen-known-floor" className="scroll-mt-20">
          <ExplainedFormula
            question="Mixed-FP8 Qwen에 262K BF16 KV를 얹으면 48 GiB에 정말 들어간다고 말할 수 있을까?"
            idea={
              <>
                Shape만으로 확정할 수 있는 weight·KV·Delta core를 먼저 더한다. capacity에서 그만큼을
                뺀 나머지는 workspace가 들어갈 후보 공간으로만 읽는다.
              </>
            }
            formula={String.raw`M_{known}=M_W+M_{KV}+M_\Delta,\quad M_{free}=48-M_{known}`}
            annotatedFormula={String.raw`\begin{aligned}
M_{known}(262K)
 &=\underbrace{28.75}_{\text{mixed-FP8 weights}}
  +\underbrace{16.00}_{\substack{\text{BF16 Attention KV}\\262{,}144\text{ tokens}}}
  +\underbrace{0.14}_{\text{Delta core state}}\\
 &=\underbrace{44.89\ \mathrm{GiB}}_{\text{shape로 계산한 known floor}}\\
M_{free}
 &=\underbrace{48.00}_{\text{device capacity}}
  -\underbrace{44.89}_{\text{known floor}}
  =\underbrace{3.11\ \mathrm{GiB}}_{\substack{\text{workspace가 경쟁할}\\\text{미확정 후보 공간}}}
\end{aligned}`}
            mobileFormula={String.raw`\begin{gathered}M_{known}(262K) =\underbrace{28.75}_{\substack{\text{mixed-FP8}\\[2pt]\text{weights}}}\\[8pt]{}+\underbrace{16.00}_{\substack{\text{BF16 Attention KV}\\[2pt]262{,}144\text{ tokens}}}\\[8pt]{}+\underbrace{0.14}_{\text{Delta core state}}\\[9pt]=\underbrace{44.89\ \mathrm{GiB}}_{\substack{\text{shape로 계산한}\\[2pt]\text{known floor}}}\\[9pt]M_{free} =\underbrace{48.00}_{\substack{\text{device}\\[2pt]\text{capacity}}} -\underbrace{44.89}_{\text{known floor}}\\[8pt]=\underbrace{3.11\ \mathrm{GiB}}_{\substack{\text{workspace가 경쟁할}\\[2pt]\text{미확정 후보 공간}}}\end{gathered}`}
            operations={[
              {
                expression: String.raw`28.75+16.00+0.14`,
                annotation: [
                  "weight·길이 비례 KV·고정 state를",
                  "같은 GiB 단위로 먼저 합산",
                ],
              },
              {
                expression: String.raw`48.00-44.89`,
                annotation: [
                  "device capacity에서 known floor를 빼",
                  "아직 설명되지 않은 memory의 최대 칸을 계산",
                ],
              },
              {
                expression: String.raw`3.11\ \mathrm{GiB}`,
                annotation: [
                  "CUDA graph·temporary·allocator·vision이",
                  "모두 경쟁하는 얇은 여유로 해석",
                ],
              },
            ]}
            terms={FLOOR_TERMS}
            assumptions={[
              "Batch 1·request 1, official mixed-FP8 weights와 BF16 logical KV를 가정한다.",
              "Convolution state, CUDA graph, workspace, allocator padding, vision activation과 headroom은 known floor 밖이다.",
              "FP8 weight checkpoint를 쓴다고 KV dtype이 저절로 FP8이 되지는 않는다.",
            ]}
            interpretation="44.89 GiB가 48 GiB보다 작다고 해서 262K admission이 안전하다는 증거는 아니다. 128K known floor는 약 36.89 GiB라 여유가 더 크지만, 둘 다 actual engine peak와 quality fixture를 보고 승인해야 한다."
            title="Known floor와 아직 모르는 runtime memory"
          />
        </div>

        <div id="paper-qwen36-weights-context"
          className="scroll-mt-20 space-y-5"
        >
          <CitationBlock
            source="Qwen3.6-27B · official BF16 safetensors index"
            citeKey={3}
            type="code"
            href="https://huggingface.co/Qwen/Qwen3.6-27B/blob/main/model.safetensors.index.json"
          >
            <p>
              <strong>문제:</strong> 27B라는 이름은 실제 BF16 tensor payload로 얼마인가.
            </p>
            <p>
              <strong>핵심 기여:</strong> total_size 55,562,855,904 bytes가 있어 51.75 GiB floor를 검산할 수 있다.
            </p>
            <p>
              <strong>전제:</strong> 해당 official BF16 checkpoint revision 기준이다.
            </p>
            <p>
              <strong>근거 범위:</strong> Weight payload의 하한까지다.
            </p>
            <p>
              <strong>비주장:</strong> KV·activation·runtime peak는 포함하지 않는다.
            </p>
          </CitationBlock>
          <CitationBlock
            source="Qwen · Qwen3.6-27B-FP8 official checkpoint"
            citeKey={4}
            type="code"
            href="https://huggingface.co/Qwen/Qwen3.6-27B-FP8/tree/main"
          >
            <p>
              <strong>문제:</strong> FP8이라는 label과 실제 mixed-dtype payload는 어떻게 다른가.
            </p>
            <p>
              <strong>핵심 기여:</strong> 약 24.699B FP8·3.084B BF16이라는 parameter 구성을 공개한다.
            </p>
            <p>
              <strong>전제:</strong> Official conversion revision과 지원 runtime을 전제한다.
            </p>
            <p>
              <strong>근거 범위:</strong> Mixed-precision weight floor까지다.
            </p>
            <p>
              <strong>비주장:</strong> KV도 FP8이라거나 48 GiB에서 262K가 자동 승인된다는 뜻은 아니다.
            </p>
          </CitationBlock>
        </div>
      </section>

      <section id="release-check" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>지원할 문맥 길이를 정하는 네 가지 기록</h2>
        </div>
        <ShortExplainer spec={Q36L_RELEASE_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            설정에 적힌 max length 한 줄로는 배포를 승인할 수 없다. 지원 길이는 architecture·memory·kernel·quality
            receipt 네 가지를 남기고 그것이 같은 배포를 가리키는지 맞춘 뒤에 승인한다.
          </p>
        </div>
        <TermBreakdown
          title="네 receipt에 담는 것"
          items={[
            {
              term: "Architecture receipt",
              description:
                "Model·config revision, layer pattern, RoPE·vision fields와 input tokenization을 기록한다.",
              example:
                "Text-only와 vision-enabled build가 같은 artifact인지 대조한다.",
              boundary:
                "모델명이 같은 conversion이라고 geometry까지 같다고 가정하지 않는다.",
            },
            {
              term: "Memory receipt",
              description:
                "Dtype별 weights, KV, recurrent·convolution state, CUDA graph와 peak/reserved를 나눠 적는다.",
              example: "128K logical floor와 warmup peak의 차이를 기록한다.",
              boundary: "nvidia-smi가 한 시점에 보여 준 값을 KV 비용이라고 부르지 않는다.",
            },
            {
              term: "Kernel receipt",
              description:
                "Prefill·decode의 attention backend와 Delta fast/fallback kernel을 기록한다.",
              example: "같은 fixture에서 TTFT·tokens/s·peak를 비교한다.",
              boundary:
                "Layer microbenchmark 결과를 end-to-end speedup으로 넓히지 않는다.",
            },
            {
              term: "Quality·rollback receipt",
              description:
                "Native/extended, text/multimodal, 위치별 retrieval과 MTP on/off를 같은 dataset에서 비교한다.",
              example:
                "Threshold에 못 미치면 native length·non-MTP profile로 되돌린다.",
              boundary:
                "Load에 성공하는 것과 필요한 정보를 정확히 회수하는 것은 다른 능력이다.",
            },
          ]}
        />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            Cache commit 자체는{" "}
            <Link to="/cs/ai/qwen36-hybrid-runtime">
              Qwen3.6 하이브리드 런타임
            </Link>
            이, 일반적인 GPU admission과 기동 로그는{" "}
            <Link to="/cs/ai/model-vram-budgeting">모델 VRAM 계산</Link>이 더 깊게 다룬다.
          </p>
        </div>
      </section>
      <InferenceDeploymentMapReturn current="long-context" />
    </article>
  );
}
