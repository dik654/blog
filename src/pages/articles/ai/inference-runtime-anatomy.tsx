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
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BACKEND_LAYER_SHORT } from "./inference-runtime-anatomy/viz/backend-layer.shorts";
import { MEMORY_MAP_SHORT } from "./inference-runtime-anatomy/viz/memory-map.shorts";
import { STARTUP_ORDER_SHORT } from "./inference-runtime-anatomy/viz/startup-order.shorts";
import {
  InferenceRuntimeMapReturn,
  InferenceRuntimeSeriesLocator,
} from "./shared/InferenceRuntimeSeriesLocator";

/**
 * Inference runtime 은 첫 요청 전에 process 를 나누고 GPU memory 지도를 확정한다
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 * 이 글은 "요청이 들어오기 전에 runtime 이 무엇을 준비해 두고 process 가 어떻게 나뉘는가"만 소유한다.
 * scheduler 의 step 로직은 vllm-scheduler, KV block allocator 는 vllm-paged-attention 이 소유한다.
 */
export default function InferenceRuntimeAnatomyArticle() {
  return (
    <>
      <div id="overview" className="space-y-16">
      <section id="process-anatomy" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          80 GB GPU의 예산 72 GB에서 KV 캐시용 49 GB를 남기기까지
        </h2>
        <InferenceRuntimeAnatomyViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            70B FP16 checkpoint 140 GB를 TP 8로 고르게 나눈다고 가정해 보자. worker 하나가 맡는 weight는
            17.5 GB이고, 80 GB GPU에 utilization .9를 곱한 예산은 72 GB다. 여기서 profile peak 4.5 GB와
            CUDA graph 1 GB까지 빼면 KV pool에 49 GB가 남는다.
          </p>
          <p>
            숫자는 모두 십진 GB이고, 복제 가중치와 별도 통신 버퍼는 뺀 고정 pool의 예산이다.
          </p>
          <p className="font-semibold">그림의 준비 순서를 따라가며 세 가지를 확인해 보자.</p>
          <ol>
            <li>TP 8의 worker 하나가 checkpoint 140 GB를 전부 읽을까?</li>
            <li>72−17.5−4.5−1의 결과는 49 GB일까?</li>
            <li>vLLM V1의 API server와 EngineCore는 같은 process일까?</li>
          </ol>
          <p>
            첫 물음의 답은 checkpoint를 어떻게 배치했고 loader가 무엇이냐에 달려 있어서, GPU에 올리는
            17.5 GB와 disk에서 읽는 양이 다를 수 있다. 나머지 답은
            <strong> 예, 아니요</strong>다. tokenization과 streaming은 API server의 일이고,
            scheduler와 KV state는 별도의 EngineCore process가 쥔다.
          </p>
        </div>
        <ContentBoundary article="inference-runtime-anatomy" />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            요청이 처음 오기 전에 inference runtime은 process를 나누고, weight와 activation peak,
            KV pool, CUDA graph가 쓸 실행 공간을 마련해 둔다. vLLM V1의 기본 분리 구성이라면 API
            server와 EngineCore가 ZMQ로 이어지고 GPU마다 worker process가 하나씩 붙는다.
          </p>
          <p>
            나눠 두는 덕분에 CPU의 tokenization이 driver의 GPU 제출 loop를 막지 않는다.
            step마다 무엇을 고르는지는 <Link to="/cs/ai/vllm-scheduler">vLLM Scheduler</Link>에서,
            요청 하나의 수명은 <Link to="/cs/ai/vllm-serving#serving-architecture">vLLM 입문</Link>에서 다룬다.
          </p>
        </div>
        <div id="paper-vllm-arch" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="vLLM project · Architecture Overview (design docs)"
            citeKey={1}
            href="https://docs.vllm.ai/en/latest/design/arch_overview.html"
            type="code"
          >
            vLLM 공식 설계 문서에는 API server, engine core, GPU worker, DP coordinator 라는 process
            종류와 ZMQ 연결, 그리고 worker 하나가 accelerator 하나를 맡고 그 안에 model runner 가 하나
            있는 구조가 적혀 있다. 여기서 쓰는
            driver·worker·executor·model runner 라는 이름은 그 문서와
            <code>vllm/v1</code> 코드의 class 이름을 따른 것이고, 다른 engine 의 내부 이름까지
            같다는 뜻은 아니다.
          </CitationBlock>
        </div>
      </section>

      <section id="loading" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          가장 느린 전송 구간이 가중치를 읽는 데 필요한 최소 시간을 정한다
        </h2>
        <ShardLoadPathViz />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            Model loading은 checkpoint file을 열어 tensor를 하나씩 GPU로 옮기고 module의 parameter 자리에
            끼우는 일이고, 어느 GPU가 어느 조각을 받을지 정하는 것을 weight sharding이라 부른다. 병목을
            알려면 byte를 옮기는 시간과 tensor를 변환하는 시간을 따로 재야 한다.
          </p>
          <p>
            parameter 70B개를 FP16으로 저장하면 하나가 2 byte이니 140 GB다. 80 GB GPU 한 장에는
            들어가지 않아 tensor parallel 8로 나누면 GPU당 17.5 GB가 되는데, 이 값은 가중치를 고르게
            나눴을 때 GPU를 차지하는 양이다.
          </p>
          <p>
            disk에서도 worker마다 자기 조각만 읽으려면 rank별 checkpoint와 거기에 맞는 loader가 필요하다.
            vLLM에서는 sharded_state가 이 적재 경로를 제공한다.
          </p>
          <p>
            걸리는 시간은 대역폭이 정한다. 140 GB를 2 GB/s로 읽으면 70초이고, worker 8개가 local NVMe에
            미리 둔 rank별 17.5 GB를 나란히 읽으면 9초 남짓이다. 그런데 8개가 1 GB/s짜리 network file
            system 하나를 나눠 쓰면 140초로 늘어난다. 사양표보다 어느 link를 함께 쓰는지가 중요한 셈이다.
          </p>
          <p>
            safetensors의 tensor offset을 쓰면 일부만 골라 읽을 수 있고, PyTorch의 ZIP 기반 checkpoint도
            <code>torch.load(mmap=True)</code>로 storage를 필요할 때 읽는다. 다만 실제로 읽는 양은 loader가
            어느 범위를 건드리는지, page cache가 어떤 상태인지에도 달려 있어서 파일 확장자만 보고 모든
            worker의 읽기량을 정할 수는 없다.
          </p>
          <p>
            나누는 축은 layer마다 다르다. attention의 Q·K·V projection은 head 단위로 열을 나누고, 뒤따르는
            output projection은 행을 나눠 all-reduce 한 번으로 합친다. 어느 축으로 나눌지는{" "}
            <Link to="/cs/ai/vllm-serving#parallel-layout">DP·TP·PP layout</Link> 규칙을 따르고, loader는
            그 규칙대로 checkpoint를 잘라 넣는다.
          </p>
        </div>
        <ExplainedFormula
          question="Weight loading 은 아무리 빨라도 얼마나 걸릴까?"
          idea="전송은 두 병목 가운데 느린 쪽에 묶인다. 모든 worker 가 나눠 쓰는 공유 link 로 전체 byte 를 옮기는 시간과, worker 하나가 자기 조각을 자기 link 로 옮기는 시간을 재어 큰 값을 하한으로 잡으면 된다."
          formula={String.raw`T_{\text{load}} \ge \max\!\left(\frac{B_{\text{total}}}{\beta_{\text{shared}}},\ \frac{B_{\text{shard}}}{\beta_{\text{local}}}\right)`}
          annotatedFormula={String.raw`T_{\text{load}} \ge \max\!\left(\underbrace{\frac{B_{\text{total}}}{\beta_{\text{shared}}}}_{\substack{\text{공유 link 가 전체 byte 를}\\[2pt]\text{옮기는 시간}}},\ \underbrace{\frac{B_{\text{shard}}}{\beta_{\text{local}}}}_{\substack{\text{worker 하나가 자기 shard 를}\\[2pt]\text{옮기는 시간}}}\right)`} mobileFormula={String.raw`\begin{gathered}T_{\text{load}}\\[8pt]\ge \max\!\left(\begin{gathered}\underbrace{\frac{B_{\text{total}}}{\beta_{\text{shared}}}}_{\substack{\text{공유 link 가 전체}\\[2pt]\text{byte 를 옮기는 시간}}},\\[10pt]\underbrace{\frac{B_{\text{shard}}}{\beta_{\text{local}}}}_{\substack{\text{worker 하나가 자기}\\[2pt]\text{shard 를 옮기는 시간}}}\end{gathered}\right)\end{gathered}`}
          operations={[
            { expression: String.raw`\frac{B_{\text{total}}}{\beta_{\text{shared}}}`, annotation: ["checkpoint 전체 byte 를 공유 대역폭으로 나눠", "storage 나 network 가 병목일 때의 시간"] },
            { expression: String.raw`\frac{B_{\text{shard}}}{\beta_{\text{local}}}`, annotation: ["GPU 하나의 shard byte 를 그 GPU 의 link 대역폭으로 나눠", "PCIe 나 local disk 가 병목일 때의 시간"] },
            { expression: String.raw`\max(\cdot,\cdot)`, annotation: ["두 시간 중 큰 값을 골라", "실제 loading 의 하한 확정"] },
          ]}
          terms={[
            { symbol: String.raw`B_{\text{total}}`, name: "Checkpoint 전체 byte", description: "parameter 수에 dtype byte 폭을 곱한 값으로, 70B FP16 이면 140 GB 다." },
            { symbol: String.raw`B_{\text{shard}}`, name: "Worker별 읽기 byte", description: "이 예제에서는 미리 나눠 둔 rank별 파일의 크기다. TP 8을 고르게 나눈다는 가정에서 17.5 GB이며, 다른 loader의 실제 읽기량은 따로 재야 한다." },
            { symbol: String.raw`\beta_{\text{shared}}`, name: "공유 대역폭", description: "storage 나 network 를 모든 worker 가 함께 쓸 때의 초당 byte." },
            { symbol: String.raw`\beta_{\text{local}}`, name: "Worker 별 대역폭", description: "link 하나를 worker 하나가 독차지할 때의 초당 byte." },
          ]}
          assumptions={["byte마다 한 번씩만 읽는 이상적인 적재 경로이고 rank별 조각은 미리 준비해 뒀다고 가정한다. 공유 경로와 개별 경로가 모두 있을 때의 하한이다.", "파일 열기, 중복 읽기, dtype 변환, GPU 복사와 초기화 비용은 따로 잰다. 실제 제품의 복제 가중치와 tensor dtype은 checkpoint에서 확인해야 한다."]}
          interpretation="공유 경로 2 GB/s로 140 GB를 옮기면 70초, 독립 경로 2 GB/s로 17.5 GB를 옮기면 8.75초가 하한이다. 실측이 이보다 느리다면 실제로 읽은 byte와 처리량부터 확인하자. I/O 경합, 중복 읽기, CPU 변환, GPU 복사와 동기화 시간을 갈라 놓아야 원인이 좁혀진다."
        />
        <CitationBlock source="vLLM Sharded State와 PyTorch torch.load" citeKey={4} href="https://docs.vllm.ai/en/latest/examples/features/sharded_state/">
          vLLM에는 rank별로 미리 저장해 둔 checkpoint를 읽는 sharded_state 예제가 있고,
          PyTorch의 <a href="https://docs.pytorch.org/docs/stable/generated/torch.load.html">mmap 옵션</a>은
          tensor storage의 지연 적재를 지원한다. GPU에 남는 조각 크기와 파일 읽기량을 따로 재야 하는 근거다.
        </CitationBlock>
      </section>

      <section id="memory-plan" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          KV 캐시 몫은 예산에서 가중치와 최대 추가 사용량을 뺀 값이다
        </h2>
        <ShortExplainer spec={MEMORY_MAP_SHORT} />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            Runtime memory manager는 요청이 올 때마다 GPU memory를 새로 빌리지 않는다. 기동할 때 큰
            덩어리를 미리 잡아 두고 그 안에서 나눠 쓰는데, 이 덩어리가 memory pool이다. pool을 연속된 주소
            공간 하나로 보고 앞에서부터 잘라 주는 관리 방식은 memory arena라고 부른다.
          </p>
          <p>
            왜 그럴까? <code>cudaMalloc</code>과 <code>cudaFree</code>는 device synchronization을 동반해
            느리기 때문이다. PyTorch의 caching allocator는 free된 block을 driver에 돌려주지 않고 갖고
            있다가 다음 요청에 다시 쓴다.
          </p>
          <p>
            그래서 tensor가 실제로 쓰는 byte인 memory_allocated와, allocator가 쥐고 있는 byte인
            memory_reserved가 서로 다른 값이 된다.
          </p>
          <p>
            살아 있는 tensor가 4 GiB이고 allocator가 6 GiB를 확보했다면 allocated는 4 GiB, reserved는
            6 GiB다(가정). nvidia-smi는 CUDA context와 allocator 밖의 할당까지 세므로 6 GiB보다 클 수
            있다. <code>empty_cache()</code>로 돌려받는 것은 쓰지 않는 allocator 캐시뿐이어서, 살아 있는
            tensor의 4 GiB는 그 참조를 놓아야 줄어든다.
          </p>
          <p>
            요청이 올 때마다 dynamic memory allocation만으로 serving하면 두 가지가 곤란해진다. 크기가
            제각각인 요청이 드나들며 pool이 조각나 큰 block을 못 찾는 fragmentation이 생기고, 요청이 몰릴
            때 KV cache가 얼마나 더 들어갈지 미리 몰라 admission을 판단할 수 없다.
          </p>
          <p>
            serving runtime이 static memory planning을 쓰는 까닭이다. weight처럼 기동 뒤 변하지 않는 것,
            activation처럼 step마다 잠깐 커졌다 사라지는 것, KV cache처럼 요청의 token 수에 따라 자라는
            것을 갈라 놓고 KV에 줄 예산을 정한다.
          </p>
          <p>
            이름이 비슷한 설정도 뜻이 다르다. vLLM의 <code>gpu_memory_utilization</code>은 instance가
            쓰는 메모리 비율에 관여하고, SGLang의 <code>mem-fraction-static</code>은 가중치와 KV pool의
            정적 할당 비율이다. 같은 0.9를 넣어도 포함하는 항목이 달라 두 engine의 실행 공간이 같아지지는
            않는다.
          </p>
          <p>
            Workspace memory는 kernel이 계산 도중에 잠깐 쓰는 scratch 영역으로, attention의 partial
            softmax buffer, GEMM의 split-K 누적 buffer, sampling의 logits 정렬 buffer 같은 것이 여기에
            든다. 필요한 크기는 kernel과 실행 shape에 달려 있어서, runtime은 설정에 맞는 profile 입력을
            돌려 activation과 workspace의 peak를 추정한다.
          </p>
        </div>
        <MemoryReuseViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Memory reuse는 이 peak를 작게 붙잡아 두는 방법이다. layer 1의 activation은 layer 2가 끝나면
            필요 없으니 layer 3이 같은 주소를 다시 쓴다. caching allocator가 자동으로 해 주지만 크기가
            조금씩 다르면 block이 쪼개지므로, vLLM은 warmup에서 큰 shape를 먼저 돌려 큰 block이 먼저
            잡히게 순서를 정한다.
          </p>
        </div>
        <ExplainedFormula
          question="KV pool 에 줄 수 있는 byte 는 어떻게 정해질까?"
          idea="고정 pool을 계획할 때 쓰는 단순화한 예산이다. GPU capacity에 사용 비율을 곱한 뒤, 서로 겹치지 않게 센 weight·activation peak·graph 예약분을 뺀다. 실제 engine은 통신 버퍼와 실행 방식에 따라 항목을 더 계산한다."
          formula={String.raw`M_{\text{KV}} = u\,C - \left(W + A_{\text{peak}} + G\right)`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{M_{\text{KV}}}_{\substack{\text{KV pool}\\[2pt]\text{byte}}} = \underbrace{u\,C}_{\substack{\text{utilization}\\[2pt]\text{예산}}}\\[8pt]- \Big(\underbrace{W}_{\text{weight}} + \underbrace{A_{\text{peak}}}_{\substack{\text{activation +}\\[2pt]\text{workspace peak}}} + \underbrace{G}_{\substack{\text{CUDA}\\[2pt]\text{graph}}}\Big)\end{gathered}`} mobileFormula={String.raw`\begin{gathered}\underbrace{M_{\text{KV}}}_{\substack{\text{KV pool}\\[2pt]\text{byte}}} = \underbrace{u\,C}_{\substack{\text{utilization}\\[2pt]\text{예산}}}\\[8pt]- \left(\begin{gathered}\underbrace{W}_{\text{weight}}\\[9pt]+ \underbrace{A_{\text{peak}}}_{\substack{\text{activation +}\\[2pt]\text{workspace peak}}}\\[9pt]+ \underbrace{G}_{\substack{\text{CUDA}\\[2pt]\text{graph}}}\end{gathered}\right)\end{gathered}`}
          operations={[
            { expression: String.raw`u\,C`, annotation: ["capacity 에 utilization 을 곱해", "runtime 이 쓸 수 있는 상한 결정"] },
            { expression: String.raw`W + A_{\text{peak}} + G`, annotation: ["변하지 않는 weight, profile 로 잰 peak, graph byte 를 더해", "KV 가 아닌 곳에 예약할 byte 합산"] },
            { expression: String.raw`u\,C - (\cdots)`, annotation: ["예산에서 예약분을 빼", "KV block 수로 바꿀 나머지 확정"] },
          ]}
          terms={[
            { symbol: "C", name: "GPU capacity", description: "한 GPU 의 전체 memory byte. H100 80 GB 급이면 80 GB 다." },
            { symbol: "u", name: "사용 예산 비율", description: "이 계산 예시에서 전체 GPU 용량 가운데 허용한 비율. 제품마다 설정이 어떤 항목을 포함하는지는 따로 확인해야 한다." },
            { symbol: "W", name: "Weight byte", description: "이 GPU 에 올라간 shard 의 byte 로, 70B FP16 을 TP 8 로 나누면 17.5 GB 다." },
            { symbol: String.raw`A_{\text{peak}}`, name: "Non-KV peak", description: "선택한 profile 입력에서 잰 activation과 kernel workspace의 최고 byte. 실제로 허용하는 입력 전체의 최댓값이라고 보장하지는 못한다." },
            { symbol: "G", name: "Graph byte", description: "CUDA graph capture 가 shape 마다 쥐는 static buffer 를 모두 더한 값." },
          ]}
          assumptions={["GPU를 혼자 쓰고 non-torch 별도 할당은 뺀 설명용 예산이다. 같은 GPU에 다른 process가 있으면 총용량 C와 현재 여유 메모리를 각각 확인한다.", "같은 buffer를 A_peak와 G에 두 번 넣지 않는다. NCCL처럼 allocator 밖에서 잡히는 메모리는 실제 운영 예산에 더해야 한다."]}
          interpretation="u=0.9, C=80 GB, W=17.5 GB, A_peak=4.5 GB, G=1 GB 이면 KV pool 은 49 GB 다. 70B GQA model 의 token 하나가 GPU마다 KV 40 KB를 쓴다면 약 120 만 token 이 들어가고, 이 수가 scheduler 가 받는 하드 예산이 된다. u 를 올리면 KV 는 늘지만, A_peak 를 잘못 쟀을 때 버틸 여유가 그만큼 사라진다."
        />
        <TermBreakdown
          title="GPU memory 지도의 네 구역"
          description="고정 pool의 계산 예시는 예산을 네 항목으로 나눈다. 실제 실행 중의 점유량과 늘어날 수 있는 pool의 크기는 다를 수 있다."
          items={[
            { term: "Weight", description: "checkpoint shard 가 그대로 올라가 있는 구역.", example: "70B FP16, TP 8 이면 17.5 GB", boundary: "weight update 나 model swap 이 없는 한 기동 뒤에는 바뀌지 않는다." },
            { term: "Workspace · activation", description: "kernel scratch 와 layer 사이 activation 이 step 마다 채웠다 비우는 구역.", example: "profile run peak 4.5 GB 를 가정", boundary: "동시 sequence 수, 한 step의 token 수, kernel 경로가 바뀌면 다시 재야 한다." },
            { term: "KV pool", description: "static planning 이 확정하고 남긴 몫. KV block allocator 가 요청마다 잘라 준다.", example: "49 GB ≈ 120 만 token", boundary: "block 단위로 할당하고 해제하는 규칙은 PagedAttention 글에서 다룬다." },
            { term: "Headroom", description: "허용 예산 밖에 남긴 여유. 실행 중에 생기는 추가 할당을 받아 낸다.", example: "계산 예시에서 u=0.9이면 8 GB", boundary: "예상하지 못한 추가 할당이 이 여유를 넘으면 OOM이 난다." },
          ]}
        />
        <div id="paper-vllm-memory-sizing" className="not-prose my-8 scroll-mt-24">
          <CitationBlock source="vLLM · Optimization and Tuning: GPU Memory Utilization" citeKey={5} href="https://docs.vllm.ai/en/stable/configuration/optimization/#gpu-memory-utilization">
            2026년 12월 1일에 확인한 공식 문서에 따르면 CUDA·ROCm의 extensible KV 모드는
            graph capture와 warmup을 끝낸 뒤 남은 메모리를 재어 cache를 정한다.
            앞의 49 GB는 고정 pool을 이해하려고 만든 계산 예시이므로, 실제 서버에서는
            설치 버전, cache 모드, 시작 로그의 예약량을 함께 적어 두어야 한다.
          </CitationBlock>
        </div>
        <div id="paper-pytorch-allocator" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="PyTorch · CUDA semantics: Memory management"
            citeKey={2}
            href="https://docs.pytorch.org/docs/stable/notes/cuda.html#memory-management"
            type="code"
          >
            PyTorch 공식 문서에는 caching allocator 가 device synchronization 없이 빨리 해제하려고
            free block 을 보관한다는 것, memory_allocated 와 memory_reserved 의 차이,
            max_split_size_mb 와 expandable_segments 로 fragmentation 을 다루는 방법이 나온다.
            여기의 pool·arena·reuse 설명은 그 문서 범위까지이고, allocator 내부 알고리즘의 세부까지
            보증하지는 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="startup-procedure" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          무엇을 먼저 확정해야 요청을 받을까?
        </h2>
        <ShortExplainer spec={STARTUP_ORDER_SHORT} />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            KV에 남길 공간은 가중치가 얼마를 차지하고 실행 peak가 얼마인지 알아야 정할 수 있다. CUDA
            graph를 replay할 때는 capture에서 쓴 주소가 그대로 있어야 한다. 순서에 이런 의존 관계가
            있는데도 pool을 확정하는 시점은 runtime의 메모리 관리 방식에 따라 달라진다.
          </p>
          <p>
            아래 의사코드는 고정 pool의 준비 흐름을 설명할 뿐, 특정 버전의 method 호출을 옮긴 것이 아니다.
            Extensible KV 모드는 warmup 뒤에 잰 값을 cache 크기에 반영하므로 이 순서를 그대로 대입하면
            안 된다.
          </p>
        </div>
        <AlgorithmBlock
          title="고정 KV pool의 준비 흐름 — 설명용 의사코드"
          input={["model path 와 dtype", "parallel layout과 executor 방식", "메모리 예산, 동시 sequence·step token 상한", "graph capture 범위와 초기화 방식"]}
          steps={[
            { code: "driver: config 확인 → executor·worker 구성", note: "process 수와 시작 방식은 executor와 parallel 설정을 따른다." },
            { code: "worker[i]: device 선택 → 통신 group과 model runner 초기화", note: "rank가 어느 물리 GPU인지, 처음 여유 메모리가 얼마인지 적어 둔다." },
            { code: "worker[i]: weight 적재 → GPU 점유량 W와 실제 읽기 byte 기록", note: "GPU에 남는 shard 크기와 storage에서 읽은 양은 따로 적는다." },
            { code: "worker[i]: profile 실행 → activation·workspace peak 측정", note: "profile 입력은 step token 상한과 구현이 정한다. 동시 요청 수 × 최대 문맥의 단순 곱이 아니다." },
            { code: "driver: rank별 예산 확인 → 공통 KV block 수 결정", note: "weight, 실행 peak, graph, 별도 통신 할당을 겹치지 않게 반영한다." },
            { code: "worker[i]: KV pool 할당 → block 주소 준비", note: "고정 pool 예제에서 graph가 참조할 주소가 여기서 생긴다." },
            { code: "worker[i]: compile·warmup·graph capture → 실제 peak 확인", note: "선택한 실행 모드에 필요한 준비를 끝내고 예약량을 다시 확인한다." },
            { code: "driver: 대표 입력 시험 → ready 이후 요청 처리", note: "서비스 점검은 짧은 요청에 그치지 않고 지원할 긴 입력과 sampling 경로까지 본다." },
          ]}
          output="weight·workspace·KV pool·graph 구역이 확정된 GPU memory 지도와 요청을 받을 준비가 된 driver busy loop"
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Profile run이 재는 것은 고른 입력 경로의 peak일 뿐, 모든 문맥 길이와 kernel의 최악값을
            증명해 주지는 않는다. 그러니 <code>max_num_batched_tokens</code>처럼 한 step의 입력을 제한하는
            설정도 함께 적어 둔다. 이 예산을 token 수와 동시 요청 수로 바꾸는 일은{" "}
            <Link to="/cs/ai/llm-serving-capacity#capacity">serving capacity</Link> 글의 몫이다.
          </p>
          <p>
            기동이 느리다면 weight 적재, profile, compile·capture 시간을 따로 확인하자. 로그에 여러 단계를
            합친 총시간만 남는다면 구간별 timestamp나 profiler를 붙여야 한다. 총시간 하나로는 CPU 변환과
            I/O 경합을 가를 수 없기 때문이다.
          </p>
        </div>
      </section>

      <section id="warmup" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          처음 시작할 때는 가중치 전송과 그래프 캡처에 시간이 든다
        </h2>
        <EagerLazyTimelineViz />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            Cold start는 process가 하나도 없는 상태에서 첫 응답을 낼 수 있게 되기까지의 시간이고, 그중
            runtime이 제 준비에 쓰는 몫을 model initialization latency라 한다. 앞 절의 예시라면 weight
            전송 9초에서 140초에 profile run 몇 초, graph capture 수십 초가 얹힌다. 어느 항이 가장 큰지는
            hardware마다 다르다.
          </p>
          <p>
            CUDA kernel은 처음 호출될 때 module을 load하고, Triton kernel은 shape마다 JIT compile을 하며,
            torch.compile은 graph를 trace한다. 이 비용이 사용자 요청의 latency에 섞이지 않게 dummy batch로
            먼저 밟아 두는 단계가 runtime warmup이다. 첫 요청이 처음 마주칠 일을 미리 겪어 두는 셈이다.
          </p>
          <p>
            Runtime은 고른 shape를 dummy input으로 실행하면서 graph를 기록한다. shape마다 compile 비용과
            warmup 반복 횟수가 다를 수 있어 capture size 목록의 길이만으로는 시간을 계산할 수 없다. graph가
            어떻게 동작하는지는 <Link to="/cs/ai/cuda-graph-capture#mechanics">CUDA graph</Link> 글에서
            다룬다.
          </p>
          <p>
            Eager initialization은 이 준비를 전부 ready 신호 전에 끝내고, lazy initialization은 그 shape나
            kernel이 실제로 필요해질 때 준비한다. eager는 첫 요청의 준비 비용을 덜어 주고 lazy는 초기
            요청에 compile 비용이 섞일 수 있다. 어느 쪽을 골라도 입력 길이와 대기열 때문에 생기는 latency
            차이까지 없어지지는 않는다.
          </p>
          <p>
            오래 켜 두는 replica라면 자주 쓰는 shape를 미리 준비해 두는 이득이 크다. Autoscaling에서는
            준비 시간이 복제본이 쓸 수 있게 되는 시점을 밀므로 capture 범위와 초기 요청 지연을 함께
            저울질한다. SGLang의 <code>skip-server-warmup</code>은 서버 warmup을 건너뛰는 설정일 뿐, 모든
            kernel을 lazy initialization으로 바꾼다는 뜻은 아니다.
          </p>
          <p>
            Cold start를 줄이는 길도 가장 큰 항에 따라 갈린다. 전송이 크면 local NVMe cache나 GPU 간 P2P
            복사로 대역폭을 늘리고, capture가 크면 size 목록을 실제 batch 분포에 맞춰 줄인다. 남는 시간은
            CPU 변환, tokenizer 준비, 통신 초기화처럼 구간별로 재서 원인을 찾는다.
          </p>
        </div>
        <ProgressiveDetail
          title="gpu_memory_utilization 을 0.98 로 올렸는데 왜 첫 긴 요청에서 OOM 이 날까?"
          preview="준비 때 잰 입력과 실제 요청의 kernel 경로가 다르거나, 뒤늦게 다른 process가 메모리를 잡으면 남겨 둔 여유를 넘을 수 있다."
        >
          <p>
            A_peak는 dummy batch를 한 번 돌려 잰 값인데, 실제 요청은 prefix 길이, sampling 옵션,
            multimodal 입력에 따라 다른 kernel 경로를 탄다. 그 경로의 workspace가 dummy보다 크면
            headroom이 차이를 받아 내야 한다.
          </p>
          <p>
            같은 GPU에 다른 process가 들어오면 물리 용량 C는 그대로인데 지금 남은 메모리만 줄어든다. 먼저
            설치 버전의 cache 모드와 실제로 모자란 할당이 무엇인지 확인하자. 실행 peak가 원인이면 step
            token 수나 capture 범위를 줄여 다시 재고, KV가 모자라면 지원할 문맥 길이와 동시 요청 수를 함께
            조정한다.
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
            쓰는 static allocation 비율로 정의하고, capture 범위와 warmup 여부는 cuda-graph-max-bs 와
            skip-server-warmup 으로 조절한다고 적는다. 여기서는 static planning 과
            eager·lazy 초기화의 구현 예시로만 가져오며, 두 engine 의 성능을 비교하는 근거로는 쓰지 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="backend" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          하드웨어와 커널의 차이는 백엔드에서 처리한다
        </h2>
        <ShortExplainer spec={BACKEND_LAYER_SHORT} />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            Runtime backend는 같은 model 정의를 특정 hardware에서 실제로 돌리는 층이다. NVIDIA의 CUDA,
            AMD의 ROCm, Intel XPU, TPU, CPU는 memory 모델과 kernel library가 서로 달라 worker와 model
            runner를 backend마다 따로 둔다. vLLM에 platform별 Worker class가 있는 이유다.
          </p>
          <p>
            같은 GPU 안에서도 attention kernel은 여럿이다. FlashAttention, FlashInfer, Triton 구현은 지원하는
            dtype과 head size, sliding window가 다르고, 어느 것이 빠른지는 GPU 세대와 shape에 따라
            갈린다. runtime compatibility layer는 model 코드가 이 차이를 몰라도 되게 attention 호출 하나
            뒤에서 backend를 고른다.
          </p>
          <p>
            이 층이 없으면 model마다 hardware 조합 수만큼 코드가 늘고, 있으면 기동할 때 한 번 이 GPU와
            dtype, head size에서 쓸 수 있는 kernel 목록을 만들어 우선순위대로 고른다. 대신 fallback이 조용히
            느린 kernel로 떨어질 수 있으니, 운영의 첫 점검은 기동 log에 찍힌 backend 이름을 확인하는
            것이다.
          </p>
          <p>
            Memory planning도 backend와 버전마다 다르다. CPU backend는 KV pool을 host memory에 잡고, GPU
            backend도 지원하는 cache 모드가 다를 수 있다. 한 backend에서 잰 KV pool 크기와 warmup 시간을 다른
            backend에 옮겨 적어서는 안 된다.
          </p>
          <p>
            앞서 <Link to="/cs/ai/model-vram-budgeting#known-floor">VRAM budgeting</Link>에서는 가중치와
            실행 공간을 같은 byte 장부에 올렸다. 이렇게 확정한 KV pool이 요청 몇 개를 감당하는지는{" "}
            <Link to="/cs/ai/llm-serving-capacity#overview">서빙 수용량</Link>에서 계산하고, 요청마다 block을
            나눠 주는 일은 <Link to="/cs/ai/vllm-paged-attention">PagedAttention</Link>이 따로 맡는다.
          </p>
        </div>
      </section>
      </div>
      <InferenceRuntimeSeriesLocator current="startup" />
      <InferenceRuntimeMapReturn current="startup" />
    </>
  );
}
