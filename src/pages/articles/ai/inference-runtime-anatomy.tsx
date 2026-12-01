import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import InferenceRuntimeAnatomyViz from "./inference-runtime-anatomy/viz/InferenceRuntimeAnatomyViz";
import ShardLoadPathViz from "./inference-runtime-anatomy/viz/ShardLoadPathViz";
import MemoryReuseViz from "./inference-runtime-anatomy/viz/MemoryReuseViz";
import EagerLazyTimelineViz from "./inference-runtime-anatomy/viz/EagerLazyTimelineViz";
import {
  InferenceRuntimeMapReturn,
  InferenceRuntimeSeriesLocator,
} from "./shared/InferenceRuntimeSeriesLocator";

/**
 * Inference runtime 은 첫 요청 전에 process 를 나누고 GPU memory 지도를 확정합니다
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 * 이 글은 "요청이 들어오기 전에 runtime 이 무엇을 준비해 두고 process 가 어떻게 나뉘는가"만 소유한다.
 * scheduler 의 step 로직은 vllm-scheduler, KV block allocator 는 vllm-paged-attention 이 소유한다.
 */
export default function InferenceRuntimeAnatomyArticle() {
  return (
    <>
      <InferenceRuntimeSeriesLocator current="startup" />
      <div id="overview" className="space-y-16">
      <section id="process-anatomy" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          80 GB GPU의 72 GB 예산에서 KV pool 49 GB를 남깁니다
        </h2>
        <InferenceRuntimeAnatomyViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            계산 예시로 70B FP16 checkpoint 140 GB를 균등하게 TP 8로 나눈다고 가정합니다. worker 한 개가 weight
            17.5 GB를 맡습니다. 80 GB GPU에 utilization .9를 적용한 예산은 72 GB입니다.
            Profile peak 4.5 GB와 CUDA graph 1 GB까지 빼면 KV pool은 49 GB입니다.
            모두 십진 GB를 쓰며, 복제 가중치와 별도 통신 버퍼는 생략한 고정 pool의 예산입니다.
          </p>
          <p className="font-semibold">그림의 준비 순서를 기준으로 세 가지를 확인해 보세요.</p>
          <ol>
            <li>TP 8의 worker 하나가 checkpoint 140 GB를 전부 읽을까요?</li>
            <li>72−17.5−4.5−1의 결과는 49 GB일까요?</li>
            <li>vLLM V1의 API server와 EngineCore는 같은 process일까요?</li>
          </ol>
          <p>
            첫 답은 checkpoint 배치와 loader에 따라 달라집니다. GPU에 올리는
            17.5 GB와 disk에서 읽는 양은 다를 수 있습니다. 나머지 답은
            <strong> 예, 아니요</strong>입니다. API server는 tokenization과 streaming을 맡고,
            별도 EngineCore process가 scheduler와 KV state를 소유합니다.
          </p>
        </div>
        <ContentBoundary article="inference-runtime-anatomy" />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            Inference runtime은 첫 요청 전에 process를 나누고 weight·activation
            peak·KV pool·CUDA graph의 실행 공간을 준비합니다. vLLM V1의 기본 분리 구성에서 API
            server와 EngineCore는 ZMQ로 연결되고 GPU마다 worker process 하나가 붙습니다.
          </p>
          <p>
            이 분리는 CPU tokenization이 driver의 GPU 제출 loop를 막지 않게 합니다.
            Scheduler의 step 선택은 <Link to="/cs/ai/vllm-scheduler">vLLM Scheduler</Link>,
            요청 수명은 <Link to="/cs/ai/vllm-serving#serving-architecture">vLLM 입문</Link>이 다룹니다.
          </p>
        </div>
        <div id="paper-vllm-arch" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="vLLM project · Architecture Overview (design docs)"
            citeKey={1}
            href="https://docs.vllm.ai/en/latest/design/arch_overview.html"
            type="code"
          >
            vLLM 공식 설계 문서는 API server, engine core, GPU worker, DP coordinator 의 process
            종류와 ZMQ 연결, worker 하나가 accelerator 하나를 맡고 그 안에 model runner 가 하나
            있다는 구조를 적습니다. 이 글의
            driver·worker·executor·model runner 명칭은 그 문서와
            <code>vllm/v1</code> 코드의 class 이름을 따랐으며, 다른 engine 의 내부 이름까지
            같다는 뜻은 아닙니다.
          </CitationBlock>
        </div>
      </section>

      <section id="loading" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Weight loading 시간은 shard byte 를 가장 느린 대역폭으로 나눈 값이 하한입니다
        </h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Model loading 은 checkpoint file 을 열어 각 tensor 를 GPU 로 옮기고 module 의 parameter 자리에 끼우는 절차입니다. 그중
            byte를 옮기는 시간과 tensor 변환 시간을 각각 측정해야 병목을 알 수 있습니다. 어느 GPU 가 어느 조각을 받을지 정하는 일은 weight sharding 이라고
            부릅니다.
          </p>
          <p>
            70B parameter model 을 FP16 으로 저장하면 parameter 하나가 2 byte 이므로 140 GB
            입니다. 80 GB GPU 한 장에는 들어가지 않으니 tensor parallel 8 로 나누면 GPU 당 17.5 GB
            가 됩니다. 이것은 균등 분할한 가중치의 GPU 점유량입니다.
          </p>
          <p>
            각 worker가
            disk에서도 자기 조각만 읽으려면 rank별 checkpoint와 맞는 loader가 필요합니다.
            vLLM의 sharded_state가 이런 적재 경로를 제공합니다.
          </p>
          <p>
            시간은 대역폭이 정합니다. 140 GB 를 2 GB/s 로 읽으면 70 초이고, worker 8 개가 각자
            local NVMe에 미리 배치한 rank별 17.5 GB를 병렬로 읽으면 9 초 남짓입니다. 반대로 8 개가 1 GB/s 짜리
            network file system 하나를 나눠 쓰면 140 초로 늘어납니다. 어느 link 가 공유되는지가
            hardware 사양표보다 중요합니다.
          </p>
          <p>
            safetensors의 tensor offset은 부분 접근에 쓰입니다. 실제 읽기량은
            loader가 어느 범위를 접근하는지와 page cache 상태에도 달려 있습니다.
            PyTorch의 ZIP 기반 checkpoint도 <code>torch.load(mmap=True)</code>로
            storage를 필요할 때 읽을 수 있습니다. 파일 확장자만으로 모든 worker의
            읽기량을 결정할 수는 없습니다.
          </p>
        </div>
        <ShardLoadPathViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Sharding 축은 layer 종류마다 다릅니다. attention 의 Q·K·V projection 은 head 단위로
            열을 나누고, 그 뒤의 output projection 은 행을 나눠 all-reduce 한 번으로 합칩니다.
            어느 축으로 나누는지는 <Link to="/cs/ai/vllm-serving#parallel-layout">DP·TP·PP layout</Link>{" "}
            규칙을 따르며, loader 는 그 규칙대로 checkpoint 를 잘라 넣습니다.
          </p>
        </div>
        <ExplainedFormula
          question="Weight loading 은 아무리 빨라도 얼마나 걸리나요?"
          idea="전송은 두 병목 중 느린 쪽에 묶입니다. 모든 worker 가 나눠 쓰는 공유 link 로 전체 byte 를 옮기는 시간과, worker 하나가 자기 조각을 자기 link 로 옮기는 시간 중 큰 값이 하한입니다."
          formula={String.raw`T_{\text{load}} \ge \max\!\left(\frac{B_{\text{total}}}{\beta_{\text{shared}}},\ \frac{B_{\text{shard}}}{\beta_{\text{local}}}\right)`}
          annotatedFormula={String.raw`T_{\text{load}} \ge \max\!\left(\underbrace{\frac{B_{\text{total}}}{\beta_{\text{shared}}}}_{\text{공유 link 가 전체 byte 를 옮기는 시간}},\ \underbrace{\frac{B_{\text{shard}}}{\beta_{\text{local}}}}_{\text{worker 하나가 자기 shard 를 옮기는 시간}}\right)`}
          operations={[
            { expression: String.raw`\frac{B_{\text{total}}}{\beta_{\text{shared}}}`, annotation: ["checkpoint 전체 byte 를 공유 대역폭으로 나눠", "storage 나 network 가 병목일 때의 시간"] },
            { expression: String.raw`\frac{B_{\text{shard}}}{\beta_{\text{local}}}`, annotation: ["GPU 하나의 shard byte 를 그 GPU 의 link 대역폭으로 나눠", "PCIe 나 local disk 가 병목일 때의 시간"] },
            { expression: String.raw`\max(\cdot,\cdot)`, annotation: ["두 시간 중 큰 값을 골라", "실제 loading 의 하한 확정"] },
          ]}
          terms={[
            { symbol: String.raw`B_{\text{total}}`, name: "Checkpoint 전체 byte", description: "parameter 수 × dtype byte 폭입니다. 70B FP16 이면 140 GB 입니다." },
            { symbol: String.raw`B_{\text{shard}}`, name: "Worker별 읽기 byte", description: "이 예제에서는 미리 분할한 rank별 파일의 크기입니다. 균등 TP 8의 가정에서 17.5 GB이며, 다른 loader의 실제 읽기량은 별도로 잽니다." },
            { symbol: String.raw`\beta_{\text{shared}}`, name: "공유 대역폭", description: "모든 worker 가 함께 쓰는 storage 나 network 의 초당 byte 입니다." },
            { symbol: String.raw`\beta_{\text{local}}`, name: "Worker 별 대역폭", description: "worker 하나가 독점하는 link 의 초당 byte 입니다." },
          ]}
          assumptions={["각 byte를 한 번만 읽는 이상적인 적재 경로이며 rank별 조각은 미리 준비했다고 가정합니다. 공유 경로와 개별 경로가 모두 있는 경우의 하한입니다.", "파일 열기, 중복 읽기, dtype 변환, GPU 복사와 초기화 비용은 별도로 측정합니다. 실제 제품의 복제 가중치와 tensor dtype은 checkpoint에서 확인합니다."]}
          interpretation="공유 경로 2 GB/s로 140 GB를 옮기면 70초, 독립 경로 2 GB/s로 17.5 GB를 옮기면 8.75초가 하한입니다. 실측이 더 느리면 실제 읽은 byte와 처리량부터 확인합니다. I/O 경합, 중복 읽기, CPU 변환, GPU 복사와 동기화 시간을 나눠야 원인을 좁힐 수 있습니다."
        />
        <CitationBlock source="vLLM Sharded State와 PyTorch torch.load" citeKey={4} href="https://docs.vllm.ai/en/latest/examples/features/sharded_state/">
          vLLM은 미리 rank별로 저장한 checkpoint를 읽는 sharded_state 예제를 제공합니다.
          PyTorch의 <a href="https://docs.pytorch.org/docs/stable/generated/torch.load.html">mmap 옵션</a>은
          tensor storage의 지연 적재를 지원합니다. GPU에 남는 조각 크기와 파일 읽기량을 각각 측정하는 근거입니다.
        </CitationBlock>
      </section>

      <section id="memory-plan" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          KV pool 은 utilization 예산에서 weight 와 peak 를 뺀 나머지입니다
        </h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Runtime memory manager 는 GPU memory 를 요청이 올 때마다 새로 빌리지 않습니다. 기동 때 큰 덩어리를 미리 잡아 두고 그 안에서 나눠 씁니다. 미리
            잡아 둔 덩어리가 memory pool 입니다. pool 을 하나의 연속 주소 공간으로 두고 앞에서부터 잘라 주는 관리 방식은 memory arena 라고 부릅니다.
          </p>
          <p>
            이유는 <code>cudaMalloc</code> 과 <code>cudaFree</code> 가 device synchronization 을
            동반해 느리기 때문입니다. PyTorch 의 caching allocator 는 free 된 block 을 driver 에
            돌려주지 않고 보관했다가 다음 요청에 재사용합니다. 그래서 memory_allocated 는 tensor 가
            실제 쓰는 byte, memory_reserved 는 allocator 가 쥐고 있는 byte 로 두 값이 다릅니다.
          </p>
          <p>
            예를 들어 살아 있는 tensor가 4 GiB이고 allocator가 6 GiB를 확보했다면
            allocated는 4 GiB, reserved는 6 GiB입니다(가정). nvidia-smi는 CUDA context와
            allocator 밖의 할당까지 관측하므로 6 GiB보다 클 수 있습니다.
            <code>empty_cache()</code>는 사용하지 않는 allocator 캐시를 돌려주며,
            살아 있는 tensor의 4 GiB는 해당 tensor의 참조를 해제해야 줄어듭니다.
          </p>
          <p>
            Dynamic memory allocation 만으로 serving 하면 두 가지 문제가 생깁니다. 첫째, 크기가
            제각각인 요청이 오가며 pool 이 조각나 큰 block 을 못 찾는 fragmentation 이 생깁니다.
            둘째, 요청이 몰릴 때 KV cache 가 얼마나 더 들어갈지 미리 알 수 없어 admission 을
            판단할 수 없습니다.
          </p>
          <p>
            그래서 serving runtime 은 static memory planning 을 씁니다. weight 처럼 기동 뒤
            변하지 않는 것, activation 처럼 step 마다 잠깐 커졌다 사라지는 것, KV cache 처럼
            요청의 토큰 수에 따라 자라는 것을 구분하고, KV에 줄 예산을 계획합니다.
          </p>
          <p>
            vLLM의 <code>gpu_memory_utilization</code>은 instance의 메모리
            사용 비율에 관여합니다. SGLang의 <code>mem-fraction-static</code>은
            가중치와 KV pool의 정적 할당 비율입니다. 같은 0.9를 입력해도 포함하는
            항목이 달라 두 engine의 실행 공간이 같아지지는 않습니다.
          </p>
          <p>
            Workspace memory 는 kernel 이 계산 도중 잠깐 쓰는 scratch 영역입니다. attention 의 partial softmax buffer, GEMM 의
            split-K 누적 buffer, sampling 의 logits 정렬 buffer 가 여기에 들어갑니다.
            필요한 크기는 kernel과 실행 shape에 달려 있습니다. Runtime은 설정에 맞는
            profile 입력을 실행해 activation과 workspace의 peak를 추정합니다.
          </p>
        </div>
        <MemoryReuseViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Memory reuse 는 그 peak 를 작게 유지하는 방법입니다. layer 1 의 activation 은 layer 2 가 끝나면 필요 없으므로 같은 주소를 layer 3
            이 다시 씁니다. caching allocator 가 이를 자동으로 해 주지만 크기가 조금씩 다르면 block 이 쪼개집니다. vLLM 이 warmup 에서 큰 shape 를
            먼저 돌려 큰 block 이 먼저 잡히게 순서를 정하는 것도 이 때문입니다.
          </p>
        </div>
        <ExplainedFormula
          question="KV pool 에 줄 수 있는 byte 는 어떻게 정해지나요?"
          idea="고정 pool을 계획하는 단순화 예산입니다. GPU capacity에 사용 비율을 곱하고, 서로 겹치지 않게 센 weight·activation peak·graph 예약분을 뺍니다. 실제 engine은 통신 버퍼와 실행 방식에 따라 추가 항목을 계산합니다."
          formula={String.raw`M_{\text{KV}} = u\,C - \left(W + A_{\text{peak}} + G\right)`}
          annotatedFormula={String.raw`\underbrace{M_{\text{KV}}}_{\text{KV pool byte}} = \underbrace{u\,C}_{\text{utilization 예산}} - \Big(\underbrace{W}_{\text{weight}} + \underbrace{A_{\text{peak}}}_{\text{activation + workspace peak}} + \underbrace{G}_{\text{CUDA graph}}\Big)`}
          operations={[
            { expression: String.raw`u\,C`, annotation: ["capacity 에 utilization 을 곱해", "runtime 이 쓸 수 있는 상한 결정"] },
            { expression: String.raw`W + A_{\text{peak}} + G`, annotation: ["변하지 않는 weight, profile 로 잰 peak, graph byte 를 더해", "KV 가 아닌 곳에 예약할 byte 합산"] },
            { expression: String.raw`u\,C - (\cdots)`, annotation: ["예산에서 예약분을 빼", "KV block 수로 바꿀 나머지 확정"] },
          ]}
          terms={[
            { symbol: "C", name: "GPU capacity", description: "한 GPU 의 전체 memory byte 입니다. H100 80 GB 급이면 80 GB 입니다." },
            { symbol: "u", name: "사용 예산 비율", description: "이 계산 예시에서 전체 GPU 용량 중 허용한 비율입니다. 제품별 설정이 포함하는 항목은 따로 확인합니다." },
            { symbol: "W", name: "Weight byte", description: "이 GPU 에 올라간 shard 의 byte 입니다. 70B FP16 을 TP 8 로 나누면 17.5 GB 입니다." },
            { symbol: String.raw`A_{\text{peak}}`, name: "Non-KV peak", description: "선택한 profile 입력에서 측정한 activation과 kernel workspace의 최고 byte입니다. 실제 허용 입력 전체의 최댓값을 보장하지는 않습니다." },
            { symbol: "G", name: "Graph byte", description: "CUDA graph capture 가 shape 마다 쥐는 static buffer 의 합입니다." },
          ]}
          assumptions={["GPU를 단독으로 사용하고 non-torch 별도 할당을 생략한 설명용 예산입니다. 동거 process가 있으면 총용량 C와 현재 여유 메모리를 각각 확인합니다.", "A_peak와 G에 같은 buffer를 두 번 포함하지 않습니다. NCCL처럼 allocator 밖에서 잡히는 메모리는 실제 운영 예산에 추가합니다."]}
          interpretation="u=0.9, C=80 GB, W=17.5 GB, A_peak=4.5 GB, G=1 GB 이면 KV pool 은 49 GB 입니다. 70B GQA model 의 token 당 KV 가 GPU 당 40 KB 라면 약 120 만 token 이 들어가며, 이 수가 scheduler 가 받는 하드 예산입니다. u 를 올리면 KV 가 늘지만 A_peak 가 잘못 재였을 때의 여유도 같이 사라집니다."
        />
        <TermBreakdown
          title="GPU memory 지도의 네 구역"
          description="고정 pool의 계산 예시에서는 네 항목으로 예산을 나눕니다. 실제 실행 중 점유량과 확장 가능한 pool의 크기는 달라질 수 있습니다."
          items={[
            { term: "Weight", description: "checkpoint shard 가 그대로 올라간 구역입니다.", example: "70B FP16, TP 8 이면 17.5 GB", boundary: "weight update 나 model swap 이 없으면 기동 뒤 변하지 않습니다." },
            { term: "Workspace · activation", description: "kernel scratch 와 layer 사이 activation 이 step 마다 쓰고 비우는 구역입니다.", example: "profile run peak 4.5 GB 를 가정", boundary: "동시 sequence·한 step의 token 수·kernel 경로가 바뀌면 다시 측정합니다." },
            { term: "KV pool", description: "static planning 이 확정한 나머지로, KV block allocator 가 요청마다 잘라 줍니다.", example: "49 GB ≈ 120 만 token", boundary: "block 단위 할당·해제 규칙은 PagedAttention 글이 소유합니다." },
            { term: "Headroom", description: "허용 예산 밖에 남긴 여유로 실행 중 추가 할당을 흡수합니다.", example: "계산 예시에서 u=0.9이면 8 GB", boundary: "예상하지 못한 추가 할당이 여유를 넘으면 OOM이 발생합니다." },
          ]}
        />
        <div id="paper-vllm-memory-sizing" className="not-prose my-8 scroll-mt-24">
          <CitationBlock source="vLLM · Optimization and Tuning: GPU Memory Utilization" citeKey={5} href="https://docs.vllm.ai/en/stable/configuration/optimization/#gpu-memory-utilization">
            2026년 12월 1일 확인한 공식 문서는 CUDA·ROCm의 extensible KV 모드가
            graph capture와 warmup 후의 여유 메모리를 측정해 cache를 정한다고 설명합니다.
            앞의 49 GB는 고정 pool을 이해하기 위한 계산 예시입니다. 실제 서버에서는
            설치 버전, cache 모드, 시작 로그의 예약량을 함께 기록해야 합니다.
          </CitationBlock>
        </div>
        <div id="paper-pytorch-allocator" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="PyTorch · CUDA semantics: Memory management"
            citeKey={2}
            href="https://docs.pytorch.org/docs/stable/notes/cuda.html#memory-management"
            type="code"
          >
            PyTorch 공식 문서는 caching allocator 가 device synchronization 없이 빠른 해제를
            위해 free block 을 보관한다는 점, memory_allocated 와 memory_reserved 의 차이,
            max_split_size_mb 와 expandable_segments 로 fragmentation 을 다루는 방법을 적습니다.
            이 글의 pool·arena·reuse 설명은 그 문서 범위이며 allocator 내부 알고리즘의 세부까지
            보증하지 않습니다.
          </CitationBlock>
        </div>
      </section>

      <section id="startup-procedure" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          가중치를 올린 뒤 실행 공간을 확인하고 요청을 받습니다
        </h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            가중치 적재량과 실행 peak를 알아야 KV에 남길 공간을 정할 수 있습니다.
            CUDA graph를 replay할 때는 capture에서 사용한 주소를 유지해야 합니다.
            이런 의존 관계를 만족하면서도 pool을 확정하는 시점은 runtime의 메모리
            관리 방식에 따라 달라집니다.
          </p>
          <p>
            아래는 고정 pool의 준비 흐름을 설명하는 의사코드입니다. 특정 버전의
            method 호출을 그대로 옮긴 코드는 아닙니다. Extensible KV 모드는 warmup
            이후 측정을 cache 크기에 반영하므로 이 순서를 그대로 대입하지 않습니다.
          </p>
        </div>
        <AlgorithmBlock
          title="고정 KV pool의 준비 흐름 — 설명용 의사코드"
          input={["model path 와 dtype", "parallel layout과 executor 방식", "메모리 예산, 동시 sequence·step token 상한", "graph capture 범위와 초기화 방식"]}
          steps={[
            { code: "driver: config 확인 → executor·worker 구성", note: "process 수와 시작 방식은 executor 및 parallel 설정에 맞춥니다." },
            { code: "worker[i]: device 선택 → 통신 group과 model runner 초기화", note: "rank와 물리 GPU의 대응, 초기 여유 메모리를 기록합니다." },
            { code: "worker[i]: weight 적재 → GPU 점유량 W와 실제 읽기 byte 기록", note: "GPU에 남는 shard 크기와 storage에서 읽은 양을 구분합니다." },
            { code: "worker[i]: profile 실행 → activation·workspace peak 측정", note: "profile 입력은 step token 상한과 구현에 따라 정해지며 동시 요청 수 × 최대 문맥의 단순 곱이 아닙니다." },
            { code: "driver: rank별 예산 확인 → 공통 KV block 수 결정", note: "weight·실행 peak·graph·별도 통신 할당을 중복 없이 반영합니다." },
            { code: "worker[i]: KV pool 할당 → block 주소 준비", note: "고정 pool 예제에서 graph가 참조할 주소를 준비합니다." },
            { code: "worker[i]: compile·warmup·graph capture → 실제 peak 확인", note: "선택한 실행 모드에서 필요한 준비를 마치고 예약량을 다시 확인합니다." },
            { code: "driver: 대표 입력 시험 → ready 이후 요청 처리", note: "서비스 점검에서는 짧은 요청뿐 아니라 지원할 긴 입력과 sampling 경로도 확인합니다." },
          ]}
          output="weight·workspace·KV pool·graph 구역이 확정된 GPU memory 지도와 요청을 받을 준비가 된 driver busy loop"
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Profile run은 선택한 입력 경로의 peak를 잽니다. 모든 문맥 길이와 kernel의
            최악값을 증명하는 절차는 아닙니다. <code>max_num_batched_tokens</code>처럼
            한 step의 입력을 제한하는 설정도 기록해야 합니다. 이 예산을 token 수와
            동시 요청 수로 환산하는 일은{" "}
            <Link to="/cs/ai/llm-serving-capacity#capacity">serving capacity</Link> 글이 맡습니다.
          </p>
          <p>
            기동이 느리면 weight 적재, profile, compile·capture의 시간을 따로 확인합니다.
            로그가 여러 단계를 합친 총시간만 제공한다면 구간별 timestamp나 profiler를
            추가해야 합니다. 총시간 하나로 CPU 변환과 I/O 경합을 구분할 수는 없습니다.
          </p>
        </div>
      </section>

      <section id="warmup" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Cold start 는 weight 전송과 graph capture 가 지배합니다
        </h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Cold start 는 process 가 없는 상태에서 첫 응답을 낼 수 있을 때까지의 시간입니다. 그 안에서 runtime 이 자기 준비에 쓰는 부분이 model
            initialization latency 입니다. 앞 절의 예시로는 weight 전송 9 초에서 140 초, profile run 몇 초, graph capture 수십 초가
            더해집니다. 어느 항이 지배하는지는 hardware 마다 다릅니다.
          </p>
          <p>
            CUDA kernel 은 첫 호출에서 module 을 load 합니다. Triton kernel 은 shape 마다 JIT compile 을 하고 torch.compile 은
            graph 를 trace 합니다. 이 비용이 사용자 요청 latency 에 섞이지 않도록 dummy batch 로 먼저 밟아 두는 단계가 runtime warmup 입니다. 첫
            요청에서 처음 마주칠 일을 미리 겪어 둡니다.
          </p>
          <p>
            Runtime은 선택한 shape를 dummy input으로 실행하고 graph를 기록합니다.
            Shape마다 compile 비용과 warmup 반복 횟수가 다를 수 있어 capture size
            목록의 길이만으로 시간을 계산할 수는 없습니다. graph 의 동작 원리는{" "}
            <Link to="/cs/ai/cuda-graph-capture#mechanics">CUDA graph</Link> 글이 소유합니다.
          </p>
        </div>
        <EagerLazyTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Eager initialization 은 이 모든 준비를 ready 신호 전에 끝냅니다. lazy initialization 은 실제로 그 shape 나 kernel 이
            필요해질 때 준비합니다. eager는 첫 요청의 준비 비용을 줄이고 lazy는
            초기 요청에 compile 비용이 섞일 수 있습니다. 어느 쪽도 입력 길이와 대기열에 따른 latency 차이까지 없애지는 않습니다.
          </p>
          <p>
            오래 켜 두는 replica에서는 자주 쓰는 shape를 미리 준비할 이점이 큽니다.
            Autoscaling에서는 준비 시간이 복제본의 가용 시점에 영향을 주므로 capture
            범위와 초기 요청 지연을 함께 비교합니다. SGLang의
            <code>skip-server-warmup</code>은 서버 warmup을 건너뛰는 설정이며,
            모든 kernel을 lazy initialization으로 바꾼다는 뜻은 아닙니다.
          </p>
          <p>
            Cold start 를 줄이는 방법도 지배 항에 따라 다릅니다. 전송이 지배하면 local NVMe cache 나 GPU 간 P2P 복사로 대역폭을 늘리고 capture 가
            지배하면 size 목록을 실제 batch 분포에 맞게 줄입니다. 나머지 시간은 CPU 변환,
            tokenizer 준비, 통신 초기화 등을 구간별로 측정해 원인을 찾습니다.
          </p>
        </div>
        <ProgressiveDetail
          title="gpu_memory_utilization 을 0.98 로 올렸는데 왜 첫 긴 요청에서 OOM 이 나나요?"
          preview="준비 단계가 측정한 입력과 실제 요청의 kernel 경로가 다르거나, 뒤늦게 별도 process가 메모리를 할당하면 남겨 둔 여유를 넘을 수 있습니다."
        >
          <p>
            A_peak 는 dummy batch 한 번의 측정값입니다. 실제 요청은 prefix 길이·sampling 옵션· multimodal 입력에 따라 다른 kernel 경로를
            탑니다. 그 경로의 workspace 가 dummy 보다 크면 headroom 이 그 차이를 흡수해야 합니다.
          </p>
          <p>
            같은 GPU에 다른 process가 들어와도 물리 용량 C는 그대로이고 현재 여유
            메모리가 줄어듭니다. 먼저 설치 버전의 cache 모드와 실제 부족한 할당을
            확인합니다. 실행 peak가 원인이라면 step token 수나 capture 범위를 줄여
            다시 측정하고, KV가 부족하다면 지원할 문맥 길이와 동시 요청 수를 함께 조정합니다.
          </p>
        </ProgressiveDetail>
        <div id="paper-sglang-args" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="SGLang project · Server Arguments (mem-fraction-static, cuda-graph-max-bs, skip-server-warmup)"
            citeKey={3}
            href="https://docs.sglang.io/advanced_features/server_arguments.html"
            type="code"
          >
            SGLang 공식 문서는 mem-fraction-static 을 model weight 와 KV cache memory pool 에
            쓰는 static allocation 비율로 정의하고, cuda-graph-max-bs 와 skip-server-warmup 으로
            capture 범위와 warmup 여부를 조절한다고 적습니다. 이 글은 이를 static planning 과
            eager·lazy 초기화의 구현 예시로만 인용하며 두 engine 의 성능 비교 근거로 쓰지 않습니다.
          </CitationBlock>
        </div>
      </section>

      <section id="backend" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Backend 층은 hardware 와 kernel 차이를 model 코드 밖에 둡니다
        </h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Runtime backend 는 같은 model 정의를 특정 hardware 에서 실제로 실행하는 층입니다.
            NVIDIA 의 CUDA, AMD 의 ROCm, Intel XPU, TPU, CPU 는 memory 모델과 kernel library 가
            다르므로 worker 와 model runner 가 backend 마다 따로 있습니다. vLLM 이 platform 별
            Worker class 를 두는 이유입니다.
          </p>
          <p>
            같은 GPU 안에서도 attention kernel 은 여러 개입니다. FlashAttention, FlashInfer, Triton 구현은 지원 dtype 과 head
            size, sliding window 가 다르고 어느 것이 빠른지는 GPU 세대와 shape 에 따라 갈립니다. runtime compatibility layer 는 model
            코드가 이 차이를 모르도록 하나의 attention 호출 뒤에서 backend 를 고르는 층입니다.
          </p>
          <p>
            Compatibility layer 가 없으면 model 마다 hardware 조합 수만큼 코드가 늘어납니다. 있으면 기동 때 한 번 이 GPU 와 dtype, head
            size 에서 쓸 수 있는 kernel 목록을 만들고 우선순위대로 고릅니다. 대신 fallback 이 조용히 느린 kernel 로 떨어질 수 있어 기동 log 에서 선택된
            backend 이름을 확인하는 것이 운영의 첫 점검입니다.
          </p>
          <p>
            Memory planning도 backend와 버전마다 다릅니다. CPU backend는 KV pool을
            host memory에 잡고, GPU backend도 지원하는 cache 모드가 다를 수 있습니다.
            한 backend 에서 잰 KV pool 크기와 warmup 시간을 다른
            backend 로 옮겨 적으면 안 됩니다.
          </p>
          <p>
            이 글 앞의 <Link to="/cs/ai/model-vram-budgeting#known-floor">VRAM budgeting</Link>은
            가중치와 실행 공간을 같은 byte 장부에 올렸습니다. 이제 실제로 확정된 KV pool이 몇 개의
            요청을 감당하는지는 <Link to="/cs/ai/llm-serving-capacity#overview">서빙 수용량</Link>에서
            계산합니다. 요청별 block 배정은 <Link to="/cs/ai/vllm-paged-attention">PagedAttention</Link>이
            별도로 맡습니다.
          </p>
        </div>
      </section>
      </div>
      <InferenceRuntimeMapReturn current="startup" />
    </>
  );
}
