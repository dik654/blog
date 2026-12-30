import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import TensorAndPipelineParallelInferenceViz from "./tensor-and-pipeline-parallel-inference/viz/TensorAndPipelineParallelInferenceViz";
import PipelineBubbleGridViz from "./tensor-and-pipeline-parallel-inference/viz/PipelineBubbleGridViz";
import RingAttentionBlockViz from "./tensor-and-pipeline-parallel-inference/viz/RingAttentionBlockViz";
import CollectiveChunksViz from "./tensor-and-pipeline-parallel-inference/viz/CollectiveChunksViz";
import LatencyBandwidthBoundaryViz from "./tensor-and-pipeline-parallel-inference/viz/LatencyBandwidthBoundaryViz";
import PpSerialDecodeViz from "./tensor-and-pipeline-parallel-inference/viz/PpSerialDecodeViz";
import DecodeTpotSplitViz from "./tensor-and-pipeline-parallel-inference/viz/DecodeTpotSplitViz";
import {
  ParallelExecutionMapReturn,
  ParallelExecutionSeriesLocator,
} from "./shared/ParallelExecutionSeriesLocator";
import {
  AXES_HEAD_SHORT,
  COLLECTIVES_HEAD_SHORT,
  PIPELINE_HEAD_SHORT,
  DATA_HEAD_SHORT,
  CONTEXT_HEAD_SHORT,
} from "./tensor-and-pipeline-parallel-inference/viz/sectionHeads.shorts";

/**
 * Tensor·pipeline·data·context parallel 은 서로 다른 축을 나눠 서로 다른 통신을 만든다
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 * 이 글은 "네 parallel 축이 각각 무엇을 나누고 layer 마다 어떤 collective 를 몇 byte 보내는가"만 소유한다.
 * 어느 축을 어떤 hardware 에 놓을지 고르는 절차는 parallelism-strategy-and-placement 가,
 * collective 의 rank 계약과 NCCL 측정은 gpu-collective-network 가 소유한다.
 */
export default function TensorAndPipelineParallelInferenceArticle() {
  return (
    <div id="overview" className="space-y-16">
      <ParallelExecutionSeriesLocator current="axes" />
      <section id="axes" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          네 가지 병렬화 방식은 나누는 차원에 따라 통신도 달라진다
        </h2>
        <ShortExplainer spec={AXES_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Model 하나를 여러 GPU 에 나눠 담거나 복제해 forward 를 돌리면 distributed inference 다. 자를 수 있는 차원은 넷인데, weight
            행렬의 안쪽 차원을 자르는 tensor parallel(TP), layer 를 구간으로 끊는 pipeline parallel(PP), model 을 통째로 복제하는 data
            parallel(DP), 그리고 token 열을 나누는 sequence·context parallel 이다.
          </p>
          <p>
            GPU 사이에 무엇이 오갈지는 이 선택에서 정해진다. TP 는 layer 마다 부분합을 합치는 all-reduce 를 두 번 보내고, PP 는 stage 경계에서
            activation 을 한 번 넘긴다. 요청을 나눠 받기만 하는 DP 는 forward 중에 아무것도 보내지 않는 반면, context parallel 은 attention
            안에서 key·value 블록을 이웃 GPU 로 돌리는 방식이다.
          </p>
          <p>
            이 통신은 byte 와 μs 로 셀 수 있다. hidden 8192 인 layer 하나를 TP 8 로 나누면, token 2048 개의 prefill 에서 all-reduce
            한 번에 GPU 당 약 59 MB 가 움직인다. PP 4 에 microbatch 8 개를 흘리면 시간의 27% 가 bubble 로 빈다. 다음 글의 배치 판단은
            이런 숫자를 입력으로 받는다.
          </p>
          <p>
            GPU 수가 세 축의 곱 DP × TP × PP 라는 layout 규칙은{" "}
            <Link to="/cs/ai/vllm-serving#parallel-layout">vLLM 입문의 DP·TP·PP layout</Link> 절에서
            이미 다뤘다. 여기서는 한 단계 더 들어가, 각 축이 layer 안에서 정확히 무엇을 자르고
            무엇을 보내는지 본다.
          </p>
        </div>
        <ContentBoundary article="tensor-and-pipeline-parallel-inference" />
      </section>

      <section id="tensor-parallel" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          텐서 병렬화로 열과 행을 나누면 층마다 두 번씩 올리듀스를 실행한다
        </h2>
        <TensorAndPipelineParallelInferenceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            TP 에서는 GPU 여러 장이 한 layer 의 weight 행렬을 조각내 갖고, 같은 입력에 각자 자기 조각의 곱만 계산한다. 이것이 tensor
            parallelism 이다. 조각 수, 곧 TP degree 가 8 이면 GPU 한 장의 weight 도 그 weight 를 읽는 시간도 8 분의 1 이 된다.
          </p>
          <p>
            자르는 방향에 따라 남는 결과의 모양이 달라진다. 행렬 A 를 열 방향으로 A = [A₁, A₂] 로 자르면 GPU 마다 XA₁, XA₂ 를 따로
            계산하고 결과도 열 조각으로 남는데, 이것이 column parallelism 이다. 행 방향 B = [B₁; B₂] 로 자르면 입력이 열 조각으로 들어와야
            하고 출력 Y₁B₁ + Y₂B₂ 는 부분합이라 합쳐야 한다(row parallelism).
          </p>
          <p>
            Megatron-LM은 MLP의 첫 행렬곱(GEMM)을 열(column) 방향으로, 둘째 GEMM은 행(row) 방향으로 자른다. 순서가 이런 것은 그 사이에 낀
            GeLU 때문이다. 첫 GEMM 을 row 로 자르면 GeLU(X₁A₁ + X₂A₂) 를 계산하기 전에 부분합부터 합쳐야 한다. column 으로 자르면
            GeLU(XA₁) 과 GeLU(XA₂) 를 따로 적용해도 결과가 같고, 그 열 조각은 둘째 GEMM 의 row 입력으로 그대로 들어간다.
          </p>
          <p>
            Attention 도 같은 꼴이다. Q·K·V projection 은 head 단위로 column 을 나눠 GPU 마다 자기 head 의 attention 을 완전히 로컬로
            계산하고, 뒤따르는 output projection 을 row 로 잘라 부분합을 만든다. 그래서 transformer layer 하나의 forward 에서 all-reduce 가
            필요한 곳은 attention 끝과 MLP 끝, 딱 두 곳뿐이다.
          </p>
          <p>
            All-reduce 가 옮기는 byte 는 그 지점의 activation 크기다. token 수 T, hidden h, FP16 이면 T × h × 2 byte 인데, 아래 식은
            ring 방식으로 합칠 때 GPU 한 장이 실제로 내보내는 양과 시간을 센다. TP degree 를 올리면 GPU 별 계산은 줄어도 이 두 번의
            all-reduce 는 layer 마다 그대로 남는다. TP communication overhead 라 부르는 몫이다.
          </p>
        </div>
        <ExplainedFormula
          question="TP 로 자른 layer 하나는 all-reduce 에 몇 byte 와 몇 μs 를 쓸까?"
          idea="합쳐야 할 activation 은 token 수 × hidden × dtype byte 다. ring all-reduce 는 이 byte 를 reduce-scatter 와 all-gather 두 단계로 옮겨서 GPU 하나가 원본의 2(p−1)/p 배를 내보내는데, 그 양을 link 대역폭으로 나누면 한 번의 시간이 나온다. layer 마다 두 번이라 2 를 곱한다."
          formula={String.raw`T_{\text{TP,layer}} = 2\left(\alpha + \frac{2(p-1)}{p}\cdot\frac{T\,h\,b}{B}\right)`}
          annotatedFormula={String.raw`\underbrace{T_{\text{TP,layer}}}_{\substack{\text{layer 당}\\[2pt]\text{통신 시간}}} = \underbrace{2}_{\substack{\text{attention·MLP}\\[2pt]\text{두 번}}}\left(\underbrace{\alpha}_{\substack{\text{collective}\\[2pt]\text{고정 latency}}} + \underbrace{\frac{2(p-1)}{p}}_{\substack{\text{ring 전송}\\[2pt]\text{배수}}}\cdot\underbrace{\frac{T\,h\,b}{B}}_{\substack{\text{activation byte}\\[2pt]\text{÷ 대역폭}}}\right)`} mobileFormula={String.raw`\begin{gathered}\underbrace{T_{\text{TP,layer}}}_{\substack{\text{layer 당}\\[2pt]\text{통신 시간}}} = \underbrace{2}_{\substack{\text{attention·MLP}\\[2pt]\text{두 번}}}\\[8pt]\left(\begin{gathered}\underbrace{\alpha}_{\text{collective 고정 latency}}\\[10pt]+ \underbrace{\frac{2(p-1)}{p}}_{\substack{\text{ring 전송}\\[2pt]\text{배수}}}\cdot\underbrace{\frac{T\,h\,b}{B}}_{\substack{\text{activation byte}\\[2pt]\text{÷ 대역폭}}}\end{gathered}\right)\end{gathered}`}
          operations={[
            { expression: String.raw`T\,h\,b`, annotation: ["token 수에 hidden 과 dtype byte 를 곱해", "all-reduce 가 합칠 activation 의 byte 확정"] },
            { expression: String.raw`\frac{2(p-1)}{p}`, annotation: ["reduce-scatter 와 all-gather 각각 (p−1)/p 를 더해", "GPU 하나가 ring 에서 실제로 내보내는 배수"] },
            { expression: String.raw`\alpha + \frac{2(p-1)}{p}\cdot\frac{T\,h\,b}{B}`, annotation: ["고정 latency 에 byte 를 대역폭으로 나눈 시간을 더해", "all-reduce 한 번의 시간"] },
            { expression: String.raw`2(\cdots)`, annotation: ["attention 뒤와 MLP 뒤 두 번을 합쳐", "layer 하나의 TP 통신 시간"] },
          ]}
          terms={[
            { symbol: "T", name: "Token 수", description: "이 forward 에 들어간 token 수. prefill 이면 prompt 길이 합이고 decode 면 batch 의 sequence 수다." },
            { symbol: "h", name: "Hidden 크기", description: "layer 출력의 hidden 차원. 예시에서는 8192 다." },
            { symbol: "b", name: "Dtype byte", description: "activation 원소 하나의 byte. FP16·BF16 이면 2 다." },
            { symbol: "p", name: "TP degree", description: "all-reduce 에 참여하는 GPU 수." },
            { symbol: "B", name: "GPU 당 link 대역폭", description: "GPU 하나가 ring 이웃으로 보낼 수 있는 초당 byte." },
            { symbol: String.raw`\alpha`, name: "Collective latency", description: "byte 가 0 에 가까워도 남는 synchronization·launch 고정 비용." },
          ]}
          assumptions={["ring 알고리즘 기준이다. tree 나 NVLS 같은 다른 알고리즘은 배수가 다르다.", "GPU 당 대역폭 B 를 송신 한 방향에 모두 쓴다고 단순화했다. 실제 ring 은 송수신을 동시에 하므로 방향당 절반으로 계산하면 두 배 남짓이다.", "α 는 hardware 와 NCCL version 에 따라 수 μs 에서 수십 μs 까지 달라지는 현장 값이고, 여기 계산 예시에는 5 μs 를 쓴다."]}
          interpretation="h=8192, T=2048, b=2 면 activation 은 33.6 MB 고 p=8 에서 GPU 당 58.7 MB 를 내보낸다. B=900 GB/s 로 65 μs, α 5 μs 를 더해 두 번이면 layer 당 약 140 μs, 80 layer 면 prefill 한 번에 약 11 ms 다. decode 의 T=64 는 activation 이 1 MB 로 줄어 GPU 당 1.8 MB 를 2 μs 남짓에 보내지만 α 5 μs 가 남는다. 그래서 layer 당 14 μs, 80 layer 면 token 마다 약 1.1 ms 가 TPOT 에 더해진다."
        />
        <div id="paper-megatron" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Shoeybi et al. · Megatron-LM: Training Multi-Billion Parameter Language Models Using Model Parallelism (arXiv 1909.08053, 2019)"
            citeKey={1}
            href="https://arxiv.org/abs/1909.08053"
          >
            MLP 의 첫 GEMM 을 column, 둘째 GEMM 을 row 로 나눠 GeLU 앞의 synchronization 을 없애고,
            attention 은 head 단위 column 과 output projection 의 row 로 나눠 transformer layer 하나에
            forward all-reduce 두 번, backward 두 번만 남긴다고 적는다. 512 V100 에서 8.3B model 의
            74% weak scaling 은 저자 자기보고이자 training 수치다. 여기서는 분해 방식만 인용하고 그
            효율을 inference 에 옮겨 적지 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="collectives" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          올리듀스는 두 집단 통신으로 나뉜다. 통신 비용은 α + n/B로 추정한다
        </h2>
        <ShortExplainer spec={COLLECTIVES_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Communication collective 는 communicator 안의 모든 rank 가 같은 크기의 buffer 를 들고
            동시에 참여하는 통신 연산이다. point-to-point send 와 달리 결과가 어느 rank 에 어떻게
            놓이는지가 연산 이름에 정해져 있다. rank 와 count 계약 자체는{" "}
            <Link to="/cs/gpu/gpu-collective-network#collective-rank-semantics">collective rank semantics</Link>{" "}
            글에 맡기고, 여기서는 parallel 추론이 쓰는 세 가지만 본다.
          </p>
        </div>
        <CollectiveChunksViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            All-reduce 에서는 rank 마다 N 개 값을 내고 모든 rank 가 원소별 합 N 개를 똑같이 받는다.
            Reduce-scatter 도 같은 합을 계산하지만 결과를 rank 수만큼 등분해 각 rank 에 자기 index 의
            조각만 준다. All-gather 는 rank 마다 가진 N 개 조각을 모아 k × N 크기의 전체를 모든 rank
            에 돌려준다.
          </p>
          <p>
            NCCL 문서는 reduce-scatter 뒤에 all-gather 를 실행하면 all-reduce 와 같다고 적는다. 이 등식이 중요한 까닭은 둘로 쪼갠 틈에 계산을
            끼울 수 있기 때문이다. sequence parallel 절에서 보듯, all-reduce 하나를 reduce-scatter 와 all-gather 로 바꾸면 통신을 늘리지 않고도
            그 사이의 LayerNorm 을 sequence 축으로 나눌 수 있다.
          </p>
        </div>
        <LatencyBandwidthBoundaryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            비용은 두 항으로 센다. byte 가 0 이어도 남는 collective communication latency α 와, byte n 을 communication
            bandwidth B 로 나눈 전송 시간이다. 작은 message 는 α 가, 큰 message 는 n/B 가 지배하고 그 경계가 n = αB 다. B 가 900
            GB/s, α 가 5 μs 면 경계는 4.5 MB 라서 decode 의 1 MB all-reduce 는 latency 영역에 든다.
          </p>
          <p>
            같은 collective 라도 알고리즘에 따라 실제로 옮기는 byte 가 다르다. ring 은 GPU 당
            2(p−1)/p × n 을 보내 대역폭을 알뜰하게 쓰지만 p 단계를 거치느라 latency 가 p 에 비례한다. tree 는
            log p 단계라 작은 message 에 유리하다. NCCL 이 어느 것을 골랐는지, 측정 대역폭이 무엇을
            뜻하는지는 <Link to="/cs/gpu/gpu-collective-network#nccl-bandwidth-boundary">algbw · busbw</Link>{" "}
            글에서 다룬다.
          </p>
        </div>
        <ExplainedFormula
          question="Message 크기가 바뀌면 collective 한 번의 시간은 어떻게 변할까?"
          idea="어떤 collective 든 시작하고 끝을 맞추는 고정 비용이 있고, 그 위에 옮길 byte 를 대역폭으로 나눈 시간이 붙는다. 두 항이 같아지는 크기 αB 보다 작으면 latency 가, 크면 bandwidth 가 병목이다."
          formula={String.raw`T_{\text{coll}}(n) = \alpha + \frac{c_{\text{alg}}\,n}{B}`}
          annotatedFormula={String.raw`\underbrace{T_{\text{coll}}(n)}_{\text{collective 한 번의 시간}} = \underbrace{\alpha}_{\text{크기와 무관한 고정 latency}} + \underbrace{\frac{c_{\text{alg}}\,n}{B}}_{\text{알고리즘 배수 × byte ÷ 대역폭}}`} mobileFormula={String.raw`\begin{gathered}\underbrace{T_{\text{coll}}(n)}_{\text{collective 한 번의 시간}}\\[8pt]= \underbrace{\alpha}_{\substack{\text{크기와 무관한}\\[2pt]\text{고정 latency}}} + \underbrace{\frac{c_{\text{alg}}\,n}{B}}_{\substack{\text{알고리즘 배수}\\[2pt]\text{× byte ÷ 대역폭}}}\end{gathered}`}
          operations={[
            { expression: String.raw`c_{\text{alg}}\,n`, annotation: ["입력 byte 에 알고리즘 배수를 곱해", "GPU 하나가 실제로 내보내는 byte"] },
            { expression: String.raw`\frac{c_{\text{alg}}\,n}{B}`, annotation: ["그 byte 를 대역폭으로 나눠", "전송에 걸리는 시간"] },
            { expression: String.raw`\alpha + \frac{c_{\text{alg}}\,n}{B}`, annotation: ["고정 latency 를 더해", "collective 한 번의 완료 시간"] },
          ]}
          terms={[
            { symbol: "n", name: "입력 byte", description: "rank 하나가 collective 에 넣는 buffer 의 byte." },
            { symbol: String.raw`c_{\text{alg}}`, name: "알고리즘 배수", description: "ring all-reduce 는 2(p−1)/p, ring reduce-scatter 와 all-gather 는 각각 (p−1)/p 다." },
            { symbol: "B", name: "Communication bandwidth", description: "rank 하나가 쓸 수 있는 link 의 초당 byte. NVLink 와 InfiniBand 가 한 자리 수 이상 다르다." },
            { symbol: String.raw`\alpha`, name: "Collective communication latency", description: "kernel launch, rank 간 synchronization, 첫 packet 왕복이 만드는 고정 시간." },
          ]}
          assumptions={["link 를 다른 traffic 과 공유하지 않는다고 가정한다.", "α 와 B 는 같은 hardware 라도 topology·NCCL 설정에 따라 달라지는 측정값이지 사양표 값이 아니다."]}
          interpretation="두 영역은 n = αB 에서 갈린다. 900 GB/s · 5 μs 면 4.5 MB, 50 GB/s · 15 μs 인 inter-node link 면 0.75 MB 다. prefill 의 33 MB all-reduce 는 어느 link 에서든 bandwidth 영역에 든다. decode 의 1 MB 는 NVLink 에서는 latency 영역이고 InfiniBand 에서는 두 항이 비슷하다."
        />
        <div id="paper-nccl" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA · NCCL User Guide: Collective Operations"
            citeKey={2}
            href="https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/usage/collectives.html"
            type="code"
          >
            AllReduce 는 각 rank 가 N 개 값을 내고 원소별 합 N 개를 똑같이 받는 연산, ReduceScatter 는
            그 합을 rank index 순으로 등분해 나눠 받는 연산, AllGather 는 k 개 rank 의 N 개 조각을
            k × N 으로 모아 모두에 돌려주는 연산이라고 정의하고, ReduceScatter 뒤 AllGather 가
            AllReduce 와 같다고 적는다. 이 글의 α + n/B 모델과 ring 배수는 그 문서가 아니라 일반
            성능 모델에서 왔고, NCCL 이 실제로 고르는 알고리즘을 보장하지 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="pipeline-parallel" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          파이프라인 병렬화는 통신량이 적지만 빈 시간이 생겨 디코딩이 늦어진다
        </h2>
        <ShortExplainer spec={PIPELINE_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Pipeline parallelism 은 layer 열을 연속 구간으로 잘라 GPU 마다 한 구간씩 맡긴다. 그 구간을 분산 추론에서는 pipeline stage 라
            부른다(GPU 실행 pipeline 의 stage 와는 이름만 같은 다른 개념이다). 80 layer 를 PP 4 로 나누면 stage 마다 20 layer, GPU 당 weight 는
            4 분의 1 이다.
          </p>
          <p>
            보낼 것은 stage 경계에서 activation 을 다음 GPU 로 넘기는 point-to-point send 하나뿐이다. token 2048 개, hidden 8192,
            FP16 이면 33.6 MB 다. layer 마다 내보내는 TP 와 달리 stage 경계에서만 나가므로 80 layer 에 세 번이면 끝난다. PP 가 느린 link 를
            건너는 데 쓰이는 까닭이 여기 있다.
          </p>
          <p>
            대신 순서에 묶인다. stage 1 은 stage 0 이 끝나야 시작하므로 batch 하나만 흘리면 한 시점에 GPU 하나만 일한다. 그래서 batch 를 m 개의
            microbatch 로 잘라, stage 0 이 두 번째 조각을 처리하는 동안 stage 1 이 첫 번째를 맡게 한다. 이 방식이 microbatching 이고 GPipe 가
            schedule 을 처음 정리했다.
          </p>
          <p>
            그래도 pipeline 이 차기 전과 비워질 때의 빈 시간, 곧 pipeline bubble 은 남는다. stage p 개, microbatch m 개면 전체
            시간의 (p−1)/(m+p−1) 이다. PP 4 에 microbatch 8 이면 3/11 로 27%, 32 로 늘리면 3/35 로 8.6% 다. GPipe 는 m
            ≥ 4p 면 무시할 만하다고 적는다.
          </p>
        </div>
        <PipelineBubbleGridViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Decode 에는 microbatch 로도 숨기지 못하는 비용이 있다. 한 sequence 의 다음 token 은 네 stage 를 차례로 다 지나야 나오므로, 그
            token 의 latency 는 stage 시간의 합에 hop 세 번을 더한 값이다. 같은 8 GPU 를 TP 8 로 쓰면 각자 weight 의 8 분의 1 만
            읽어 step 이 8 분의 1 로 줄지만, PP 8 은 그 8 분의 1 짜리 step 여덟 개를 직렬로 지난다.
          </p>
        </div>
        <PpSerialDecodeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            70B FP16 을 PP 8 로 두면 stage 마다 17.5 GB 를 3.35 TB/s 로 읽어 5.2 ms 가 든다. 한 token 은 여덟 stage 를 지나야 하니
            약 42 ms 다. TP 8 은 5.2 ms 에 all-reduce 약 1 ms 를 더한 6 ms 남짓이다. 이 차이가 PP latency penalty 다.
          </p>
          <p>
            PP 가
            지키는 것은 동시 요청이 많아 microbatch 가 채워질 때의 throughput 이다. 한 요청의 속도는 PP 로 빨라지지 않는다.
          </p>
          <h3>이 MoE 예에서는 단계 사이에 토큰당 14 KiB를 보내고 더 큰 모델을 수용한다</h3>
          <p>
            Decode 에서 stage 경계를 넘는 것은 token 하나의 hidden vector 뿐이다. hidden 이 7168 인 Kimi K2.5 와 DeepSeek-R1 은 BF16 으로
            14,336 byte, 약 14 KiB 다. 1T 급 MoE 라도 이 값은 expert 수와 무관하다.
          </p>
          <p>
            초당 2,000 token 을 내도 경계 하나를 지나는 양은 약 28.7 MB/s, 0.23 Gbps 에 그친다(계산). 100GbE 서비스망에도 대역폭이 크게 남으니, node 를 넘는 PP 는 InfiniBand 나 RoCE 없이도 대역폭 면에서는 성립한다.
          </p>
          <p>
            대역폭이 남는다고 한 사용자가 빨라지지는 않는다. 그 사용자의 token 은 두 node 의 stage 를 차례로 지나고 hop latency 까지 더해진다. PP 가 주는 것은 한 replica 가 쓸 수 있는 VRAM 이고, 속도는 microbatch 가 찰 때 throughput 으로만 돌아온다.
          </p>
          <p>
            DeepSeek-R1 FP8(숫자당 1byte) 은 용량 때문에 PP 가 필요한 예다. 체크포인트가 688.6 GB 라 RTX PRO 6000 8 장(768 GB)에 가중치는 들어가도 KV 를 둘
            자리가 거의 없어 2 node PP 2 가 거론된다. 반면 595 GB 인 Kimi K2.5 INT4 는 한 node 에 들어가니 PP 가 필수는 아니다.
          </p>
          <p>
            &quot;PP 가 TP 만큼 빠르다&quot;는 말에는 MLX 측정이 자주 인용된다. M3 Ultra 5 대를 Thunderbolt 5 RDMA 로 묶어 Kimi K2 Thinking 을 돌렸더니
            PP4 14.49, TP4 14.82 tok/s 였다는 결과다. 다만 원문 조건이 batch 1 이라 동시 처리의 근거로는 쓸 수 없다.
          </p>
        </div>
        <CalculationWalkthrough
          title="MoE decode 의 PP 경계 전송량"
          question="hidden 7168 인 MoE 를 node 두 대로 PP 하면 경계 link 는 초당 몇 bit 를 옮길까?"
          scope="decode 의 forward activation 만 센다. prefill 의 긴 prompt 와 sampling metadata 는 뺀다."
          steps={[
            { label: "token 하나의 activation", expression: "7168 원소 × 2 byte (BF16)", result: "14,336 byte ≈ 14 KiB", reason: "stage 경계를 넘는 것은 마지막 layer 의 hidden vector 하나다. config.json 의 hidden_size 를 쓴다." },
            { label: "초당 token 2,000 개", expression: "14,336 byte × 2,000", result: "약 28.7 MB/s", reason: "8 장 node 가 고동시성에서 내는 집계 처리량 규모를 넉넉하게 잡은 값이다." },
            { label: "bit 로 바꾸기", expression: "28.7 MB/s × 8", result: "약 0.23 Gbps (계산)", reason: "100GbE 의 0.23% 수준이라 link 대역폭은 병목이 아니다." },
          ]}
          conclusion="Node 를 넘는 PP 의 경계 전송에는 대역폭이 거의 필요 없다. 남는 비용은 hop latency 와 stage 직렬 실행이고, 한 사용자의 속도는 이 둘이 정한다."
          caveats={["prefill 에서는 prompt 의 token 수만큼 곱해져 수십 MB 단위가 된다.", "PP 와 speculative decoding 을 함께 쓸 때 출력이 틀리는 vLLM 이슈(#52071)가 열려 있다."]}
        />
        <div id="paper-mlx-pp-tp" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="ml-explore/mlx Discussion #2990 · Kimi K2 Thinking on M3 Ultra × 5 (TB5 RDMA, 2026-01-12)"
            citeKey={5}
            href="https://github.com/ml-explore/mlx/discussions/2990"
          >
            Mac Studio 5 대를 Thunderbolt 5 RDMA 로 묶어 PP4 14.49, TP4 14.82, PP5 14.45 TPS 를 보고하고,
            측정 조건을 &quot;batch size = 1 and a fixed context length&quot; 로 적는다. 단일 스트림 수치라서
            이 글은 동시 처리의 PP 와 TP 비교 근거로 쓰지 않는다.
          </CitationBlock>
        </div>
        <ExplainedFormula
          question="PP 에서 GPU 가 노는 bubble 은 전체 시간의 몇 퍼센트일까?"
          idea="microbatch m 개가 stage p 개를 지나는 데는 slot m + p − 1 개가 걸린다. 그중 모든 stage 가 실제로 바쁜 slot 은 m 개이고, 나머지 p − 1 개는 pipeline 을 채우고 비우는 동안의 빈 slot 이다. 두 수의 비가 bubble 비율이다."
          formula={String.raw`f_{\text{bubble}} = \frac{p-1}{m+p-1}`}
          annotatedFormula={String.raw`\underbrace{f_{\text{bubble}}}_{\text{빈 시간 비율}} = \frac{\underbrace{p-1}_{\text{채우고 비우는 slot}}}{\underbrace{m+p-1}_{\text{microbatch 가 다 지나는 slot}}}`} mobileFormula={String.raw`\underbrace{f_{\text{bubble}}}_{\text{빈 시간 비율}} = \frac{\underbrace{p-1}_{\text{채우고 비우는 slot}}}{\underbrace{m+p-1}_{\substack{\text{microbatch 가}\\[2pt]\text{다 지나는 slot}}}}`}
          operations={[
            { expression: String.raw`p-1`, annotation: ["stage 수에서 1 을 빼", "첫 microbatch 가 마지막 stage 에 닿기까지의 빈 slot 수"] },
            { expression: String.raw`m+p-1`, annotation: ["microbatch 수에 그 빈 slot 을 더해", "batch 전체가 pipeline 을 빠져나가는 총 slot 수"] },
            { expression: String.raw`\frac{p-1}{m+p-1}`, annotation: ["빈 slot 을 총 slot 으로 나눠", "GPU 가 노는 시간의 비율"] },
          ]}
          terms={[
            { symbol: "p", name: "Stage 수", description: "pipeline parallel degree. layer 열을 나눈 구간 수다." },
            { symbol: "m", name: "Microbatch 수", description: "한 batch 를 잘라 pipeline 에 연속으로 흘리는 조각 수." },
            { symbol: String.raw`f_{\text{bubble}}`, name: "Bubble 비율", description: "전체 slot 중 어느 stage 가 비어 있는 slot 의 비율. 바쁜 시간 대비로 재면 (p−1)/m 이다." },
          ]}
          assumptions={["모든 stage 의 처리 시간이 같다고 가정한다. 한 stage 가 느리면 그 stage 가 pipeline 전체의 박자를 정해 bubble 이 더 커진다.", "microbatch 사이의 activation 전송 시간은 계산에 넣지 않았다."]}
          interpretation="p=4, m=8 이면 3/11 = 27%, m=32 면 8.6% 다. microbatch 를 늘리면 bubble 은 줄지만 조각 하나의 token 수가 줄어 GEMM 효율이 떨어지니 끝없이 늘릴 수는 없다. decode 처럼 microbatch 가 요청 수에 묶이면 bubble 을 지울 방법이 없다."
        />
        <div id="paper-gpipe" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Huang et al. · GPipe: Efficient Training of Giant Neural Networks using Pipeline Parallelism (arXiv 1811.06965, 2018)"
            citeKey={3}
            href="https://arxiv.org/abs/1811.06965"
          >
            mini-batch 를 M 개 micro-batch 로 나눠 K 개 accelerator 에 pipeline 으로 흘리는 schedule
            을 정의하고, partition 이 만드는 idle 시간을 bubble 이라 부르며 그 크기를 O((K−1)/(M+K−1))
            로 적고 M ≥ 4K 면 무시할 만하다고 보고한다. NVLink 없는 P100 에서도 activation 만 넘기므로
            통신 병목이 없었다는 관찰도 있다. training 논문이라 backward 와 re-materialization
            부분은 인용하지 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="data-parallel" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          복제본 수에 따라 처리량은 얼마나 늘까?
        </h2>
        <ShortExplainer spec={DATA_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Data parallelism 은 GPU 묶음마다 model 전체를 복제하고, 들어오는 요청을 replica 에 나눠 준다. training 의 DP 는 step 마다
            gradient all-reduce 를 하지만 inference 에서는 weight 가 바뀌지 않으니 replica 끼리 forward 중에 주고받을 것이 없다.
          </p>
          <p>
            그래서 DP throughput scaling 은 거의 선형이다. replica 하나가 초당 1000 token 을 낼 때
            replica 4 개는 4000 token 에 가깝고, 각 요청의 latency 는 replica 하나일 때와 같다.
            replica 하나가 감당하는 동시 요청 수를 셈하는 법은{" "}
            <Link to="/cs/ai/llm-serving-capacity#capacity">serving capacity</Link> 글에 있다.
          </p>
          <p>
            값은 memory 로 치른다. replica 마다 weight 전체를 다시 올려서 70B FP16 을 DP 2 로 두면 weight 만 280 GB 이고,
            KV pool 도 replica 마다 따로 잡는다. weight 가 한 GPU 묶음에 들어가지 않으면 DP 는 아예 선택지가 아니어서 TP 나 PP 가 먼저 온다.
          </p>
          <p>
            선형에서 벗어나는 지점은 두 곳이다. router 가 긴 요청을 한쪽 replica 에 몰아 주면 그 replica 의 queue 만 길어진다. prefix
            cache 도 replica 마다 따로 있어서 같은 prompt 가 다른 replica 로 가면 빗나간다. 통신과는 상관없는, 둘 다 routing 에서 생기는 문제인 셈이다.
          </p>
          <p>
            예외는 MoE 다. expert 를 GPU 에 나눠 두고 attention 은 DP 로 돌리면서 expert 층에서만
            all-to-all 을 보내는 배치가 흔한데, 이때는 DP rank 끼리 step 을 맞춰야 해서 통신이 다시
            생긴다. 그 비용은{" "}
            <Link to="/cs/ai/mixture-of-experts#system-cost">MoE 의 expert-parallel dispatch cost</Link>{" "}
            글에서 다룬다.
          </p>
        </div>
      </section>

      <section id="sequence-context-parallel" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          문맥 병렬화는 토큰을 나누고 KV 전송과 계산을 겹친다
        </h2>
        <ShortExplainer spec={CONTEXT_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            TP 가 손대지 못하는 구간이 있다. LayerNorm 과 dropout, residual add 는 hidden 축으로 나눌 수 없어서 모든 TP rank 가 같은 계산을
            되풀이하고 같은 activation 을 통째로 든다. Sequence parallelism 은 그 구간을 token 축으로 나눠 rank 마다 sequence 의 1/p
            만 들게 한다.
          </p>
          <p>
            통신은 더 늘지 않는다. TP 구간 끝의 all-reduce 를 reduce-scatter 로 바꾸면 각 rank 는 자기 token 조각의 완성된 합만 받고, 다음 TP
            구간 앞에서 all-gather 로 전체 sequence 를 다시 모은다. 앞 절의 등식처럼 둘을 합친 byte 는 all-reduce 와 같으므로 memory 만 줄고
            통신은 그대로다.
          </p>
          <p>
            Context parallelism 은 한 걸음 더 나가 attention 자체를 token 축으로 자른다. sequence 를 GPU 수만큼의 block 으로 끊어 GPU 마다
            자기 query block 을 들고, key·value block 은 ring 을 따라 이웃 GPU 로 한 칸씩 돌린다. 손에 있는 KV block 으로 부분 attention 을
            계산하면서 그 block 을 다음 GPU 로 넘기는 식이다.
          </p>
          <p>
            이 방식이 context-parallel attention 이고 Ring Attention 이 대표 구현이다. 부분 결과를
            합칠 수 있는 것은 softmax 의 running max 와 분모를 block 마다 갱신하는 online softmax
            덕분인데, 그 원리는{" "}
            <Link to="/cs/ai/flash-attention-io-aware-kernel#online-softmax">FlashAttention 의 online softmax</Link>{" "}
            절에 있다.
          </p>
          <p>
            block 하나의 계산이 그 block 의 KV 전송보다 오래 걸려야 통신이 숨는다. block 크기 c, hidden d 에서 계산은 4dc² FLOP, 전송은
            4cd byte 라 조건은 c ≥ F/B 다. Ring Attention 논문의 A100 예시로는 NVLink 300 GB/s 면 block 이 약 1000 token
            이면 되고, InfiniBand 12.5 GB/s 면 약 25000 token 이 필요하다.
          </p>
          <p>
            추론에서 이 축이 필요한 곳은 긴 prompt 의 prefill 이다. 100 만 token 의 KV 는 GPU 한 장에 들어가지 않고, prefill 계산은
            sequence 길이의 제곱이라 token 축을 자르면 계산도 함께 나뉜다. decode 는 query 가 token 하나라 block 계산이 짧아 c ≥ F/B 를
            채우지 못하니, KV 를 나눠 둔 채 부분 attention 결과만 모으는 쪽이 보통이다.
          </p>
          <p>
            vLLM 에서는 이 방식을 decode context parallel(DCP)이라 부른다. MLA 처럼 KV 가 TP rank 마다 복제되는 모델에서 특히
            필요하다(<Link to="/cs/ai/mla-kv-replication-and-decode-context-parallel">MLA KV 복제와 DCP</Link>).
          </p>
          <p>
            GPU 4 장으로 줄여 그리면 query block 은 제자리에 있고 KV block 만 ring 을 한 칸씩 돈다. 네 step 이 지나면 query block 과 KV block
            의 쌍 16 개가 모두 한 번씩 계산된다.
          </p>
        </div>
        <RingAttentionBlockViz />
        <AlgorithmBlock
          title="Ring Attention 의 context-parallel prefill (host N_h 개)"
          input={["입력 sequence x 와 GPU 수 N_h", "GPU 마다 hidden d, 처리 능력 F FLOP/s, 이웃 link 대역폭 B byte/s", "block 크기 c = len(x) / N_h, 조건 c ≥ F/B 확인"]}
          steps={[
            { code: "x 를 N_h 개 block 으로 잘라 GPU i 가 block i 를 받음", note: "GPU 마다 자기 block 의 token 만 든다. 전체 sequence 는 어디에도 모으지 않는다." },
            { code: "GPU i: Q_i, K_i, V_i ← projection(block i)", note: "projection 은 token 별 연산이라 통신 없이 로컬에서 끝난다." },
            { code: "for layer in layers:", note: "layer 마다 ring 을 한 바퀴 돈다." },
            { code: "  for step in 0 .. N_h−1 (모든 GPU 동시에):", note: "step 마다 손에 있는 KV block 이 하나씩 바뀐다." },
            { code: "    O_i, m_i, l_i ← blockwise_attention(Q_i, K_cur, V_cur, O_i, m_i, l_i)", note: "online softmax 로 running max m_i 와 분모 l_i 를 갱신하며 부분 결과를 쌓는다." },
            { code: "    동시에 send(K_cur, V_cur → GPU i+1); recv(K_cur, V_cur ← GPU i−1)", note: "계산과 전송을 겹치므로 c ≥ F/B 면 전송이 계산 뒤에 숨는다." },
            { code: "  H_i ← O_i / l_i; H_i ← feedforward(H_i)", note: "attention 출력을 정규화한다. MLP 는 token 별이라 로컬로 처리한다." },
          ]}
          output="GPU i 마다 자기 block 의 layer 출력과 KV cache. 전체 sequence 를 한 GPU 에 모으지 않고도 각 token 이 모든 token 을 참조한 결과"
        />
        <div id="paper-ring-attention" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Liu, Zaharia, Abbeel · Ring Attention with Blockwise Transformers for Near-Infinite Context (arXiv 2310.01889, 2023)"
            citeKey={4}
            href="https://arxiv.org/abs/2310.01889"
          >
            host 를 ring 으로 묶어 각 host 가 query block 하나를 들고 key·value block 을 다음 host 로
            보내면서 blockwise attention 을 계산하고, 계산 시간이 전송 시간을 넘으면 추가 통신 비용이
            없다고 적는다. 조건 4dc²/F ≥ 4cd/B 에서 c ≥ F/B 를 끌어내고, A100 NVLink 300 GB/s 에서
            최소 block 약 1.0K token, InfiniBand 12.5 GB/s 에서 약 24.5K token 을 표로 보고한다.
            memory 가 block 크기에 선형이라 device 수 배의 context 가 가능하다는 주장은 저자
            자기보고이고, inference decode 의 효율은 따로 다루지 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="decode-impact" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          디코딩에서는 층마다 더해지는 통신 지연이 토큰당 출력 시간(TPOT)에 큰 영향을 준다
        </h2>
        <DecodeTpotSplitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            같은 parallel 축이라도 prefill 과 decode 에서 비싼 이유가 다르다. prefill 은 token 이 수천 개라
            all-reduce 가 bandwidth 영역에 있고 계산도 커서 통신 비율이 10% 대에 머문다. decode 는
            token 이 batch 수만큼이라 byte 는 작지만 α 가 layer 마다 두 번씩 그대로 붙는다.
          </p>
          <p>
            70B 모델의 80개 layer 가 layer 마다 collective 를 2회 돌리고, collective 마다 고정 시작 비용 α=5μs 가 든다고 잡아 보자.
            token 마다 <code>80 layer × layer마다 2회 × 회마다 5μs = 800μs</code>, 곧 0.8ms 다.
          </p>
          <p>
            전송 byte 에 비례하는 시간까지 더하면 통신은 약 1ms 다. weight 읽기 5.2ms 와 합친 TPOT 은 6ms대이고 그중
            통신이 약 18% 다. TP 를 16 으로 올려 weight 읽기를 2.6 ms 로 줄여도 통신은 줄지 않으니
            비율은 30% 로 오른다.
          </p>
          <p>
            TP degree 의 실질 상한은 이 비율에서 정해진다. α 가 15 μs 인 inter-node link 로 TP 를
            넘기면 통신만 2.4 ms 가 되어 weight 에서 아낀 몫을 먹어 버린다. TPOT 과 ITL 의 정의는{" "}
            <Link to="/cs/ai/serving-latency-metrics-and-slo#metrics">latency metric</Link> 글에, 어느
            축을 어느 link 에 놓을지는 다음 글에 있다.
          </p>
        </div>
        <TermBreakdown
          title="네 parallel 축이 layer 마다 보내는 것"
          description="80 layer, hidden 8192, FP16 인 70B model 을 8 GPU 에 놓았을 때의 통신 요약. 수치는 이 글의 계산 예시다."
          items={[
            { term: "Tensor parallel", description: "layer 마다 all-reduce 두 번. weight 읽기와 계산이 degree 분의 1 로 줄어 decode latency 가 낮아진다.", example: "prefill 2048 token 에 GPU 당 59 MB × 2 × 80, decode 에 α × 160", boundary: "degree 를 올려도 α × 160 은 그대로라 통신 비율이 오른다." },
            { term: "Pipeline parallel", description: "stage 경계마다 activation 한 번. 통신이 가장 적지만 한 token 이 모든 stage 를 직렬로 지난다.", example: "PP 4 에 33.6 MB × 3, bubble 27% (m=8)", boundary: "decode 의 한 요청 latency 는 stage 수만큼 길어진다." },
            { term: "Data parallel", description: "forward 중 통신 없음. throughput 이 replica 수에 비례한다.", example: "DP 2 면 weight 280 GB, 초당 token 약 2 배", boundary: "replica 하나가 한 GPU 묶음에 들어가야 한다." },
            { term: "Sequence · context parallel", description: "LayerNorm 구간을 token 축으로 나누거나 attention 의 KV block 을 ring 으로 돌린다.", example: "A100 NVLink 에서 block 1000 token 이상이면 전송이 숨음", boundary: "decode 처럼 query 가 짧으면 c ≥ F/B 를 만족하지 못한다." },
          ]}
        />
        <ProgressiveDetail
          title="TP degree 를 올렸는데 왜 decode TPOT 은 기대만큼 줄지 않을까?"
          preview="weight 읽기 시간은 degree 분의 1 로 줄어도, layer 마다 붙는 all-reduce latency α × 2 × layers 는 degree 와 무관하게 남기 때문이다."
        >
          <p>
            TP 8 을 TP 16 으로 올리면 GPU 당 weight 는 17.5 GB 에서 8.75 GB 로, 읽기 시간은 5.2 ms 에서 2.6 ms 로 준다. 통신은 all-reduce
            에 참여하는 rank 가 16 으로 늘어 ring 단계가 두 배가 되니 오히려 조금 늘어나는 셈이다. 결국 TPOT 은 6.3 ms 에서 3.8 ms 로 40% 만 줄어드는 데 그치며, 통신
            비율은 30% 로 오른다.
          </p>
          <p>
            게다가 TP 16 은 한 node 의 8 GPU 를 넘어서 all-reduce 의 한 hop 이 NVLink 대신
            InfiniBand 를 지난다. α 가 5 μs 에서 15 μs 로 오르면 통신은 2.4 ms, TPOT 은 5 ms
            가 되어 TP 8 보다 20% 밖에 줄지 않는다. 다음 글에서 TP 를 NVLink 도메인 안에
            가두는 근거가 이 계산이다.
          </p>
        </ProgressiveDetail>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>PCIe 노드에서 61층 MoE는 토큰마다 122번 동기화한다</h3>
          <p>
            지금까지는 NVLink 안의 70B dense 였다. 같은 셈을 NVLink 없이 PCIe 로만 이은 8 장 node 와 MoE 로 옮기면 숫자가 달라진다. Kimi K2.5 와 DeepSeek-R1 은 61 층이라 token 하나에 all-reduce 가 2 × 61 = 122 번 필요하다.
          </p>
          <p>
            PCIe 에는 NVSwitch 가 없다. collective 는 PCIe switch 나 CPU root complex 를 지나고, 두 GPU 가 서로 다른 CPU socket 아래 있으면 socket 사이 link 까지 탄다. 한 번의 α 가 NVLink 보다 큰데, 그 값을 122 번 치러야 하는 셈이다. message 가 작은 decode 에서는 이 latency 가 대역폭보다 먼저 막힌다.
          </p>
          <p>
            현장 경험으로 남은 수치가 있다. RTX PRO 6000 8 장에서 K2.5 를 단일 스트림으로 돌렸을 때, GPU 끼리 직접 쓰는 PCIe P2P 를 켜면 65 tok/s,
            NCCL_P2P_DISABLE=1 로 끄면 44 tok/s 였다(vLLM, FP8 KV, DCP 8). token 당 15.4 ms 와 22.7 ms 다.
          </p>
        </div>
        <CalculationWalkthrough
          title="P2P on/off 차이를 동기화 횟수로 나누기"
          question="P2P 를 끄면 collective 한 번은 얼마나 느려질까?"
          scope="단일 스트림 decode 의 token 당 시간 차이를 전부 TP 통신 탓으로 두고 나눈다. 그래서 결과는 상한 쪽 어림이다."
          steps={[
            { label: "token 당 동기화 횟수", expression: "layer 당 2 번 × 61 layer", result: "122 번", reason: "attention 끝과 MLP·MoE 끝에서 한 번씩 all-reduce 한다. 70B dense 80 층이면 160 번이다." },
            { label: "P2P on 의 token 시간", expression: "1,000 ms ÷ 65 tok/s", result: "15.4 ms", reason: "rtx6kpro 커뮤니티 위키의 Turin 시스템 값이다(현장 경험)." },
            { label: "P2P off 의 token 시간", expression: "1,000 ms ÷ 44 tok/s", result: "22.7 ms", reason: "같은 시스템에서 NCCL_P2P_DISABLE=1 만 바꾼 값이다." },
            { label: "차이를 횟수로 나누기", expression: "7.3 ms ÷ 122", result: "collective 당 약 60 μs (추정)", reason: "P2P 를 끄면 데이터가 host memory 를 거쳐 가므로 한 번마다 이만큼 더 붙는다고 어림한다." },
          ]}
          conclusion="α 5 μs 인 NVLink 를 가정한 앞 계산과 달리, PCIe node 에서는 collective 한 번의 경로 차이만으로 수십 μs 가 갈린다. 여기에 122 번이 곱해지면 단일 스트림 속도가 1.5 배 달라진다."
          caveats={["DCP 8 에서는 attention 안에 collective 가 더 있어 실제 횟수가 122 보다 많다. 그만큼 한 번당 증가분은 60 μs 보다 작다.", "위키 수치는 디스코드 기록을 정리한 것이라 측정 환경 일부가 빠져 있다."]}
        />
        <div id="field-rtx6kpro-p2p" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="local-inference-lab/rtx6kpro · benchmarks/results.md (커밋 1b6de11b, 2026-11-02 확인)"
            citeKey={6}
            href="https://github.com/local-inference-lab/rtx6kpro/blob/main/benchmarks/results.md"
          >
            RTX PRO 6000 8 장, Kimi K2.5 INT4, vLLM FP8 KV, DCP 8 단일 batch 에서 P2P 65 / 36 / 27 tok/s,
            NCCL_P2P_DISABLE=1 44 / 29 / 23 tok/s (context 0 / 100K / 200K), Genoa 시스템 약 32 tok/s 를 적는다.
            100 요청 × 40K 의 약 900 tok/s 는 원 스크린샷상 P2P 를 끈 값이다. 커뮤니티 위키의 현장 경험 수치다.
          </CitationBlock>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            같은 위키에는 반대 방향 결과도 있다. 요청 100 개가 40K token 씩 들어온 고동시성에서는 P2P 를 끈 쪽이 집계 약 900 tok/s, 켠 쪽이 약 600 tok/s 였다. 요청당으로는 9 와 6 tok/s 다. 원인은 기록에 없지만, 단일 스트림의 최적값과 고동시성의 최적값이 반대라는 점은 남는다.
          </p>
          <p>
            CPU 플랫폼도 변수다. 같은 vLLM 설정의 단일 스트림이 Turin 시스템에서는 65, Genoa 시스템에서는 약 32 tok/s 로 보고됐다. 다만 두 시스템은 메모리 채널과 socket 연결까지 달라 통제된 A/B 가 아니므로, CPU 세대만의 효과로 읽으면 안 된다.
          </p>
          <p>
            Kimi K2.5 같은 MLA model 은 KV 용량을 늘리려고 decode context parallel(DCP)을 켜는 일이 많다. vLLM v0.32.0 코드를 보면 DCP 가 2 이상일 때 MLA decode 는 query 를 all-gather 하고, rank 별 부분 attention 출력을 log-sum-exp 로 보정해 합친다. 층마다 collective 가 더 붙는 셈이다.
          </p>
          <p>
            같은 FP8 KV 에서 DCP 1 은 79, DCP 8 은 65 tok/s 였다(현장 경험). GQA model 은 KV head 가 TP 로 나뉘어 KV 용량 때문에 DCP 를 켤 일이 적다. 그 차이는{" "} <Link to="/cs/ai/mla-kv-replication-and-decode-context-parallel">MLA KV 복제와 DCP</Link> 글에, 구조별 비교는{" "} <Link to="/cs/ai/serving-architecture-matrix">서빙 아키텍처 매트릭스</Link>에 있다.
          </p>
          <p>
            다음 글{" "}
            <Link to="/cs/ai/parallelism-strategy-and-placement">parallelism 전략과 placement</Link>
            에서는 이 byte 와 μs 를 실제 node 와 link 위에 올려 TP·PP·DP degree 를 고른다.
          </p>
        </div>
      </section>
      <ParallelExecutionMapReturn current="axes" />
    </div>
  );
}
