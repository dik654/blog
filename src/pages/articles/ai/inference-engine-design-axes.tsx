import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import ShortExplainer from "@/components/viz/ShortExplainer";
import InferenceEngineDesignAxesViz from "./inference-engine-design-axes/viz/InferenceEngineDesignAxesViz";
import KvUnitTailViz from "./inference-engine-design-axes/viz/KvUnitTailViz";
import PrefixReuseUnitViz from "./inference-engine-design-axes/viz/PrefixReuseUnitViz";
import OverlapStepViz from "./inference-engine-design-axes/viz/OverlapStepViz";
import KvLayerLayoutViz from "./inference-engine-design-axes/viz/KvLayerLayoutViz";
import {
  BLACK_BOX_HEAD_SHORT,
  CHOICE_HEAD_SHORT,
  KERNELS_HEAD_SHORT,
  NAMES_HEAD_SHORT,
  RESERVATION_HEAD_SHORT,
  REVIEW_HEAD_SHORT,
  SMALL_CASE_HEAD_SHORT,
} from "./inference-engine-design-axes/viz/sectionHeads.shorts";
import { codeRefs } from "./inference-engine-design-axes/codeRefs";
import { engineTrees } from "./inference-engine-design-axes/fileTree";
import { ExecutionKernelMapReturn, ExecutionKernelSeriesLocator } from "./shared/ExecutionKernelSeriesLocator";

const prose = "prose prose-neutral max-w-none dark:prose-invert";

export default function InferenceEngineDesignAxesArticle() {
  const sidebar = useCodeSidebar();
  const code = (key: string, label: string) => (
    <CodeViewButton label={label} onClick={() => sidebar.open(key, codeRefs[key])} />
  );

  return (
    <>
      <ExecutionKernelSeriesLocator current="comparison" />
      <div className="space-y-16">
        <section id="overview" data-teach-level="S" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">1. 같은 요청인데 받는 수는 3개에서 19개까지</h2>
          <InferenceEngineDesignAxesViz />
          <div className={prose}>
            <p>
              vLLM, TensorRT-LLM, SGLang, llama.cpp는 모두 같은 모델을 읽어 같은 attention 식을 계산한다. 그런데 4,096 token짜리 KV 공간에 같은
              요청을 넣으면 처음에 받아들이는 수가 TensorRT-LLM과 SGLang은 3개, vLLM은 19개, llama.cpp는 4개로 갈린다. 계산 속도가 같아도 이 차이가 처리량과 대기 시간을 바꾼다.
            </p>
            <p>
              답부터 말하면, 오래 가는 차이는 kernel의 이름보다 다섯 가지 결정에서 나온다. KV를 몇 token 단위로 자를까? 아직 만들지 않은 출력은 얼마나
              미리 떼어 둘까? 재사용할 기록은 무엇으로 찾고, CPU의 준비 일은 GPU 계산과 겹칠까? 마지막은 attention kernel을 직접 갖느냐 빌려 쓰느냐다.
            </p>
            <p>
              엔진마다의 속사정은 <Link to="/cs/ai/vllm-paged-attention">vLLM PagedAttention</Link>,{" "}
              <Link to="/cs/ai/tensorrt-llm-kv-cache-and-kernels">TensorRT-LLM</Link>, <Link to="/cs/ai/sglang-runtime-anatomy">SGLang</Link>,{" "}
              <Link to="/cs/ai/llama-cpp-local-inference">llama.cpp</Link> 글에서 따로 파고든다. 여기서는 한 요청을 네 엔진에 똑같이 넣어 다섯 결정을 같은 눈금으로
              견주고, 언제 어느 결정이 중요한지까지 가 본다.
            </p>
          </div>
        </section>

        <section id="black-box" data-teach-level="B" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">2. 네 엔진에 공통인 세 부품: 고르기, 저장, 계산</h2>
          <ShortExplainer spec={BLACK_BOX_HEAD_SHORT} />
          <div className={prose}>
            <p>
              엔진을 상자 하나로 보면 요청의 token 열과 출력 상한이 들어가고, 다음 token이 한 step에 하나씩 나온다. 바깥 약속은 네 엔진이 같다.
              안에는 이번 step에 계산할 요청을 고르는 scheduler, 각 요청의 K·V를 어디에 두고 언제 버릴지 정하는 KV 관리자, 행렬곱과 attention을 실제로 돌리는
              실행기가 들어 있다.
            </p>
            <p>
              다섯 결정은 이 세 부품에 나뉘어 있다. 저장 단위와 재사용 색인은 KV 관리자가, 출력 예약과 CPU 겹치기는 scheduler가, kernel 선택은
              실행기가 맡는다. 어느 엔진에 들어가든 요청은 같은 세 부품을 지나니, 요청 하나로 비교할 수 있는 셈이다.
            </p>
          </div>
        </section>

        <section id="small-case" data-teach-level="0" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">3. 입력 200, 상한 1,000, 실제 300인 요청과 4,096칸</h2>
          <ShortExplainer spec={SMALL_CASE_HEAD_SHORT} />
          <div className={prose}>
            <p>
              이 요청은 입력이 200 token이고 출력 상한을 1,000으로 달라고 하지만, 실제로는 300 token에서 끝난다. 엔진은 요청을 받는 순간에 이
              300을 알 길이 없다. 끝까지 가면 KV에는 200 + 300 = 500 token이 쌓인다. (가정)
            </p>
            <p>
              모델은 Llama 3 8B 모양으로 둔다. 층 32개, KV head 8개, head 크기 128에 숫자당 2byte인 BF16이면 token 하나의 KV가 128 KiB, 층 하나만 보면 4 KiB다.
              곱셈을 하나씩 푸는 장부는 4절에 두었고, 일반적인 계산법은 <Link to="/cs/ai/kv-cache-fundamentals">KV cache 기초</Link>에 있다.
            </p>
            <p>
              KV 공간은 4,096 token, 512 MiB로 작게 잡는데, 수가 작아야 엔진별 차이를 손으로 셀 수 있기 때문이다. 같은 요청 여러 개가 줄을 서 있고
              모두 같은 속도로 한 token씩 자란다고 하자. 실제 엔진이 따로 두는 한 step의 token 예산과 동시 요청 상한은 빼고 KV 공간만 센다. (가정)
            </p>
          </div>
        </section>

        <section id="kv-unit" data-teach-level="1" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">4. 저장 단위의 빈칸은 요청당 많아야 한 단위다</h2>
          <KvUnitTailViz />
          <div className={prose}>
            <p>
              첫 결정은 KV 자리를 몇 token씩 묶어 나누느냐다. 기본값을 보면 vLLM은 16 token, TensorRT-LLM은 32 token이 한 묶음이다.
              SGLang은 한 token이 한 칸이고, llama.cpp는 묶음 없이 cell 배열에 token을 하나씩 적는다. 500 token 요청을 넣으면 묶음을 쓰는 쪽은 마지막 묶음에
              빈칸이 남는다.
            </p>
            <p>
              vLLM은 500 ÷ 16을 올려 32 block, 512칸을 잡으니 12칸이 빈다. TensorRT-LLM도 500 ÷ 32를 올리면 16 block, 512칸이어서 똑같이 12칸이다.
              SGLang의 빈칸은 0이다. llama.cpp도 저장은 500 cell이지만 attention이 읽는 범위를 256 단위로 올려 512칸을 읽고, 남는 12칸은 mask로 지운다.
            </p>
            <p>
              요청 하나의 빈칸은 많아야 단위에서 1칸 모자란 만큼이라, 16칸 단위든 32칸 단위든 한 단위를 넘지 않는다. 500 token 중 12칸이면 2.4%로,
              다음 절에서 볼 출력 예약의 차이보다 훨씬 작다. 단위가 정말 중요해지는 곳은 빈칸보다 같은 앞부분을 몇 칸씩 다시 쓰느냐인데, 7절에서 다룬다.
            </p>
          </div>
          <CalculationWalkthrough
            title="500 token 요청의 저장 단위별 장부"
            question="같은 500 token이 엔진마다 몇 칸을 잡고 몇 칸을 비울까?"
            scope="요청 하나만 센다. prefix 공유와 출력 예약은 넣지 않았고, llama.cpp는 이 요청만 cell 0부터 쓴 경우다."
            steps={[
              { label: "token 하나의 KV", expression: "32층 × 8 head × 128 × 2(K·V) × 2 byte", result: "131,072 byte = 128 KiB", reason: "층마다 KV head 8개가 128개 값을 K와 V로 한 벌씩 BF16으로 저장한다. 층 하나는 4 KiB다." },
              { label: "vLLM 16칸", expression: "⌈500 ÷ 16⌉ × 16", result: "32 block = 512칸", reason: "마지막 block에 500 − 496 = 4 token만 들어가서 12칸이 빈다." },
              { label: "TensorRT-LLM 32칸", expression: "⌈500 ÷ 32⌉ × 32", result: "16 block = 512칸", reason: "마지막 block에 500 − 480 = 20 token이 들어가니 여기서도 12칸이 남는다." },
              { label: "SGLang 1칸", expression: "500 × 1", result: "500칸", reason: "page 크기 기본값이 1이라 빈칸이 생기지 않는다." },
              { label: "llama.cpp 읽는 범위", expression: "256 × ⌈500 ÷ 256⌉", result: "512칸 읽기", reason: "저장은 500 cell이지만 attention이 읽는 앞쪽 범위는 256 단위로 올라간다." },
              { label: "빈칸의 무게", expression: "12 ÷ 500", result: "2.4%", reason: "요청당 많아야 단위 하나라 길이가 길수록 비율이 줄어든다." },
            ]}
            conclusion="저장 단위의 낭비는 요청당 최대 한 단위이고, 500 token 요청에서는 그 몫이 2.4%다."
            caveats={["vLLM과 TensorRT-LLM의 block 크기는 설정으로 바꿀 수 있다.", "llama.cpp의 읽는 범위는 여러 대화가 cell을 나눠 쓰면 더 넓어진다."]}
          />
          <KvLayerLayoutViz />
          <div className={prose}>
            <p>
              똑같이 512칸이어도 층을 담는 방식은 다르다. TensorRT-LLM의 block 하나는 32개 층의 K·V를 모두 담아 32 token × 128 KiB = 4 MiB가 한 덩어리다.
              vLLM은 block 번호를 모든 층이 함께 쓰되 저장은 층마다 따로 된 tensor에 하므로, 같은 32 token을 host로 옮기면 block 2개 × 층 32개 = 64번의 64 KiB
              복사가 된다.
            </p>
            <p>
              이 차이는 KV를 다른 장치로 옮길 때 드러나며,{" "}
              <Link to="/cs/ai/tensorrt-llm-kv-cache-and-kernels#pool-layout">TensorRT-LLM 글의 9절</Link>이 같은 계산을 80개 층으로 한다.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {code("vllm-block-size", "vLLM block 기본값 16")}
            {code("llama-n-kv", "llama.cpp가 읽는 cell 범위")}
          </div>
        </section>

        <section id="reservation" data-teach-level="2" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">5. 아직 만들지 않은 출력을 얼마나 떼어 둘까</h2>
          <ShortExplainer spec={RESERVATION_HEAD_SHORT} />
          <div className={prose}>
            <p>
              받는 수를 크게 가르는 것은 두 번째 결정이다. 엔진은 요청이 300에서 멈출지 1,000까지 갈지 모른 채 받아야 한다. 출력 상한만큼 미리 떼어
              두면 나중에 자리가 모자랄 일은 없어도 쓰지 않을 칸까지 잡는다. 조금만 떼면 많이 받는 대신, 요청들이 자라다 자리가 모자라면 누군가를 내보내야 한다.
            </p>
            <p>
              TensorRT-LLM의 기본 정책은 입력과 출력 상한을 더한 1,200 token을, 요청을 받을 때 32칸 block 38개(1,216칸)로 떼어 둔다. 4,096칸에 3개가
              들어가면 넷째는 기다려야 하는 셈이다. 세 요청이 끝까지 실제로 쓰는 것은 1,500칸이라, 잡아 둔 3,648칸의 41%에 그친다.
            </p>
            <p>
              vLLM은 이번 step에 쓸 칸만 받는다. 입력 200이 16칸 block 13개, 208칸이니 19개가 들어간다. 그러다 500 token까지 자라면 하나에 block 32개가
              필요해 8개만 남고, 나머지 11개는 KV를 비우고 대기열로 돌아간다. 돌아간 요청은 나중에 그때까지의 입력과 출력을 다시 계산해야 한다.
            </p>
            <p>
              SGLang은 그 중간이다. 새 요청은 입력 200과 상한 1,000에 page 한 칸을 더한 1,201칸으로 세어 첫 판정에서 3개를 받는다. 이미 돌고 있는 요청은
              남은 출력에 0.7에서 시작해 내려가는 비율을 곱해 세므로, 몇 step 뒤에는 넷째가 들어온다. 계산이 빗나가 자리가 모자라면 출력이 가장 적은 요청부터
              되돌린다.
            </p>
            <p>
              llama.cpp 서버는 요청을 slot 단위로 받는다. -np 4로 slot 4개를 두고 KV를 slot마다 나누면 slot 하나가 1,024칸을 고정으로 가진다. 요청이 자기
              slot 안에서만 자라니 4개가 돌고 다섯째는 빈 slot을 기다린다. 자리가 모자라도 다른 대화의 cell을 빼앗지는 않는다.
            </p>
          </div>
          <CalculationWalkthrough
            title="4,096칸 pool에서 받는 요청 수"
            question="입력 200, 상한 1,000인 요청을 엔진마다 몇 개 받을까?"
            scope="KV 공간만 센다. 한 step token 예산·동시 요청 상한·prefix 공유는 넣지 않았다. SGLang은 첫 판정만 센다."
            steps={[
              { label: "TensorRT-LLM 기본", expression: "⌈1,200 ÷ 32⌉ = 38 block, ⌊128 ÷ 38⌋", result: "3개", reason: "4,096칸은 32칸 block 128개이고, 요청마다 끝까지 쓸 38개를 떼어 둔다." },
              { label: "SGLang 첫 판정", expression: "200 + 1,000 + 1 = 1,201, ⌊4,096 ÷ 1,201⌋", result: "3개", reason: "새 요청은 출력 상한 전체를 세고, 비율은 실행 중 요청에만 곱한다." },
              { label: "vLLM 받을 때", expression: "⌈200 ÷ 16⌉ = 13 block, ⌊256 ÷ 13⌋", result: "19개", reason: "4,096칸은 16칸 block 256개이고, 입력에 필요한 block만 센다." },
              { label: "vLLM 500 token 때", expression: "⌈500 ÷ 16⌉ = 32 block, ⌊256 ÷ 32⌋", result: "8개, 11개 선점", reason: "출력이 자라며 block을 더 받다가 모자라면 마지막에 들어온 요청부터 내보낸다." },
              { label: "llama.cpp -np 4", expression: "4,096 ÷ 4 = 1,024칸 slot", result: "4개", reason: "받는 수는 slot 수가 정하고, 요청은 slot 안의 1,024칸에서 자란다." },
            ]}
            conclusion="끝까지 예약하면 3개를 받고 칸이 남으며, 필요한 만큼만 받으면 19개를 받았다가 11개를 다시 계산한다."
            caveats={["vLLM이 19개를 한 step에 모두 계산하는지는 token 예산이 따로 정한다.", "SGLang과 TensorRT-LLM의 다른 정책 값을 바꾸면 수가 달라진다."]}
          />
          <div className={prose}>
            <p>
              어느 쪽이 좋다고 잘라 말할 수는 없다. 출력이 상한 가까이까지 고르게 나오는 작업이라면 끝까지 예약해도 빈칸이 적고 다시 계산할 일이 없다.
              상한보다 훨씬 일찍 끝나는 대화가 많다면 필요한 만큼만 받는 쪽이 더 많은 요청을 동시에 돌린다. 선점과 재계산의 비용은{" "}
              <Link to="/cs/ai/serving-memory-admission-and-preemption#recovery-cost">메모리 수용과 선점</Link>에서 따진다.
            </p>
          </div>
        </section>

        <section id="names" data-teach-level="3" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">6. 다섯 결정을 엔진에서는 뭐라고 부를까</h2>
          <ShortExplainer spec={NAMES_HEAD_SHORT} />
          <div className={prose}>
            <p>
              4절에서 묶음이라 부른 것은 vLLM과 TensorRT-LLM에서 block, SGLang에서 page, llama.cpp에서 cell이다. 크기 설정의 이름은 차례로
              block_size, tokens_per_block, page_size다. llama.cpp에는 묶음 설정이 없고, 대신 KV를 slot마다 나눌지 하나로 둘지 정하는 kv-unified 설정이 있다.
            </p>
            <p>
              5절의 출력 예약에도 이름이 붙어 있다. TensorRT-LLM의 끝까지 예약하는 기본 정책은 GUARANTEED_NO_EVICT, 한 step씩 받고 모자라면 멈춰
              세우는 다른 정책은 MAX_UTILIZATION이다. vLLM이 요청을 비우고 나중에 다시 계산하는 것은 recompute preemption이고, SGLang의 비율은
              new_token_ratio, 되돌리기는 retract라고 부른다.
            </p>
            <p>
              남은 세 결정도 마찬가지다. 같은 앞부분의 KV를 찾는 기능은 prefix caching, CPU가 다음 batch를 고르는 동안 GPU가 앞 batch를
              계산하게 하는 방식은 overlap scheduling, attention을 실제로 계산하는 구현은 backend다.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {code("trt-defaults", "TensorRT-LLM 기본 정책·block 크기·backend")}
            {code("sglang-ratio", "SGLang 출력 비율 기본값")}
          </div>
        </section>

        <section id="reuse" data-teach-level="4" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">7. 같은 system prompt 1,000 token, 얼마나 다시 쓸까</h2>
          <PrefixReuseUnitViz />
          <div className={prose}>
            <p>
              이번에는 두 요청이 같은 system prompt 1,000 token으로 시작한다고 하자. 첫 요청이 끝난 뒤 둘째가 오면, 앞 1,000 token의 KV를 다시 계산하지
              않고 가져올 수 있다. 몇 token을 가져오느냐는 저장 단위와 찾는 구조가 정한다. (가정)
            </p>
            <p>
              vLLM은 꽉 찬 block마다 앞 block까지 포함한 hash를 만들어 찾는다. 1,000 ÷ 16을 내리면 block 62개, 992 token을 가져오고 남은 8 token은
              다시 계산한다. TensorRT-LLM은 32칸 block을 radix tree에 매달아 찾는데, 마지막 block이 일부만 같아도 그 부분을 복사해 이어 쓴다. 31 block의
              992 token에 8 token을 더해 1,000을 가져올 수 있다.
            </p>
            <p>
              SGLang은 한 칸이 token 하나라 radix tree에서 1,000 token을 그대로 찾는다. llama.cpp 서버는 기본으로 켜진 cache_prompt가 같은 slot의
              직전 prompt와 새 prompt의 공통 앞부분을 비교한다. 같은 slot으로 가면 1,000을 가져오지만, 다른 slot으로 가면 그 slot에 남은 기록하고만
              비교한다.
            </p>
            <p>
              찾은 기록을 언제 버리는지도 다르다. vLLM은 참조가 끝난 block을 오래된 순으로 내보낸다. TensorRT-LLM은 0~100 우선순위를 먼저 보고 같은
              순위 안에서 오래된 것을 내보내며, host memory로 옮겨 둘 수도 있다. 자세한 규칙은{" "}
              <Link to="/cs/ai/prefix-caching-radix-attention">prefix caching</Link>과{" "}
              <Link to="/cs/ai/tensorrt-llm-kv-cache-and-kernels#retention">TensorRT-LLM 우선순위</Link>에 있다.
            </p>
          </div>
          <div id="paper-llama-server" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="llama.cpp · tools/server/README.md (commit 091b6a7)" citeKey={1} href="https://github.com/ggml-org/llama.cpp/blob/091b6a7fc561b78da90a0ed2d524ec995458c657/tools/server/README.md">
              <q>Re-use KV cache from a previous request if possible.</q> 같은 항목은 cache_prompt의 기본값을 true로 적는다. 다른 항목에는 요청 prompt가 slot의
              prompt와 얼마나 같아야 그 slot을 쓸지 정하는 --slot-prompt-similarity의 기본값이 0.10으로 나온다.
            </CitationBlock>
          </div>
        </section>

        <section id="overlap" data-teach-level="5" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">8. 세 엔진의 CPU 준비는 GPU 계산 뒤에 숨고 결과는 한 step 늦다</h2>
          <OverlapStepViz />
          <div className={prose}>
            <p>
              한 step마다 CPU는 끝난 요청을 확인하고, 다음 batch를 고르고, 입력 tensor를 만든다. 이 일을 GPU 계산이 끝난 뒤에 하면 그동안 GPU가 논다.
              SGLang의 overlap loop는 scheduler.py 1975행 이후에서 이번 batch를 GPU에 넣은 다음 앞 batch의 결과를 처리한다. 결과는 한 step 늦게 읽힌다.
            </p>
            <p>
              vLLM도 config/vllm.py 1095–1143행에서 맞지 않는 옵션이 없으면 비동기 scheduling을 기본으로 켠다. 끄는 것은 pooling 모델, 일부
              speculative decoding, 지원하지 않는 분산 실행기일 때뿐이다. TensorRT-LLM의 overlap scheduler 역시 문서상 기본으로 켜져 있고, 그 대가로
              decoding step 하나가 더 생긴다고 적혀 있다.
            </p>
            <p>
              그러니 이 결정은 세 엔진 사이에 차이를 만들지 않는다. 갈리는 것은 한 step 늦게 읽는 결과를 어떻게 처리하느냐인데, 끝 token이 나온 요청을
              한 step 늦게 알아채 token 하나를 더 계산하는 경로가 그 예다. SGLang 쪽 세부는{" "}
              <Link to="/cs/ai/sglang-runtime-anatomy#overlap-edges">SGLang 글의 13절</Link>에 있다. llama.cpp 서버의 loop는 이 글에서 따로 확인하지 않았다.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {code("sglang-overlap", "SGLang overlap loop")}
            {code("vllm-async", "vLLM 비동기 scheduling 기본값")}
          </div>
          <div className="not-prose my-8">
            <CitationBlock source="TensorRT-LLM · Overlap Scheduler (commit 681cff1 docs/source/features)" citeKey={2} href="https://github.com/NVIDIA/TensorRT-LLM/blob/681cff123b96e0a8fd52d977366a62677de7ae08/docs/source/features/overlap-scheduler.md">
              <q>The optimization introduces one extra decoding step but significantly improves throughput.</q> 같은 문서는 기본값이 켜짐이고
              disable_overlap_scheduler로 끌 수 있다고 적으며, SGLang v0.4의 zero-overhead scheduler 글을 참고로 든다.
            </CitationBlock>
          </div>
        </section>

        <section id="kernels" data-teach-level="6" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">9. 서로 빌려 쓰는 attention kernel</h2>
          <ShortExplainer spec={KERNELS_HEAD_SHORT} />
          <div className={prose}>
            <p>
              다섯째 결정은 attention을 누가 구현하느냐다. TensorRT-LLM은 attention 앞의 bias·RoPE·KV 쓰기·양자화를 한 kernel로 합치고, 생성 단계에는
              KV head 하나를 query head 8개가 함께 읽는 XQA kernel을 쓴다. 바이트 계산은{" "}
              <Link to="/cs/ai/tensorrt-llm-kv-cache-and-kernels#xqa">TensorRT-LLM 글의 13절</Link>에서 볼 수 있다.
            </p>
            <p>
              vLLM은 바깥 구현 가운데서 고른다. platforms/cuda.py 143–159행을 보면 Blackwell(SM100)에서는 FlashInfer가 먼저이고 다른 GPU에서는
              FlashAttention이 먼저다. 그 주석은 SM100에서 FlashInfer를 통해 TRTLLM causal attention을 쓴다고 적는다. Blackwell의 vLLM은 TensorRT-LLM 쪽
              kernel을 빌려 쓰는 셈이다.
            </p>
            <p>
              SGLang도 fa3·flashinfer·triton·trtllm_mha 등을 고를 수 있고, TensorRT-LLM도 FlashInfer backend를 지원한다. llama.cpp는 다른 길을
              간다. ggml이 CPU·CUDA·Metal마다 자기 kernel을 두고, 가중치를 GGUF 블록 양자화 그대로 둔 채 정수 내적으로 곱한다. 데이터센터 kernel을 빌리기보다
              작은 기기의 메모리에 맞추는 쪽을 택했다.
            </p>
            <p>
              같은 GPU에서 kernel 성능을 견주려면 엔진 이름보다 실제로 고른 backend부터 맞춰야 하는 이유다. backend가 같아지면 남는 차이는 4~8절의
              정책이다. backend를 고르는 실제 과정은 <Link to="/cs/ai/attention-kernel-anatomy-and-backends#backend-source">attention kernel 해부</Link>에서
              따라간다.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">{code("vllm-backend-priority", "vLLM의 GPU 세대별 backend 순서")}</div>
          <div className="not-prose my-8">
            <CitationBlock source="SGLang · Server Arguments (commit 4560da5 docs)" citeKey={3} href="https://docs.sglang.io/docs/advanced_features/server_arguments">
              --attention-backend 항목은 triton, fa3, fa4, flashinfer, trtllm_mha, trtllm_mla 등을 선택지로 적고 기본값은 지정하지 않는다. --page-size의 기본값은 1,
              --schedule-policy의 기본값은 fcfs다.
            </CitationBlock>
          </div>
        </section>

        <section id="choice" data-teach-level="7" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">10. 출력 길이, 공유 앞부분, 기기 수로 고르기</h2>
          <ShortExplainer spec={CHOICE_HEAD_SHORT} />
          <div className={prose}>
            <p>
              다섯 결정을 작업 모양에 대 보면 고르는 기준이 생긴다. 다만 아래 판단은 각 정책의 동작에서 이끌어 낸 것이고, 엔진 사이의 성능을 직접 측정한
              것은 아니다. (가정)
            </p>
            <p>
              출력 길이를 미리 알기 어렵고 상한보다 훨씬 일찍 끝나는 대화가 많으면 5절의 차이가 가장 크다. 끝까지 예약하면 빈칸이 많아지므로 필요한 만큼
              받는 정책이나 비율 추정이 유리하되, 선점과 재계산 횟수는 지켜봐야 한다. 상한 가까이 고른 길이가 나오는 batch 작업이라면 끝까지 예약해도 손해가
              적다.
            </p>
            <p>
              여러 요청이 같은 system prompt나 긴 문서를 공유한다면 7절의 재사용 단위와 버리는 순서가 중요해진다. 한 token 단위로 찾는 구조와 일부만 같은
              block을 복사해 이어 쓰는 구조는 남는 몇 token의 재계산을 줄여 주고, 우선순위를 줄 수 있으면 자주 쓰는 앞부분을 오래 남긴다.
            </p>
            <p>
              기기 한 대에서 대화 몇 개를 돌린다면 llama.cpp의 slot과 cell 방식이 맞는다. 표를 유지할 필요가 없고 양자화한 가중치를 그대로 쓸 수 있다. 대신
              대화가 늘어 cell을 나눠 쓰기 시작하면 읽는 범위가 넓어지고, 선점이 없으니 자리가 모자라면 요청이 실패한다.
            </p>
          </div>
          <TermBreakdown
            title="다섯 결정을 같은 요청으로 비교"
            items={[
              { term: "저장 단위", description: "vLLM 16 · TensorRT-LLM 32 · SGLang 1 · llama.cpp cell", example: "500 token에서 빈칸 12·12·0·0, llama.cpp는 512칸 읽기", boundary: "요청당 최대 한 단위라 출력 예약보다 작다." },
              { term: "출력 예약", description: "필요할 때 받기 · 비율 추정 · 끝까지 예약 · slot 고정", example: "4,096칸에 19→8 · 3→4 · 3 · 4개", boundary: "설정과 token 예산을 바꾸면 수가 달라진다." },
              { term: "재사용 색인", description: "block hash · radix tree · 우선순위 radix · slot별 prompt", example: "1,000 token 공유에서 992 · 1,000 · 1,000 · 같은 slot이면 1,000", boundary: "마지막 token 재계산과 adapter·salt 같은 추가 키는 별도다." },
              { term: "CPU 겹치기", description: "vLLM·SGLang·TensorRT-LLM 모두 기본으로 켬", example: "결과를 한 step 늦게 읽음", boundary: "끝난 요청을 늦게 알아챘을 때의 처리는 엔진마다 다르다." },
              { term: "kernel", description: "외부 선택 · 자체 구현과 FlashInfer · 메뉴 선택 · ggml 자체", example: "vLLM은 SM100에서 FlashInfer를 통해 TRTLLM kernel 사용", boundary: "같은 backend로 맞춘 뒤에 정책 차이를 비교한다." },
            ]}
          />
          <ProgressiveDetail
            title="TGI와 LMDeploy는 왜 이 비교에 넣지 않았을까?"
            preview="TGI는 2026-10-14 기준 유지보수 모드이고, LMDeploy TurboMind는 이 글에서 원문 코드를 고정하지 않았다."
          >
            <p>
              Hugging Face의 text-generation-inference 저장소 README는 TGI가 유지보수 모드에 들어갔으며 앞으로 vLLM, SGLang, llama.cpp 같은 엔진을 권한다고
              적는다. LMDeploy의 TurboMind는 paged attention과 split-K decoding을 지원한다고 README에 적혀 있지만, 그 KV 관리자 원문을 열어 숫자를 대 보지
              않았으므로 다섯 결정의 표에는 넣지 않았다.
            </p>
          </ProgressiveDetail>
          <ContentBoundary article="inference-engine-design-axes" />
        </section>

        <section id="review" data-teach-level="review" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">11. 같은 요청으로 다음 경계를 예상해 보자</h2>
          <ShortExplainer spec={REVIEW_HEAD_SHORT} />
          <div className={prose}>
            <p>요청 길이가 500에서 497로 바뀌면 vLLM과 TensorRT-LLM의 빈칸은 각각 몇 칸이 될까? (답: 4절)</p>
            <p>출력 상한을 1,000에서 400으로 낮추면 TensorRT-LLM 기본 정책은 4,096칸에 몇 개를 받을까? (답: 5절)</p>
            <p>system prompt가 1,000이 아니라 1,024 token이라면 vLLM은 몇 token을 재사용할까? (답: 7절)</p>
            <p>두 엔진이 같은 FlashInfer backend를 골랐는데도 처리량이 다르다면, 어느 결정부터 확인해야 할까? (답: 9절)</p>
          </div>
        </section>
      </div>
      <ExecutionKernelMapReturn current="comparison" />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={engineTrees}
        projectMetas={{
          vllm: { id: "vllm", label: "vLLM v0.27.1 원문", badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700" },
          trtllm: { id: "trtllm", label: "TensorRT-LLM 681cff1 원문", badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700" },
          sglang: { id: "sglang", label: "SGLang 4560da5 원문", badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700" },
          "llama.cpp": { id: "llama.cpp", label: "llama.cpp 091b6a7 원문", badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700" },
        }}
      />
    </>
  );
}
