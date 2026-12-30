import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FABRIC_TIERS_SHORT } from "./parallelism-strategy-and-placement/viz/fabric-tiers.shorts";
import ParallelismStrategyAndPlacementViz from "./parallelism-strategy-and-placement/viz/ParallelismStrategyAndPlacementViz";
import PcieRouteViz from "./parallelism-strategy-and-placement/viz/PcieRouteViz";
import PlacementMapViz from "./parallelism-strategy-and-placement/viz/PlacementMapViz";
import LinkCostViz from "./parallelism-strategy-and-placement/viz/LinkCostViz";
import PpMicrobatchViz from "./parallelism-strategy-and-placement/viz/PpMicrobatchViz";
import ScalingViz from "./parallelism-strategy-and-placement/viz/ScalingViz";
import RatioEfficiencyViz from "./parallelism-strategy-and-placement/viz/RatioEfficiencyViz";
import OverlapTimelineViz from "./parallelism-strategy-and-placement/viz/OverlapTimelineViz";
import DegreeSearchViz from "./parallelism-strategy-and-placement/viz/DegreeSearchViz";
import KvSplitViz from "./parallelism-strategy-and-placement/viz/KvSplitViz";
import {
  ParallelExecutionMapReturn,
  ParallelExecutionSeriesLocator,
} from "./shared/ParallelExecutionSeriesLocator";

/**
 * Parallelism 전략은 topology 안에서 통신 대 계산 비율을 가장 낮추는 배치다
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 * 이 글은 "네 parallel 축의 degree 를 어느 link 위에 어떻게 배치하고 그 결과를 scaling efficiency 와
 * 통신 대 계산 비율로 판정하는가"만 소유한다. 각 축이 layer 마다 보내는 byte 는
 * tensor-and-pipeline-parallel-inference 가, NVLink·PCIe 경계는 gpu-interconnects 가 소유한다.
 */
export default function ParallelismStrategyAndPlacementArticle() {
  return (
    <div id="overview" className="space-y-16">
      <ParallelExecutionSeriesLocator current="placement" />
      <section id="strategy" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          GPU 16장을 어느 축에 몇 장씩 배정할까?
        </h2>
        <ParallelismStrategyAndPlacementViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            model 하나를 GPU 여러 장에 올리려면 TP·PP·DP의 degree를 각각 얼마로 둘지, 어느 GPU 묶음에 어느 축을 맡길지를 정해야 한다. 그렇게
            정한 결과가 parallelism strategy다. GPU 묶음을 축 이름이 붙은 격자로 그린 것은 parallelism mesh라 하고, 둘 이상의 축을 동시에 쓰면
            hybrid parallelism이라 부른다.
          </p>
          <p>
            같은 16 GPU라도 mesh는 하나가 아니어서, TP 16 하나로 둘 수도 있고 TP 8 × PP 2나 TP 8 × DP 2로 나눌 수도 있다. 세 mesh는 GPU당
            weight가 비슷한데 어느 link로 몇 byte를 보내는지가 다르고, token당 시간과 초당 token은 바로 그 차이에서 갈린다.
          </p>
          <p>
            무엇이 나은지는 두 수로 따진다. GPU를 N배로 늘려 얻은 이득의 비율인 scaling efficiency, 그리고 계산 시간 대비 통신 시간의 비율인
            communication-to-computation ratio다. 여기서는 70B FP16을 8 × 80 GB node 두 대에 놓는 mesh 후보 셋을 이 두 수로 비교하고, 끝에
            degree를 고르는 절차를 pseudocode로 닫는다.
          </p>
          <p>
            각 축이 layer마다 보내는 byte와 μs는{" "}
            <Link to="/cs/ai/tensor-and-pipeline-parallel-inference#decode-impact">앞 글의 통신 계산</Link>
            을 그대로 가져다 쓴다. 그 숫자를 실제 node와 link 위에 올려 보는 것이 여기서 할 일이다.
          </p>
        </div>
        <ContentBoundary article="parallelism-strategy-and-placement" />
      </section>

      <section id="fabric-tiers" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          예시에서 노드 안과 밖의 대역폭은 18배 차이가 난다
        </h2>
        <ShortExplainer spec={FABRIC_TIERS_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            mesh를 hardware에 올릴 때 가장 큰 경계는 node다. node 안의 GPU 8장은 NVSwitch로 서로 직접 이어져 있고, NVIDIA는 Hopper 세대의
            GPU당 NVLink 대역폭을 900 GB/s로 적는다. NVSwitch는 그 link들을 모아 node 안의 어느 GPU 쌍이든 같은 속도로 통신하게 하는 switch
            chip이다.
          </p>
          <p>
            node를 넘어가면 GPU마다 붙은 network adapter를 거쳐야 한다. InfiniBand는 RDMA로 CPU를 거치지 않고 원격 GPU memory에 쓰는
            fabric인데, 400 Gb/s adapter라면 방향당 50 GB/s다. 같은 byte를 옮기는 데 NVSwitch보다 18배 오래 걸리고, 고정 latency도 수 μs에서
            십수 μs로 올라간다.
          </p>
          <p>
            배치의 첫 규칙은 이 두 계층에서 나온다. layer마다 통신하는 TP는 NVSwitch 도메인 안에 가두고, stage 경계에서만 통신하는 PP와 통신이
            없는 DP를 node 경계에 놓는다. vLLM 공식 문서도 TP 크기를 node당 GPU 수로, PP 크기를 node 수로 두라고 적는다.
          </p>
          <p>
            NVLink와 PCIe의 device 경계, GPU와 adapter 사이의 경로는{" "}
            <Link to="/cs/gpu/gpu-interconnects#nvlink-device-fabric-boundary">gpu-interconnects</Link>{" "}
            글이, InfiniBand와 RoCE 가운데 무엇을 고를지는{" "}
            <Link to="/cs/gpu/gpu-collective-network#infiniband">gpu-collective-network</Link> 글이
            소유한다. 여기서 필요한 것은 각 계층의 대역폭과 latency 숫자뿐이다.
          </p>
        </div>
        <PcieRouteViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            NVLink가 없는 node도 흔한 편이다. 예컨대 RTX PRO 6000 같은 PCIe 카드를 8장 꽂은 서버에서는 GPU끼리 PCIe switch나 CPU root complex로만 이어진다.
            그래서 같은 switch 아래의 두 장과 CPU socket을 넘는 두 장은 경로가 달라지고, α와 B도 따라 달라진다.
          </p>
          <p>
            node 사이를 InfiniBand 대신 RoCE로 잇기도 한다. Ethernet 위에서 RDMA를 하는 방식이라 400 Gb/s면 방향당 대역폭은 InfiniBand와 같은
            급이다. 다만 손실 없는 전송 설정, 그리고 NIC이 GPU memory를 직접 읽는 GPUDirect RDMA가 실제로 동작하는지는 node마다 따로 확인해야
            한다.
          </p>
          <p>
            PCIe node에서는 node 안의 TP조차 NVSwitch만큼 싸지 않다. 그래서 replica 하나를 node 하나에 맞추고 node를 늘려 replica를 늘리는 쪽이
            기본값이 된다. node 사이에 layer마다 통신하는 축을 두지 않는다면, 비싼 fabric은 필요하다는 것이 증명될 때까지 미룰 수 있다.
          </p>
        </div>
        <TermBreakdown
          title="배치 계산에 쓰는 fabric 계층의 수치"
          description="사양표 값과 현장 값을 섞은 계산 예시다. 실제 α와 B는 nccl-tests로 재야 한다."
          items={[
            { term: "NVSwitch 도메인 (node 안)", description: "GPU 8장이 NVLink로 NVSwitch에 붙어 있어 어느 쌍이든 속도가 같다.", example: "B = 900 GB/s (Hopper 사양), α ≈ 5 μs", boundary: "8장을 넘는 순간 이 도메인 밖이다. NVL72 같은 rack 급 도메인은 별도의 hardware다." },
            { term: "InfiniBand (node 사이)", description: "GPU마다 붙은 400 Gb/s adapter로 RDMA를 한다.", example: "B = 50 GB/s (방향당), α ≈ 15 μs", boundary: "GPU당 대역폭은 adapter 수와 rail 구성에 따라 달라지고, switch를 지나면 α가 더 오른다." },
            { term: "PCIe Gen5 x16 (NVLink 없는 node 안)", description: "GPU끼리 PCIe switch나 CPU root complex를 거쳐 통신하며, 같은 switch 아래(PIX)와 socket을 넘는 경로(SYS)는 비용이 다르다.", example: "B ≈ 63 GB/s (방향당 raw, 계산), α는 P2P 설정만으로 collective당 수십 μs 차이 (추정, 앞 글의 P2P on/off 계산)", boundary: "P2P가 꺼지면 데이터가 host memory를 거친다. 경로는 nvidia-smi topo로, 실제 transport는 NCCL 로그로 확인한다." },
            { term: "RoCE 400G (node 사이)", description: "Ethernet 위에서 RDMA를 하며, PFC·ECN 같은 손실 없는 전송 설정이 전제다.", example: "B = 50 GB/s (방향당, 계산), α는 InfiniBand 이상", boundary: "GPUDirect RDMA가 안 되면 host memory를 거친다. RTX PRO 6000은 NVIDIA의 공식 명시가 없어서 ib_write_bw --use_cuda로 node마다 증명한다." },
          ]}
        />
        <div id="paper-nvlink" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA · NVLink and NVLink Switch (product page)"
            citeKey={1}
            href="https://www.nvidia.com/en-us/data-center/nvlink/"
            type="code"
          >
            NVIDIA는 4세대 NVLink의 GPU당 대역폭을 900 GB/s, 5세대를 1,800 GB/s로 적고, NVLink Switch
            chip이 여러 NVLink를 모아 rack 전체에서 all-to-all GPU 통신을 full NVLink 속도로 제공한다고
            설명한다. 여기서는 그 900 GB/s를 계산 예시의 B로만 쓴다. 실제 collective가 이 값에 얼마나
            가까운지는 nccl-tests의 busbw로 따로 재야 한다.
          </CitationBlock>
        </div>
      </section>

      <section id="placement" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          통신이 잦은 축에는 빠른 연결을 배정한다
        </h2>
        <PlacementMapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            mesh의 좌표마다 물리 GPU를 짝지어 주는 일을 shard placement라 부른다. mesh가 TP 8 × PP 2라고 해도 TP 그룹 여덟 장이 한 node에
            모이는지, 두 node에 네 장씩 흩어지는지는 따로 정할 일이다. 흩어지면 layer마다의 all-reduce가 InfiniBand를 건너게 된다.
          </p>
          <p>
            이 짝을 link 지도에 맞춰 고르는 방법이 topology-aware placement이고, 규칙은 하나로 줄어든다. 통신 횟수가 많은 축일수록 빠른 link에
            놓는 것이다. TP는 layer당 두 번이니 NVSwitch, PP는 stage당 한 번이니 InfiniBand, DP는 0번이니 어디든 상관없다.
          </p>
        </div>
        <LinkCostViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            70B FP16을 8 × 80 GB node 두 대, 곧 16 GPU에 놓는 후보 셋을 decode batch 64, hidden 8192의 all-reduce 1 MB 기준으로 견줘 보자.
            후보 A는 TP 16이라 all-reduce의 ring이 node 경계를 두 번 지나고, 한 번에 약 52.5 μs, token당 160번이면 8.4 ms가 든다. weight 읽기
            2.6 ms를 더하면 TPOT은 11 ms이고, 통신이 계산의 3배다.
          </p>
        </div>
        <PpMicrobatchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            후보 B는 TP 8 × PP 2다. all-reduce가 NVSwitch 안에서 끝나 한 번에 7 μs, token당 1.1 ms이고, node 경계는 stage 사이의 activation
            1 MB가 한 번 지나는 35 μs뿐이다. 그런데 GPU당 weight가 A처럼 8.75 GB라 stage 하나의 읽기는 2.6 ms이고, 한 token이 두 stage를 직렬로 지나도 5.2 ms여서 TPOT은
            약 6.3 ms다. microbatch 둘을 겹치면, 맨 앞 빈칸을 채운 뒤의 정상 상태에서 throughput은 겹치지 않을 때의 두 배가 된다.
          </p>
          <p>
            후보 C는 TP 8 × DP 2다. replica 하나가 node 하나에 들어가니 node 경계 통신은 0이고 TPOT은 5.2 + 1.1 = 6.3 ms다. replica가
            둘이라 throughput 쪽에서는, A보다 1.7배 빠른 token을 두 배로 낸다. 70B는 node 하나가 weight 140 GB와 KV pool을 감당하므로 답은
            C다. replica가 node에 들어가지 않는 405B 급이라면 B가 답이 된다.
          </p>
          <p>
            mesh가 같아도 placement를 틀리면 C가 A처럼 된다. TP 그룹이 두 node에 걸치게 rank를 배정하면 통신량이 후보 A와 거의 같아진다(50 μs
            대 52.5 μs). runtime이 rank를 node 순서로 채워 줄 것이라는 기본값은 믿지 말고, 기동 log에서 rank와 GPU·host의 대응을 확인하면
            placement 점검은 그것으로 끝이다.
          </p>
        </div>
        <TermBreakdown
          title="70B FP16을 16 GPU에 놓는 세 mesh의 token당 통신"
          description="decode batch 64, hidden 8192, 80 layer, NVSwitch 900 GB/s · α 5 μs, InfiniBand 50 GB/s · α 15 μs를 쓴 계산 예시다."
          items={[
            { term: "A · TP 16", description: "all-reduce ring이 node 경계를 지나므로 layer마다 두 번씩 InfiniBand를 탄다.", example: "통신 8.4 ms + weight 2.6 ms = TPOT 11 ms, 비율 3.2", boundary: "GPU당 weight는 가장 작지만 통신이 그 이득을 다 먹어 버린다." },
            { term: "B · TP 8 × PP 2", description: "all-reduce는 node 안에서 끝나고, node 경계를 지나는 것은 stage당 activation 1 MB 한 번이다.", example: "통신 1.1 ms + 경계 0.035 ms, weight 2.6 ms × 2 = TPOT 약 6.3 ms, microbatch 둘이 차면 throughput 2배", boundary: "PP는 한 요청의 latency를 줄이지 않으며, microbatch가 비면 stage가 논다." },
            { term: "C · TP 8 × DP 2", description: "replica 하나가 node 하나에 들어가 node 경계 통신이 없다.", example: "통신 1.1 ms + weight 5.2 ms = TPOT 6.3 ms, throughput 2배", boundary: "replica가 node 하나에 들어갈 때에만 가능하다." },
          ]}
        />
      </section>

      <section id="scaling" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          일의 양을 고정할 때와 GPU마다 일을 늘릴 때의 확장 효율
        </h2>
        <ScalingViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            GPU를 N배로 늘리면 이득도 N배가 되면 좋겠지만, 실제로 얻는 것은 그 일부이고 그 비율이 scaling efficiency다. 문제 크기를 고정해 놓고
            시간이 얼마나 줄었는지 재면 strong scaling, GPU 수에 비례해 문제를 키우고 시간이 그대로인지 재면 weak scaling이다. 같은 배치라도 두
            값은 다르게 나온다.
          </p>
          <p>
            추론에서 strong scaling을 맡는 축은 TP다. 요청 하나의 batch는 고정한 채 GPU를 늘려 token당 시간을 줄인다. 앞 절의 후보 C에서 TP 8은,
            GPU 한 장에 다 들어간다고 가정한 42 ms를 6.3 ms로 줄였으니 strong scaling efficiency가 42 / (8 × 6.3) = 83%다.
          </p>
          <p>
            weak scaling 쪽은 DP다. GPU 묶음을 두 배로 늘리면서 요청도 두 배로 받아, token당 시간은 그대로 두고 초당 token을 두 배로 만든다.
            router가 고르게 나누고 replica가 서로 독립이면 효율은 100%에 가깝다. 그러니 replica가 들어가기만 한다면 가장 싼 축은 DP다.
          </p>
          <p>
            strong scaling이 100%에 못 미치는 까닭은 Amdahl의 법칙에 있다. 나눌 수 없는 부분이 남는데, 여기서는 layer마다 붙는 all-reduce
            latency가 그것이다. 식은{" "}
            <Link to="/cs/ai/inference-optimization-layers#amdahl">추론 최적화 글의 암달 법칙 절</Link>에서 확인할 수 있다.
            예를 들어 전체 시간의 20분의 1을 줄일 수 없다면 속도 향상의 상한은 20배다. 아래 식은 그 상한을 통신 비율로 다시 쓴 것이다.
          </p>
          <p>
            Megatron-LM은 512장의 V100에서 8.3B model을 훈련하며 단일 GPU baseline 대비 74%의 weak scaling을, 8-way model parallel만으로는
            77%를 보고했다. training의 수치라 추론에 그대로 옮겨 적을 수는 없다. 그래도 TP 8이 node 안에서조차 4분의 1 가까이를 통신과 중복
            계산에 잃는다는 크기 감각은 유효하다.
          </p>
        </div>
        <ExplainedFormula
          question="GPU를 N배로 늘려 얻은 이득은 이상값의 몇 퍼센트일까?"
          idea="strong scaling은 같은 일을 N배의 GPU로 했을 때 시간이 N분의 1이 되면 100%다. weak scaling은 일을 N배로 키워도 시간이 그대로면 100%다. 둘 다 이상값을 실제값으로 나눈 비율이어서 1이 상한이다."
          formula={String.raw`E_{\text{strong}}(N) = \frac{T(1)}{N\,T(N)},\qquad E_{\text{weak}}(N) = \frac{T(1,\,W)}{T(N,\,N W)}`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{E_{\text{strong}}(N)}_{\text{같은 일을 빨리}} = \frac{\underbrace{T(1)}_{\text{GPU 1 장의 시간}}}{\underbrace{N\,T(N)}_{\text{N 장 시간 × N}}},\\[20pt]\underbrace{E_{\text{weak}}(N)}_{\text{N 배 일을 같은 시간에}} = \frac{\underbrace{T(1,\,W)}_{\text{1 장이 일 W 를 하는 시간}}}{\underbrace{T(N,\,N W)}_{\text{N 장이 일 NW 를 하는 시간}}}\end{gathered}`} mobileFormula={String.raw`\begin{gathered}\underbrace{E_{\text{strong}}(N)}_{\substack{\text{같은 일을}\\[2pt]\text{빨리}}} = \frac{\underbrace{T(1)}_{\text{GPU 1 장의 시간}}}{\underbrace{N\,T(N)}_{\text{N 장 시간 × N}}},\\[18pt]\underbrace{E_{\text{weak}}(N)}_{\substack{\text{N 배 일을}\\[2pt]\text{같은 시간에}}} = \frac{\underbrace{T(1,\,W)}_{\substack{\text{1 장이 일 W 를}\\[2pt]\text{하는 시간}}}}{\underbrace{T(N,\,N W)}_{\substack{\text{N 장이 일 NW 를}\\[2pt]\text{하는 시간}}}}\end{gathered}`}
          operations={[
            { expression: String.raw`N\,T(N)`, annotation: ["N장의 시간에 N을 곱해", "GPU-시간으로 환산한 실제 비용"] },
            { expression: String.raw`\frac{T(1)}{N\,T(N)}`, annotation: ["1장의 GPU-시간을 실제 비용으로 나눠", "strong scaling efficiency"] },
            { expression: String.raw`T(N,\,N W)`, annotation: ["일을 N배로 키운 채 N장으로 잰 시간", "weak scaling의 실제값"] },
            { expression: String.raw`\frac{T(1,\,W)}{T(N,\,N W)}`, annotation: ["1장의 시간을 그 값으로 나눠", "weak scaling efficiency"] },
          ]}
          terms={[
            { symbol: "N", name: "GPU 배수", description: "baseline보다 GPU를 몇 배 썼는지를 나타낸다." },
            { symbol: "T(N)", name: "N장의 시간", description: "같은 요청·batch를 N장으로 처리할 때의 token당 시간이며, TP를 늘릴 때 재는 값이다." },
            { symbol: "T(N, NW)", name: "N배 일의 시간", description: "요청을 N배로 받으면서 N장으로 처리할 때의 token당 시간이며, DP를 늘릴 때 재는 값이다." },
            { symbol: "W", name: "일의 양", description: "동시 요청 수나 초당 요청 수처럼, GPU 수에 비례해 키우는 부하다." },
          ]}
          assumptions={["T(1)은 GPU 한 장에 model이 들어간다고 가정한 계산값이다. 실제로 들어가지 않으면 더 작은 model이나 더 큰 GPU로 baseline을 잡는다.", "weak scaling의 부하가 replica 사이에 고르게 나뉜다고 가정한다."]}
          interpretation="TP 8의 6.3 ms는 가상의 단일 GPU 42 ms와 비교해 strong scaling 83%이며, 잃은 17%는 all-reduce latency다. DP 2는 요청이 두 배여도 TPOT이 그대로라 weak scaling이 약 100%다. TP를 16으로 올려 node를 넘기면 11 ms가 되어 strong scaling이 24%까지 떨어지는데, GPU를 두 배로 늘리고도 token당 시간이 오히려 늘어난 결과다."
        />
        <div id="paper-megatron-scaling" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Shoeybi et al. · Megatron-LM (arXiv 1909.08053) · Section 5.1 Scaling Analysis"
            citeKey={2}
            href="https://arxiv.org/abs/1909.08053"
          >
            DGX-2H 32대, V100 512장을 node 안 NVSwitch 300 GB/s와 node 사이 InfiniBand 100 GB/s로 묶은
            구성에서, 8-way model parallel은 77%, model + data parallel 512 GPU는 강한 단일 GPU baseline
            대비 74%의 weak scaling을 보고한다. 저자가 스스로 보고한 training throughput이므로, 여기서는
            TP가 node 안에서도 잃는 비율의 크기 감각으로만 인용하고 추론 효율로는 옮기지 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="overlap-bottleneck" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          통신 시간과 계산 시간의 비율이 1을 넘으면 GPU를 늘려도 효과가 있을까?
        </h2>
        <RatioEfficiencyViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            communication-to-computation ratio는 한 step의 통신 시간을 계산 시간으로 나눈 값이다. 0.2면 계산에 견줘 통신이 5분의 1이라는 뜻이고,
            1을 넘으면 GPU가 계산하는 시간보다 기다리는 시간이 길어진다. 후보 C는 1.1 / 5.2 = 0.21, 후보 A는 8.4 / 2.6 = 3.2다.
          </p>
          <p>
            분산 추론의 병목이 어디인지는 이 비율이 정한다. 비율이 작으면 여전히 각 GPU의 weight 읽기가 병목이어서, 같은 link 등급 안에서 TP를
            더 올리면 빨라진다. 비율이 1 근처를 넘으면 병목이 link로 옮겨 가 GPU를 더 넣어도 token당 시간이 줄지 않는다. 후보 A가 GPU를 C의 두
            배 쓰고도 느린 까닭이 여기에 있다.
          </p>
          <p>
            비율을 낮추는 방법 하나는 통신을 계산 뒤에 숨기는 것이다. communication–compute overlap은 한 layer의 all-reduce를 다음 GEMM과 다른
            CUDA stream에 올려 동시에 돌리는 기법으로, 겹친 비율 o만큼 통신 시간이 사라진다. 앞 글의 Ring Attention이 KV 전송을 attention 계산
            뒤에 숨긴 것이 그런 예다.
          </p>
        </div>
        <OverlapTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            겹치려면 의존성이 없어야 한다. TP의 all-reduce 결과는 곧바로 다음 layer의 입력이어서 그 layer와는 겹칠 수 없다. GEMM을 chunk로 잘라
            앞 chunk의 all-reduce를 뒤 chunk의 GEMM과 겹치는 식으로 의존성을 쪼개야 한다. stream이 겹침을 허용하는 조건은{" "}
            <Link to="/cs/gpu/cuda-sync-streams#streams">CUDA stream ordering</Link> 글이 소유한다.
          </p>
          <p>
            decode에서 overlap을 가로막는 것은 α다. 1 MB all-reduce 7 μs 가운데 5 μs가 고정 latency라서, chunk로 잘라도 chunk마다 α가 다시
            붙는다. 그래서 decode의 통신 비율을 낮출 때는 overlap보다 TP를 NVSwitch 안에 가두는 placement가 먼저다. overlap이 크게 통하는 곳은
            prefill처럼 byte 항이 큰 쪽이다.
          </p>
        </div>
        <ExplainedFormula
          question="통신 비율과 overlap이 주어지면 계산만 할 때 대비 효율은 얼마일까?"
          idea="한 step의 시간은 계산 시간에 숨기지 못한 통신 시간을 더한 것이다. 통신을 계산 시간의 비율 R로 쓰고 그중 o만큼이 겹쳤다면 남는 통신은 R(1−o)배이고, 계산만 있을 때에 견준 효율은 1에 이 몫을 더한 값의 역수다."
          formula={String.raw`R = \frac{T_{\text{comm}}}{T_{\text{comp}}},\qquad E = \frac{1}{1 + R\,(1-o)}`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{R}_{\text{통신 대 계산 비율}} = \frac{\underbrace{T_{\text{comm}}}_{\text{step 당 통신 시간}}}{\underbrace{T_{\text{comp}}}_{\text{step 당 계산 시간}}},\\[20pt]\underbrace{E}_{\text{계산 대비 효율}} = \frac{1}{1 + \underbrace{R\,(1-o)}_{\text{숨기지 못한 통신의 비율}}}\end{gathered}`} mobileFormula={String.raw`\begin{gathered}\underbrace{R}_{\substack{\text{통신 대}\\[2pt]\text{계산 비율}}} = \frac{\underbrace{T_{\text{comm}}}_{\substack{\text{step 당}\\[2pt]\text{통신 시간}}}}{\underbrace{T_{\text{comp}}}_{\substack{\text{step 당}\\[2pt]\text{계산 시간}}}},\\[16pt]\underbrace{E}_{\substack{\text{계산 대비}\\[2pt]\text{효율}}} = \frac{1}{1 + \underbrace{R\,(1-o)}_{\substack{\text{숨기지 못한}\\[2pt]\text{통신의 비율}}}}\end{gathered}`}
          operations={[
            { expression: String.raw`\frac{T_{\text{comm}}}{T_{\text{comp}}}`, annotation: ["통신 시간을 계산 시간으로 나눠", "통신 대 계산 비율 R"] },
            { expression: String.raw`R\,(1-o)`, annotation: ["비율에 겹치지 못한 몫을 곱해", "step에 그대로 더해지는 통신 비율"] },
            { expression: String.raw`\frac{1}{1 + R\,(1-o)}`, annotation: ["1에 그 몫을 더한 값의 역수를 취해", "계산만 있을 때 대비 실제 효율"] },
          ]}
          terms={[
            { symbol: String.raw`T_{\text{comm}}`, name: "통신 시간", description: "step 하나에서 collective와 stage 경계 전송에 쓰는 시간의 합으로, 앞 글의 α + n/B로 센다." },
            { symbol: String.raw`T_{\text{comp}}`, name: "계산 시간", description: "step 하나의 weight 읽기와 GEMM 시간이다. decode에서는 weight byte를 HBM 대역폭으로 나눈 값이 지배한다." },
            { symbol: "o", name: "Overlap 비율", description: "통신 시간 가운데 계산과 동시에 진행되어 사라진 비율이며 0과 1 사이다." },
            { symbol: "E", name: "계산 대비 효율", description: "통신이 전혀 없을 때를 1로 놓은 step 효율이다." },
          ]}
          assumptions={["통신과 계산이 같은 GPU 자원을 두고 다투지 않는다고 가정한다. copy engine과 SM이 실제로 겹칠 수 있는 조건은 stream 글이 다룬다.", "α가 지배하는 작은 message는 chunk로 잘라도 o가 오르지 않는다."]}
          interpretation="후보 C는 R = 0.21, o = 0이면 E = 83%인데, 앞의 strong scaling 83%와 같은 수다. 후보 A는 R = 3.2에서 E = 24%이고 o를 0.5로 올려도 38%에 그친다. R이 1을 넘는 배치는 overlap으로는 구할 수 없으니, placement를 바꿔 R 자체를 낮춰야 한다."
        />
        <ProgressiveDetail
          title="통신 비율이 낮은데도 throughput이 GPU 수만큼 오르지 않으면 무엇을 의심할까?"
          preview="비율이 낮으면 병목은 link가 아니므로 router 편중, replica별 prefix cache 미스, PP의 bubble, KV pool 부족의 순서로 살핀다."
        >
          <p>
            DP에서는 요청이 replica에 고르게 가지 않으면 한 replica의 queue만 길어진다. 같은 prompt가 다른 replica로 가면 prefix cache가
            빗나가 prefill을 되풀이한다. 둘 다 routing의 문제라서 통신 비율에는 나타나지 않는다.
          </p>
          <p>
            PP에서는 동시 요청이 microbatch를 채우지 못하면 bubble이 throughput을 먹으므로, stage 수 p와 microbatch 수 m으로 (p−1)/(m+p−1)을
            다시 계산한다. m이 작으면 PP 대신 DP로 축을 바꾸는 편이 낫다. KV pool이 작아 admission이 막히는 경우는 capacity 글에서 다룬다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="procedure" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          TP·PP·DP에 쓸 장치 수를 고르는 순서
        </h2>
        <DegreeSearchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            지금까지의 규칙을 한 절차로 묶으면 순서가 생긴다. 먼저 replica 하나가 들어가는 최소 GPU 수를 memory로 구한다. 그 수가 node 안에
            들어가면 TP로 두고, 넘으면 node 안은 TP로 채운 뒤 node 수만큼 PP로 나눈다. 남는 GPU는 모두 DP에 준다.
          </p>
          <p>
            vLLM 공식 문서의 권고도 이 순서다. model이 GPU 한 장에는 안 들어가도 node 하나에 들어가면 TP를, node 하나에도 안 들어가면 TP를
            node당 GPU 수로 두고 PP를 node 수로 두라고 적는다. NVLink가 없는 node에서는 TP 대신 PP를 쓰라는 말도 있다.
          </p>
          <p>
            다만 마지막 권고까지 규칙으로 굳히지는 않는다. RTX PRO 6000 8장짜리 PCIe node에서 Kimi K2.5를 실제로 서빙한 현장 기록은 TP 8에
            decode context parallel(DCP) 8을 더한 구성이었다. 단일 스트림이 P2P를 켜면 65 tok/s, 끄면 44 tok/s였고, model은 node 하나에
            들어갔다.
          </p>
          <p>
            &quot;PP가 TP만큼 빠르다&quot;의 근거로 자주 인용되는 MLX 결과는 batch 1이었다. PP는 사용자 한 사람을 빠르게 해 주지 않으므로, PCIe
            node에서 TP와 PP 가운데 무엇이 나은지는 동시성을 건 채 TP 8과 TP 4 × PP 2를 같은 부하로 재서 정한다.
          </p>
        </div>
        <KvSplitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            model 구조에서도 길이 갈린다. MLA의 압축 KV는 TP rank마다 복제되어 KV 예산 K를 TP로 나눌 수 없으니, MLA model은 DCP를 함께 켜서
            KV를 sequence 축으로 나눈다. GQA model이라면 KV head 수까지는 TP로도 KV가 나뉘는 셈이다.
          </p>
          <p>
            아래 pseudocode는 vLLM의 권고에 memory와 통신 비율 검산, 그리고 이 PCIe 분기를 덧붙인 것이다.
          </p>
        </div>
        <AlgorithmBlock
          title="TP·PP·DP degree 선택 (memory → node 경계 → throughput)"
          input={["model weight byte W_model, 요청당 KV byte와 목표 동시 요청 수로 구한 KV 예산 K, attention 구조(GQA의 KV head 수 또는 MLA)", "GPU memory C, utilization u, node당 GPU 수 g, node 수 n", "node 안 link (B_in, α_in), node 사이 link (B_out, α_out), layer 수 L, hidden h, decode batch T", "목표 TPOT과 목표 초당 token"]}
          steps={[
            { code: "g_min ← 가장 작은 g′ 로 W_model / g′ + K_rank(g′) ≤ u·C  — replica 하나에 필요한 최소 GPU 수", note: "K_rank는 rank 하나가 드는 KV다. GQA는 K / min(g′, KV head 수)이고, MLA는 TP로 나뉘지 않아 K / DCP다. 70B FP16 140 GB + KV 200 GB에 예산이 72 GB면 5 → 8." },
            { code: "if g_min ≤ g and node 안이 NVLink: TP ← g_min 을 2 의 거듭제곱으로 올림; PP ← 1", note: "replica가 node 안에 들어가면 layer마다의 all-reduce를 전부 NVSwitch에 둔다. head 수가 TP로 나누어떨어져야 한다." },
            { code: "elif g_min ≤ g (PCIe node): TP ← g; MLA 면 DCP ← TP; P2P 경로 확인; 후보 TP 4 × PP 2 를 같은 부하로 실측 비교", note: "PCIe 8장 node에서 실제로 동작한 기록은 TP 8 + DCP 8이다. 'PCIe면 PP'를 기본값으로 두지 않고, 잰 TPOT과 동시성을 보고 고른다." },
            { code: "else: TP ← g; PP ← ceil(g_min / g)", note: "node 하나에 안 들어갈 때에만 PP로 node를 넘는다. 경계 전송은 token당 hidden × 2 byte라 100GbE로도 대역폭은 충분하지만, 한 요청의 속도는 늘지 않는다." },
            { code: "T_comm ← L·2·(α_in + 2(TP−1)/TP · T·h·2 / B_in) + (PP−1)·(α_out + T·h·2 / B_out)", note: "token당 통신 시간은 앞 글의 α + n/B로 센다. TP가 node를 넘으면 α_in·B_in 자리에 α_out·B_out이 들어가 이 항이 급증한다." },
            { code: "T_comp ← (W_model / TP) / HBM 대역폭 (decode 기준, PP stage를 모두 더한 token당 시간); R ← T_comm / T_comp", note: "R이 1을 넘으면 TP를 낮추고 축을 PP나 DP로 옮긴다. TPOT ≈ T_comp + T_comm이 목표를 넘으면 TP를 올려 T_comp를 줄인다." },
            { code: "DP ← floor(g·n / (TP·PP))", note: "남는 GPU는 모두 replica로 만들어 throughput을 곱한다. 초당 token이 목표에 못 미치면 TP를 올리기보다 node를 늘려 DP를 키우는 쪽이 싸다. PCIe node라면 node마다 replica 하나가 기본이다." },
            { code: "placement: TP 그룹의 rank 를 같은 host 의 연속 GPU 에, PP stage 를 host 순서로 배정; 기동 log 에서 rank↔host 대응 확인", note: "mesh가 맞아도 rank가 node에 걸치면 통신량이 후보 A에 가까워진다." },
          ]}
          output="TP·PP·DP degree와 rank↔GPU 배치, 그 배치의 예상 TPOT과 통신 비율 R"
          repeatUntil="TPOT이 목표 안이고 R < 1이며 초당 token이 목표 이상이 될 때까지 TP·PP·DP를 조정"
        />
        <div id="paper-vllm-parallelism" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="vLLM project · Parallelism and Scaling (docs)"
            citeKey={3}
            href="https://docs.vllm.ai/en/latest/serving/parallelism_scaling.html"
            type="code"
          >
            model이 GPU 한 장에는 안 들어가도 node 하나에 들어가면 tensor parallelism을, node 하나에도
            안 들어가면 tensor_parallel_size를 node당 GPU 수로, pipeline_parallel_size를 node 수로 두라고
            적는다. NVLink가 없는 L40S 같은 node에는 통신 overhead가 낮은 pipeline parallelism을 권하고,
            node를 넘는 TP에는 InfiniBand 같은 빠른 adapter가 있어야 한다는 문장도 있다. 여기의 절차는
            그 권고에 memory와 통신 비율 검산을 덧붙인 것일 뿐, vLLM에 자동 선택 기능이 있다는 뜻은
            아니다. NVLink 없는 node의 PP 권고는 실측으로 비교할 후보로만 옮겼다.
          </CitationBlock>
        </div>
        <div id="field-rtx6kpro" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="local-inference-lab/rtx6kpro · benchmarks/results.md, models/kimi-k25.md (커밋 1b6de11b, 2026-11-02 확인)"
            citeKey={4}
            href="https://github.com/local-inference-lab/rtx6kpro/blob/main/benchmarks/results.md"
          >
            RTX PRO 6000 8장을 꽂은 PCIe 서버에서 Kimi K2.5 INT4를 vLLM TP 8 · DCP 8 · FP8 KV로 돌린
            단일 batch 기록으로, P2P를 쓰면 65 tok/s, NCCL_P2P_DISABLE=1이면 44 tok/s라고 적는다. 디스코드
            대화를 정리한 커뮤니티 위키여서 측정 환경이 일부 빠져 있다. 그래서 여기서는 현장 경험
            등급으로만 인용하고, 어디서나 통하는 배수로는 쓰지 않는다.
          </CitationBlock>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            이어서 읽을 것은 두 편이다. replica 하나의 KV pool이 동시 요청을 몇 개 감당하는지는{" "}
            <Link to="/cs/ai/llm-serving-capacity#capacity">serving capacity</Link> 글이 셈하고, 그 KV pool이 기동할 때 어떻게 확정되는지는{" "}
            <Link to="/cs/ai/inference-runtime-anatomy#memory-plan">inference runtime 해부</Link> 글이 다룬다.
          </p>
        </div>
      </section>
      <ParallelExecutionMapReturn current="placement" />
    </div>
  );
}
